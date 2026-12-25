from flask import jsonify

from api.common.body import body
from api.common.text import text
from api.controller.trips.blueprint import trips_bp
from api.middleware.require import require
from api.model.access.can_manage_trip import can_manage_trip
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.notification.notify_trip import notify_trip
from api.model.session.current_user import current_user


@trips_bp.patch("/api/trips/<int:trip_id>/status")
@require("driver", "staff", "dispatcher", "admin")
def trip_status(trip_id):
    if not can_manage_trip(trip_id, current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์จัดการเที่ยวรถนี้"), 403
    value = text(body(), "status").lower()
    if value not in ("waiting", "travelling", "departed", "accident", "completed"):
        return jsonify(error="สถานะเที่ยวรถไม่ถูกต้อง"), 400
    with db().cursor() as c:
        c.execute(
            "UPDATE trip SET trip_status=%s,real_departure_time=CASE WHEN %s='departed' THEN NOW() ELSE real_departure_time END WHERE trip_id=%s RETURNING *",
            (value, value, trip_id),
        )
        x = c.fetchone()
        if not x:
            return jsonify(error="ไม่พบเที่ยวรถ"), 404
        audit("trip.status", "trip", trip_id, {"status": value})
        notify_trip(trip_id, f"สถานะเที่ยวรถของคุณเปลี่ยนเป็น {value}", "trip_status")
        db().commit()
        return jsonify(trip=x)
