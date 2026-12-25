from flask import jsonify

from api.common.body import body
from api.controller.trips.blueprint import trips_bp
from api.middleware.require import require
from api.model.access.can_manage_trip import can_manage_trip
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.current_user import current_user


@trips_bp.post("/api/trips/<int:trip_id>/alight-stop")
@require("driver", "staff", "dispatcher", "admin")
def alight_stop(trip_id):
    if not can_manage_trip(trip_id, current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์จัดการเที่ยวรถนี้"), 403
    stop = str(body().get("alighting_point", "")).strip()
    if not stop:
        return jsonify(error="กรุณาระบุจุดลงรถ"), 400
    with db().cursor() as c:
        c.execute(
            "UPDATE booking SET booking_status='alighted' WHERE trip_id=%s AND alighting_point=%s AND booking_status='boarded' RETURNING booking_id",
            (trip_id, stop),
        )
        booking_ids = [row["booking_id"] for row in c.fetchall()]
        if booking_ids:
            c.execute(
                "UPDATE ticket SET ticket_status='alighted' WHERE booking_id=ANY(%s)",
                (booking_ids,),
            )
        audit("booking.alight_stop", "trip", trip_id, {"stop": stop, "count": len(booking_ids)})
        db().commit()
    return jsonify(count=len(booking_ids), booking_ids=booking_ids)
