from flask import jsonify

from api.controller.bookings.blueprint import bookings_bp
from api.middleware.require import require
from api.model.access.can_manage_trip import can_manage_trip
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.current_user import current_user


@bookings_bp.post("/api/bookings/<int:booking_id>/alight")
@require("driver", "staff", "dispatcher", "admin")
def alight(booking_id):
    with db().cursor() as c:
        c.execute("SELECT trip_id FROM booking WHERE booking_id=%s", (booking_id,))
        target = c.fetchone()
    if not target:
        return jsonify(error="ไม่พบการจอง"), 404
    if not can_manage_trip(target["trip_id"], current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์จัดการเที่ยวรถนี้"), 403
    with db().cursor() as c:
        c.execute(
            "UPDATE booking SET booking_status='alighted' WHERE booking_id=%s AND booking_status='boarded' RETURNING *",
            (booking_id,),
        )
        booking = c.fetchone()
        if not booking:
            return jsonify(error="ผู้โดยสารต้องเช็กอินก่อนจึงจะปล่อยที่นั่งได้"), 400
        c.execute(
            "UPDATE ticket SET ticket_status='alighted' WHERE booking_id=%s",
            (booking_id,),
        )
        audit("booking.alight", "booking", booking_id)
        db().commit()
        return jsonify(booking=booking)
