from api.model.database.db import db


def can_manage_trip(trip_id, user):
    if user and user["role"] in ("staff", "dispatcher", "admin"):
        return True
    if not user or user["role"] != "driver":
        return False
    with db().cursor() as c:
        c.execute(
            "SELECT 1 FROM trip t JOIN driver d USING(driver_id) WHERE t.trip_id=%s AND d.user_id=%s",
            (trip_id, user["user_id"]),
        )
        return c.fetchone() is not None
