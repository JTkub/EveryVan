from flask import jsonify

from api.common.body import body
from api.controller.trips.blueprint import trips_bp
from api.middleware.require import require
from api.model.access.can_manage_trip import can_manage_trip
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.notification.notify_followers import notify_followers
from api.model.notification.notify_trip import notify_trip
from api.model.session.current_user import current_user


@trips_bp.post("/api/trips/<int:trip_id>/incident")
@require("driver", "staff", "dispatcher", "admin")
def trip_incident(trip_id):
    if not can_manage_trip(trip_id, current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์จัดการเที่ยวรถนี้"), 403
    d = body()
    detail = str(d.get("detail", "")).strip()
    incident_type = str(d.get("incident_type", "breakdown")).strip().lower()
    if not detail:
        return jsonify(error="กรุณาระบุรายละเอียดเหตุขัดข้อง"), 400
    if incident_type not in ("breakdown", "accident"):
        return jsonify(error="ประเภทเหตุการณ์ไม่ถูกต้อง"), 400
    with db().cursor() as c:
        c.execute(
            "UPDATE trip SET trip_status='accident' WHERE trip_id=%s RETURNING *",
            (trip_id,),
        )
        trip = c.fetchone()
        if not trip:
            return jsonify(error="ไม่พบเที่ยวรถ"), 404
        action = "trip.accident" if incident_type == "accident" else "trip.breakdown"
        label = "อุบัติเหตุ" if incident_type == "accident" else "เหตุขัดข้อง"
        audit(action, "trip", trip_id, {"detail": detail})
        notify_trip(trip_id, f"แจ้ง{label}ระหว่างเดินทาง: {detail}", "incident")
        notify_followers(trip_id, f"แจ้ง{label}ของรถที่คุณติดตาม: {detail}", "incident")
        db().commit()
        return jsonify(trip=trip), 201
