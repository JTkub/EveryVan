from flask import jsonify

from api.controller.trips.blueprint import trips_bp
from api.middleware.require import require
from api.model.access.can_manage_trip import can_manage_trip
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.notification.notify_trip import notify_trip
from api.model.session.current_user import current_user


@trips_bp.post("/api/trips/<int:trip_id>/complete")
@require("driver", "staff", "dispatcher", "admin")
def complete_trip(trip_id):
    if not can_manage_trip(trip_id, current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์จัดการเที่ยวรถนี้"), 403
    with db().cursor() as c:
        c.execute(
            "UPDATE trip SET trip_status='completed',real_arrival_time=NOW() WHERE trip_id=%s RETURNING *",
            (trip_id,),
        )
        trip = c.fetchone()
        if not trip:
            return jsonify(error="ไม่พบเที่ยวรถ"), 404
        c.execute(
            "UPDATE schedule SET active_status=FALSE WHERE schedule_id=%s",
            (trip["schedule_id"],),
        )
        c.execute(
            "UPDATE booking SET booking_status='completed' WHERE trip_id=%s AND booking_status IN ('paid','boarded')",
            (trip_id,),
        )
        c.execute(
            "UPDATE trip SET total_passengers=(SELECT COUNT(*) FROM booking WHERE trip_id=%s AND booking_status='completed') WHERE trip_id=%s",
            (trip_id, trip_id),
        )
        audit("trip.complete", "trip", trip_id)
        notify_trip(trip_id, "เที่ยวรถเดินทางถึงปลายทางเรียบร้อยแล้ว", "trip_complete")
        db().commit()
        return jsonify(trip=trip)
