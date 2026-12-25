from flask import jsonify

from api.common.body import body
from api.controller.trips.blueprint import trips_bp
from api.middleware.require import require
from api.model.access.can_manage_trip import can_manage_trip
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.journey.origin_boarding_points import origin_boarding_points
from api.model.journey.route_stops import route_stops
from api.model.session.current_user import current_user


@trips_bp.patch("/api/trips/<int:trip_id>/location")
@require("driver", "staff", "dispatcher", "admin")
def trip_location(trip_id):
    if not can_manage_trip(trip_id, current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์จัดการเที่ยวรถนี้"), 403
    current_stop = str(body().get("current_stop", "")).strip()
    if not current_stop:
        return jsonify(error="กรุณาระบุจุดปัจจุบันของรถ"), 400
    with db().cursor() as c:
        c.execute(
            "SELECT t.current_stop,t.drop_off_points,r.origin,r.destination FROM trip t JOIN route r USING(route_id) WHERE t.trip_id=%s FOR UPDATE OF t",
            (trip_id,),
        )
        current = c.fetchone()
        if not current:
            return jsonify(error="ไม่พบเที่ยวรถ"), 404
        stops = route_stops(current["drop_off_points"], current["destination"], current["origin"])
        if current_stop not in (*origin_boarding_points(current["origin"]), *stops):
            return jsonify(error="จุดนี้ไม่มีในเส้นทางของเที่ยวรถ"), 400
        old_index = stops.index(current["current_stop"]) if current["current_stop"] in stops else -1
        new_index = stops.index(current_stop) if current_stop in stops else -1
        if new_index < old_index:
            return jsonify(error="ไม่สามารถย้อนตำแหน่งรถกลับไปยังจุดที่ผ่านแล้ว"), 409
        c.execute(
            "UPDATE trip SET current_stop=%s,current_stop_updated_at=NOW() WHERE trip_id=%s RETURNING *",
            (current_stop, trip_id),
        )
        trip = c.fetchone()
        if not trip:
            return jsonify(error="ไม่พบเที่ยวรถ"), 404
        audit("trip.location", "trip", trip_id, {"current_stop": current_stop})
        db().commit()
    return jsonify(trip=trip)
