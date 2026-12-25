import secrets

from flask import jsonify

from api.controller.bookings.blueprint import bookings_bp
from api.middleware.require import require
from api.model.access.can_access_booking import can_access_booking
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.current_user import current_user


@bookings_bp.post("/api/bookings/<int:booking_id>/pay")
@require("passenger")
def pay(booking_id):
    if not can_access_booking(booking_id, current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์เข้าถึงการจองนี้"), 403
    with db().cursor() as c:
        c.execute(
            "UPDATE booking SET booking_status='paid' WHERE booking_id=%s AND booking_status='pending' AND expires_at>NOW() RETURNING *",
            (booking_id,),
        )
        b = c.fetchone()
        if not b:
            return jsonify(error="ไม่พบรายการหรือชำระแล้ว"), 400
        receipt = "REC-" + secrets.token_hex(5).upper()
        c.execute(
            "UPDATE payment SET payment_status='success',method='promptpay',receipt_no=%s WHERE booking_id=%s",
            (receipt, booking_id),
        )
        c.execute(
            "INSERT INTO ticket(booking_id,qr_code) VALUES(%s,%s) RETURNING *",
            (booking_id, secrets.token_urlsafe(22)),
        )
        t = c.fetchone()
        audit("payment.success", "payment", booking_id, {"receipt": receipt})
        db().commit()
        return jsonify(booking=b, ticket=t, receipt_no=receipt)
