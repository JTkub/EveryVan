from flask import jsonify

from api.common.body import body
from api.controller.trips.blueprint import trips_bp
from api.middleware.require import require
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.notification.notify_trip import notify_trip
from api.model.recurring.lock_generation import lock_generation


@trips_bp.patch("/api/trips/<int:trip_id>/time")
@require("staff", "dispatcher", "admin")
def trip_time(trip_id):
    d = body()
    with db().cursor() as c:
        lock_generation(c)
        c.execute("UPDATE trip SET schedule_override=TRUE WHERE trip_id=%s", (trip_id,))
        c.execute(
            "UPDATE schedule SET departure_time=COALESCE(%s,departure_time),arrive_time=COALESCE(%s,arrive_time) WHERE schedule_id=(SELECT schedule_id FROM trip WHERE trip_id=%s) RETURNING *",
            (d.get("departure_time"), d.get("arrive_time"), trip_id),
        )
        x = c.fetchone()
        if not x:
            return jsonify(error="ไม่พบเที่ยวรถ"), 404
        audit("trip.time", "trip", trip_id, d)
        notify_trip(
            trip_id, "เวลาเดินทางของเที่ยวรถมีการเปลี่ยนแปลง", "schedule_change"
        )
        db().commit()
        return jsonify(schedule=x)
