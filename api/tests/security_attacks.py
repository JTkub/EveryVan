"""Attack scenarios mixed into RuntimeTests, so they run against the same disposable database."""
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.test import Client


class SecurityAttackTests:
    ATTACKER = dict(name="Mal Lory", username="mallory", email="mallory@example.test", password="mallory-password",
                    phone="0800000000", dob="2000-01-01", passportNo="AB12345")

    def post(self, path, data):
        return self.client.post("/api" + path, json=data)

    def register(self, **changes):
        return self.post("/auth/register", {**self.ATTACKER, **changes})

    def login_as(self, username, password):
        token = self.post("/auth/login", {"username": username, "password": password}).json["token"]
        self.tokens[username] = token

    def test_login_does_not_treat_the_username_as_a_wildcard(self):
        self.query("UPDATE app_user SET email='driver@everyvan.com' WHERE username='driver'")
        for key in ("%", "dri%", "drive_", "_%"):
            response = self.post("/auth/login", {"username": key, "password": "integration-password"})
            self.assertEqual(response.status_code, 401, key)
        # Short names and full addresses keep working.
        for key in ("driver", "DRIVER", "driver@everyvan.com"):
            self.assertEqual(self.post("/auth/login", {"username": key, "password": "integration-password"}).status_code, 200, key)

    def test_nobody_can_register_a_username_that_shadows_an_email(self):
        self.assertEqual(self.register(username="passenger@example.test").status_code, 400)
        self.query("UPDATE app_user SET email='boss@everyvan.com' WHERE username='admin'")
        self.assertEqual(self.register(username="boss").status_code, 201)
        # The exact username wins over the short form of somebody else's address.
        mine = self.post("/auth/login", {"username": "boss", "password": self.ATTACKER["password"]})
        self.assertEqual(mine.json["user"]["role"], "passenger")
        theirs = self.post("/auth/login", {"username": "boss@everyvan.com", "password": "integration-password"})
        self.assertEqual(theirs.json["user"]["role"], "admin")

    def test_password_guessing_is_slowed_down_without_locking_other_accounts(self):
        attempts = [self.post("/auth/login", {"username": "admin", "password": f"guess-{n}"}) for n in range(12)]
        self.assertEqual(attempts[0].status_code, 401)
        self.assertEqual(attempts[-1].status_code, 429)
        self.assertGreater(int(attempts[-1].headers["Retry-After"]), 0)
        self.assertEqual(self.post("/auth/login", {"username": "admin", "password": "integration-password"}).status_code, 429)
        self.assertEqual(self.post("/auth/login", {"username": "staff", "password": "integration-password"}).status_code, 200)

    def test_successful_logins_never_use_up_the_limit(self):
        for _ in range(15):
            self.assertEqual(self.post("/auth/login", {"username": "staff", "password": "integration-password"}).status_code, 200)

    def test_current_password_cannot_be_guessed_from_a_stolen_session(self):
        guesses = [self.call("PUT", "/auth/password", "staff", {"currentPassword": f"guess-{n}", "newPassword": "brand-new-password"}) for n in range(12)]
        self.assertEqual(guesses[0].status_code, 400)
        self.assertEqual(guesses[-1].status_code, 429)

    def test_registration_cannot_choose_a_role_or_a_weak_password(self):
        self.assertEqual(self.register(password="1234567").status_code, 400)
        response = self.register(role="admin")
        self.assertEqual(response.status_code, 201, response.json)
        self.assertEqual(response.json["user"]["role"], "passenger")

    def test_malformed_requests_are_rejected_instead_of_crashing(self):
        for payload in ([], [1], "text", {"username": 1, "password": 2}, {"username": ["a"], "password": {}}, {"username": "a\x00", "password": "b"}):
            self.assertIn(self.post("/auth/login", payload).status_code, (400, 401), payload)
        for changes in ({"password": 12345678}, {"email": ["a"]}, {"email": "not-an-email"}, {"dob": "never"}, {"name": "x" * 500}, {"phone": "9" * 50}, {"name": "a\x00b"}):
            self.assertEqual(self.register(**changes).status_code, 400, changes)
        valid = dict(name="Pat Test", email="pat@example.test", phone="0811111111", dob="2000-01-01", thaiId="")
        for changes in ({"name": ""}, {"email": None}, {"email": ""}, {"dob": "never"}, {"phone": "9" * 50}):
            self.assertEqual(self.call("PUT", "/auth/profile", "passenger", {**valid, **changes}).status_code, 400, changes)
        self.assertEqual(self.call("PUT", "/auth/profile", "passenger", {**valid, "email": "Pat@Example.TEST"}).json["profile"]["email"], "pat@example.test")
        trip_id = self.trip()
        self.assertEqual(self.call("PATCH", f"/trips/{trip_id}/time", data={"departure_time": "never"}).status_code, 400)
        self.assertEqual(self.call("PATCH", f"/trips/{trip_id}/status", data={"status": 5}).status_code, 400)

    def test_fares_must_be_real_numbers(self):
        for price in ("NaN", "Infinity", -1, 10**12):
            data = {**self.template(), "departure_time": "2099-01-01T08:00:00+07:00", "price": price}
            self.assertEqual(self.call("POST", "/trips", "staff", data).status_code, 400, price)

    def test_public_endpoints_do_not_leak_driver_details(self):
        self.query("UPDATE driver SET phone='0899999999'")
        self.trip()
        private = {"phone", "license_id", "user_id"}
        for driver in self.client.get("/api/drivers").json["drivers"]:
            self.assertFalse({k for k in private if driver.get(k)}, driver)
        for driver in self.call("GET", "/drivers", "passenger").json["drivers"]:
            self.assertFalse({k for k in private if driver.get(k)}, driver)
        for van in self.client.get("/api/trips").json["vans"]:
            self.assertNotIn("licenseNo", van["driver"])
        own = {d["driver_id"]: d.get("phone") for d in self.call("GET", "/drivers", "driver").json["drivers"]}
        self.assertEqual({k for k, phone in own.items() if phone}, {self.drivers["driver"]})
        self.assertEqual(len(self.call("GET", "/drivers", "staff").json["drivers"]), 2)

    def test_follow_requests_do_not_reveal_who_owns_a_phone_number(self):
        self.query("UPDATE app_user SET phone='0822222222',first_name='Secret' WHERE username='staff'")
        created = self.call("POST", "/followers", "passenger", {"phone": "0822222222", "relationship": "friend"})
        self.assertEqual(created.status_code, 201, created.json)
        self.assertNotIn("Secret", str(self.call("GET", "/followers", "passenger").json["outgoing"]))
        self.assertEqual(self.call("PATCH", f"/followers/{created.json['id']}", "staff", {"status": "accepted"}).status_code, 200)
        self.assertIn("Secret", self.call("GET", "/followers", "passenger").json["outgoing"][0]["name"])
        # Only the person who was asked may answer.
        self.assertEqual(self.call("PATCH", f"/followers/{created.json['id']}", "driver", {"status": "accepted"}).status_code, 404)

    def test_follow_requests_never_go_to_an_ambiguous_phone_number(self):
        self.query("UPDATE app_user SET phone='0833333333' WHERE username IN ('staff','driver')")
        self.assertEqual(self.call("POST", "/followers", "passenger", {"phone": "0833333333", "relationship": "friend"}).status_code, 409)

    def test_qr_codes_are_only_sent_to_the_ticket_owner(self):
        _, code = self.paid_ticket(self.trip())
        self.assertIn(code, self.call("GET", "/bookings", "passenger").get_data(as_text=True))
        self.assertIn(code, self.call("GET", "/tickets", "passenger").get_data(as_text=True))
        for role in ("accountant", "staff", "dispatcher", "admin", "driver"):
            for path in ("/bookings", "/tickets"):
                response = self.call("GET", path, role)
                self.assertEqual(response.status_code, 200)
                self.assertNotIn(code, response.get_data(as_text=True), (role, path))

    def test_passengers_cannot_touch_each_others_bookings(self):
        self.assertEqual(self.register().status_code, 201)
        self.login_as("mallory", self.ATTACKER["password"])
        trip_id = self.trip()
        booking_id, _ = self.paid_ticket(trip_id)
        ticket_id = self.query("SELECT ticket_id FROM ticket")[0]["ticket_id"]
        self.assertEqual(self.call("GET", "/bookings", "mallory").json["bookings"], [])
        for role, status in (("passenger", 200), ("staff", 200), ("driver", 403), ("accountant", 403)):
            self.assertEqual(self.call("GET", f"/tickets/{ticket_id}/qr", role).status_code, status, role)
        self.assertTrue(self.call("GET", f"/tickets/{ticket_id}/qr", "passenger").data.startswith(b"\x89PNG"))
        for method, path in (("POST", f"/bookings/{booking_id}/cancel"), ("POST", f"/bookings/{booking_id}/pay"), ("GET", f"/tickets/{ticket_id}/qr"),
                             ("POST", f"/bookings/{booking_id}/board"), ("PATCH", f"/trips/{trip_id}/status"), ("GET", "/admin/users"), ("GET", "/reports/daily")):
            self.assertEqual(self.call(method, path, "mallory", {} if method != "GET" else None).status_code, 403, path)

    def test_one_passenger_cannot_hold_every_seat(self):
        trip_id = self.trip()
        codes = [self.call("POST", "/bookings", "passenger", dict(trip_id=trip_id, seat_number=n, boarding_point="Stop A", alighting_point="Stop B")).status_code for n in range(1, 9)]
        self.assertEqual(codes[:5], [201] * 5)
        self.assertEqual(set(codes[5:]), {429})

    def test_sql_injection_strings_are_plain_data(self):
        attack = "' OR '1'='1' --"
        self.assertEqual(self.post("/auth/login", {"username": attack, "password": attack}).status_code, 401)
        response = self.client.get("/api/admin/users", query_string={"q": attack}, headers={"Authorization": "Bearer " + self.tokens["admin"]})
        self.assertEqual(response.json["users"], [])

    def test_personal_data_is_never_cached(self):
        for path in ("/bookings", "/trips", "/followers", "/auth/session"):
            self.assertEqual(self.call("GET", path, "passenger").headers["Cache-Control"], "no-store", path)

    def test_disabled_and_expired_sessions_stop_working(self):
        self.query("UPDATE auth_session SET expires_at=NOW()-INTERVAL '1 second' WHERE user_id=%s", (self.users["staff"],))
        self.query("UPDATE app_user SET is_active=FALSE WHERE username='driver'")
        for role in ("staff", "driver"):
            self.assertEqual(self.call("GET", "/bookings", role).status_code, 401, role)

    def test_limits_follow_the_real_client_address_behind_nginx(self):
        # nginx appends the address it saw; anything before that was typed by the client.
        app = ProxyFix(self.api.app.wsgi_app, x_for=1)
        def attempt(spoofed, real):
            headers = {"X-Forwarded-For": f"{spoofed}, {real}"}
            return Client(app).post("/api/auth/login", json={"username": "admin", "password": "wrong"}, headers=headers).status_code
        self.assertEqual([attempt(f"10.0.0.{n}", "203.0.113.5") for n in range(11)][-1], 429)
        self.assertEqual(attempt("10.0.0.1", "203.0.113.6"), 401)

    def test_drivers_photos_must_be_uploaded_images(self):
        employee = dict(role="driver", name="New Driver", username="new-driver", email="new@example.test", password="long-password", licenseId="L-1")
        for photo in ("https://tracker.example/pixel.png", "//tracker.example/x.png", "javascript:alert(1)", {"a": 1}):
            self.assertEqual(self.call("POST", "/admin/employees", "admin", {**employee, "photo": photo}).status_code, 400, photo)
        created = self.call("POST", "/admin/employees", "admin", {**employee, "photo": "data:image/png;base64,iVBORw0KGgo="})
        self.assertEqual(created.status_code, 201, created.json)
        user = created.json["user"]
        self.assertEqual(self.call("PATCH", f"/admin/users/{user['id']}", "admin", {"photo": user["photo"], "name": "Renamed Driver"}).status_code, 200)
