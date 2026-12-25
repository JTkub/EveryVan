from flask import jsonify

from api.controller.bookings.blueprint import bookings_bp
from api.middleware.require import require
from api.model.access.can_manage_trip import can_manage_trip
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.current_user import current_user


@bookings_bp.post("/api/bookings/<int:booking_id>/board")
@require("driver", "staff", "dispatcher", "admin")
def board(booking_id):
    with db().cursor() as c:
        c.execute("SELECT trip_id FROM booking WHERE booking_id=%s", (booking_id,))
        target = c.fetchone()
    if not target:
        return jsonify(error="ไม่พบการจอง"), 404
    if not can_manage_trip(target["trip_id"], current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์จัดการเที่ยวรถนี้"), 403
    with db().cursor() as c:
        c.execute(
            "UPDATE booking SET booking_status='boarded' WHERE booking_id=%s AND booking_status='paid' RETURNING *",
            (booking_id,),
        )
        b = c.fetchone()
        if not b:
            return jsonify(error="ตั๋วยังไม่ชำระเงิน หรือเช็กอินแล้ว"), 409
        c.execute(
            "UPDATE ticket SET ticket_status='boarded',scanned_at=NOW() WHERE booking_id=%s",
            (booking_id,),
        )
        audit("booking.board", "booking", booking_id)
        db().commit()
        return jsonify(booking=b) if b else (jsonify(error="ตั๋วยังไม่ชำระเงิน"), 400)
