from api.model.database.db import db


def can_access_booking(booking_id, user):
    """Passengers may only pay for or cancel their own booking."""
    if not user:
        return False
    if user["role"] in ("staff", "dispatcher", "admin"):
        return True
    if user["role"] != "passenger":
        return False
    with db().cursor() as c:
        c.execute(
            "SELECT 1 FROM booking b JOIN passenger p USING(passenger_id) WHERE b.booking_id=%s AND p.user_id=%s",
            (booking_id, user["user_id"]),
        )
        return c.fetchone() is not None
