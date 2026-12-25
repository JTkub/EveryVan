from flask import jsonify

from api.controller.bookings.blueprint import bookings_bp
from api.middleware.require import require
from api.model.access.can_access_booking import can_access_booking
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.current_user import current_user


@bookings_bp.post("/api/bookings/<int:booking_id>/cancel")
@require("passenger", "staff", "dispatcher", "admin")
def cancel(booking_id):
    if not can_access_booking(booking_id, current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์เข้าถึงการจองนี้"), 403
    with db().cursor() as c:
        c.execute(
            "UPDATE booking SET booking_status='cancelled' WHERE booking_id=%s AND booking_status IN ('pending','paid') RETURNING *",
            (booking_id,),
        )
        b = c.fetchone()
        if not b:
            return jsonify(error="ไม่พบรายการหรือสถานะนี้ไม่สามารถยกเลิกได้"), 400
        c.execute(
            "UPDATE payment SET payment_status='cancelled' WHERE booking_id=%s",
            (booking_id,),
        )
        audit("booking.cancel", "booking", booking_id)
        db().commit()
        return jsonify(booking=b)
