from api.model.database.db import db
from api.security import check_password


def disable_default_demo_accounts():
    # Retain booking history, but revoke the old bundled, publicly known logins.
    known = {"pax": "ratchapol@everyvan.com", "driver": "somchai@everyvan.com",
             "staff": "staff@everyvan.com", "accountant": "accountant@everyvan.com", "admin": "admin@everyvan.com"}
    with db().cursor() as c:
        c.execute("SELECT user_id,username,email,password_user FROM app_user WHERE username=ANY(%s) AND is_active", (list(known),))
        for user in c.fetchall():
            if user["email"] == known[user["username"]] and check_password(user["username"], user["password_user"]):
                c.execute("UPDATE app_user SET is_active=FALSE WHERE user_id=%s", (user["user_id"],))
                c.execute("DELETE FROM auth_session WHERE user_id=%s", (user["user_id"],))
