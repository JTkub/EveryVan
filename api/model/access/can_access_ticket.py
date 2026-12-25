from api.model.database.db import db


def can_access_ticket(ticket_id, user):
    """QR ใช้ขึ้นรถได้ จึงให้เฉพาะเจ้าของตั๋วและเจ้าหน้าที่ที่ออกตั๋วซ้ำให้"""
    if not user:
        return False
    if user["role"] in ("staff", "dispatcher", "admin"):
        return True
    if user["role"] != "passenger":
        return False
    with db().cursor() as c:
        c.execute(
            "SELECT 1 FROM ticket t JOIN booking b USING(booking_id) JOIN passenger p USING(passenger_id) WHERE t.ticket_id=%s AND p.user_id=%s",
            (ticket_id, user["user_id"]),
        )
        return c.fetchone() is not None
