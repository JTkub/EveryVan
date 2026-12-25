from api.model.database.db import db


def can_access_ticket(ticket_id, user):
    if not user:
        return False
    if user["role"] in ("staff", "dispatcher", "admin", "accountant"):
        return True
    if user["role"] == "driver":
        with db().cursor() as c:
            c.execute(
                "SELECT 1 FROM ticket t JOIN booking b USING(booking_id) JOIN trip tr USING(trip_id) JOIN driver d USING(driver_id) WHERE t.ticket_id=%s AND d.user_id=%s",
                (ticket_id, user["user_id"]),
            )
            return c.fetchone() is not None
    if user["role"] != "passenger":
        return False
    with db().cursor() as c:
        c.execute(
            "SELECT 1 FROM ticket t JOIN booking b USING(booking_id) JOIN passenger p USING(passenger_id) WHERE t.ticket_id=%s AND p.user_id=%s",
            (ticket_id, user["user_id"]),
        )
        return c.fetchone() is not None
