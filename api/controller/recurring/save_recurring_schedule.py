import json

import psycopg
from flask import jsonify, request

from api.common.body import body
from api.controller.recurring.blueprint import recurring_bp
from api.middleware.require import require
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.recurring.generate_daily_trips import generate_daily_trips
from api.model.recurring.lock_generation import lock_generation
from api.model.recurring.normalize_template import normalize_template
from api.model.session.uid import uid


@recurring_bp.post("/api/recurring-schedules")
@recurring_bp.put("/api/recurring-schedules/<int:recurring_id>")
@require("staff", "dispatcher", "admin")
def save_recurring_schedule(recurring_id=None):
    try:
        data = normalize_template(body())
    except ValueError as error:
        return jsonify(error=str(error)), 400
    con = db()
    try:
        with con.cursor() as c:
            lock_generation(c)
            if recurring_id is not None:
                c.execute("SELECT 1 FROM recurring_schedule WHERE recurring_id=%s FOR UPDATE", (recurring_id,))
                if not c.fetchone():
                    return jsonify(error="ไม่พบสายประจำ"), 404
            c.execute("SELECT 1 FROM driver d JOIN app_user u USING(user_id) WHERE driver_id=%s AND u.is_active AND u.role='driver'", (data["driver_id"],))
            if not c.fetchone():
                return jsonify(error="กรุณาเลือกคนขับที่มีบัญชีใช้งานอยู่"), 400
            c.execute("SELECT * FROM vehicle WHERE license_plate=%s FOR UPDATE", (data["license_plate"],))
            vehicle = c.fetchone()
            if vehicle and (vehicle["vehicle_type"] != data["vehicle_type"] or vehicle["total_seats"] != data["total_seats"]):
                return jsonify(error="ทะเบียนนี้มีประเภทรถต่างจากที่เลือก กรุณาใช้ข้อมูลรถเดิมหรือทะเบียนใหม่"), 409
            if not vehicle:
                c.execute("INSERT INTO vehicle(vehicle_type,license_plate,total_seats) VALUES(%s,%s,%s) RETURNING *",
                          (data["vehicle_type"], data["license_plate"], data["total_seats"]))
                vehicle = c.fetchone()
                for number in range(1, data["total_seats"] + 1):
                    c.execute("INSERT INTO seat(vehicle_id,seat_number) VALUES(%s,%s)", (vehicle["vehicle_id"], str(number)))
            c.execute("INSERT INTO route(origin,destination) VALUES(%s,%s) ON CONFLICT(origin,destination) DO UPDATE SET destination=EXCLUDED.destination RETURNING route_id", (data["origin"], data["destination"]))
            route_id = c.fetchone()["route_id"]
            values = (route_id, data["driver_id"], vehicle["vehicle_id"], data["departure_time"],
                      data["start_date"], data["duration_minutes"], data["fare"], json.dumps(data["drop_off_points"]), data["enabled"])
            if recurring_id is None:
                c.execute("""INSERT INTO recurring_schedule(route_id,driver_id,vehicle_id,departure_time,start_date,duration_minutes,fare,drop_off_points,enabled,created_by)
                    VALUES(%s,%s,%s,%s,%s,%s,%s,%s::jsonb,%s,%s) RETURNING recurring_id""", (*values, uid()))
                recurring_id = c.fetchone()["recurring_id"]
            else:
                c.execute("""UPDATE recurring_schedule SET route_id=%s,driver_id=%s,vehicle_id=%s,departure_time=%s,start_date=%s,
                    duration_minutes=%s,fare=%s,drop_off_points=%s::jsonb,enabled=%s,updated_at=NOW() WHERE recurring_id=%s""", (*values, recurring_id))
            audit("recurring.save", "recurring_schedule", recurring_id, body())
            created = generate_daily_trips(con)
        con.commit()
        return jsonify(recurring_id=recurring_id, created=created), 201 if request.method == "POST" else 200
    except psycopg.errors.UniqueViolation:
        con.rollback()
        return jsonify(error="ทะเบียนรถนี้มีสายประจำในเวลาเดียวกันแล้ว"), 409
