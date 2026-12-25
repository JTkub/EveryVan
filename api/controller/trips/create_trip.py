import json
import math

import psycopg
from flask import jsonify

from api.common.body import body
from api.controller.trips.blueprint import trips_bp
from api.middleware.require import require
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.journey.route_endpoints import route_endpoints


@trips_bp.post("/api/trips")
@require("staff", "dispatcher", "admin")
def create_trip():
    d = body()
    try:
        origin, destination = route_endpoints(d)
    except ValueError as error:
        return jsonify(error=str(error)), 400
    departure = d.get("departure_time")
    plate = str(d.get("license_plate", "")).strip()
    vehicle_type = str(d.get("vehicle_type", "Toyota Commuter")).strip()
    raw_drop_off_points = d.get("drop_off_points", [])
    if not isinstance(raw_drop_off_points, list):
        return jsonify(error="จุดลงรถต้องเป็นรายการ"), 400
    drop_off_points = list(dict.fromkeys(str(point).strip() for point in raw_drop_off_points if str(point).strip()))
    if not drop_off_points or len(drop_off_points) > 30 or any(len(point) > 150 for point in drop_off_points):
        return jsonify(error="กรุณาระบุจุดลงรถ 1-30 จุด และแต่ละจุดไม่เกิน 150 ตัวอักษร"), 400
    vehicle_capacities = {
        "Toyota Commuter": 14,
        "Toyota Commuter Premium": 10,
        "Toyota Commuter VIP": 8,
    }
    raw_vehicle_id = d.get("vehicle_id")
    try:
        total_seats = int(d.get("total_seats", 14))
        driver_id = int(d.get("driver_id"))
        vehicle_id = int(raw_vehicle_id) if raw_vehicle_id not in (None, "") else None
        fare = float(d.get("price", 220))
    except (TypeError, ValueError, OverflowError):
        return jsonify(error="ข้อมูลคนขับ จำนวนที่นั่ง หรือค่าโดยสารไม่ถูกต้อง"), 400
    if not destination or not departure or (vehicle_id is None and not plate):
        return jsonify(error="กรุณาระบุปลายทาง เวลาออกเดินทาง และข้อมูลรถ"), 400
    expected_seats = vehicle_capacities.get(vehicle_type)
    if not expected_seats:
        return jsonify(error="ประเภทรถไม่ถูกต้อง"), 400
    if total_seats != expected_seats:
        return jsonify(error=f"รถ {vehicle_type} ต้องมี {expected_seats} ที่นั่ง"), 400
    if not math.isfinite(fare) or not 0 <= fare <= 99999999.99:
        return jsonify(error="ค่าโดยสารต้องเป็นจำนวนเงินที่ไม่ติดลบ"), 400
    con = db()
    try:
        with con.transaction():
            with con.cursor() as c:
                c.execute("SELECT 1 FROM driver WHERE driver_id=%s", (driver_id,))
                if not c.fetchone():
                    return jsonify(error="ไม่พบข้อมูลคนขับรถ"), 404
                c.execute(
                    "INSERT INTO route(origin,destination) VALUES(%s,%s) ON CONFLICT(origin,destination) DO UPDATE SET destination=EXCLUDED.destination RETURNING route_id",
                    (origin, destination),
                )
                route = c.fetchone()["route_id"]
                if vehicle_id is not None:
                    c.execute(
                        "SELECT vehicle_id,vehicle_type,total_seats FROM vehicle WHERE vehicle_id=%s",
                        (vehicle_id,),
                    )
                    selected_vehicle = c.fetchone()
                    if not selected_vehicle:
                        return jsonify(error="ไม่พบรถที่เลือก"), 404
                    selected_expected_seats = vehicle_capacities.get(
                        selected_vehicle["vehicle_type"]
                    )
                    if (
                        selected_expected_seats is None
                        or selected_vehicle["total_seats"] != selected_expected_seats
                    ):
                        return jsonify(error="ข้อมูลจำนวนที่นั่งของรถที่เลือกไม่ถูกต้อง"), 400
                    vehicle = selected_vehicle["vehicle_id"]
                else:
                    c.execute(
                        "INSERT INTO vehicle(vehicle_type,status,license_plate,total_seats) VALUES(%s,'waiting',%s,%s) ON CONFLICT(license_plate) DO UPDATE SET vehicle_type=EXCLUDED.vehicle_type,total_seats=EXCLUDED.total_seats RETURNING vehicle_id",
                        (vehicle_type, plate, total_seats),
                    )
                    vehicle = c.fetchone()["vehicle_id"]
                    for number in range(1, total_seats + 1):
                        c.execute(
                            "INSERT INTO seat(vehicle_id,seat_number) VALUES(%s,%s) ON CONFLICT DO NOTHING",
                            (vehicle, str(number)),
                        )
                c.execute(
                    "INSERT INTO schedule(departure_time,arrive_time) VALUES(%s,COALESCE(%s::timestamptz,%s::timestamptz + INTERVAL '2 hours')) RETURNING schedule_id",
                    (departure, d.get("arrival_time"), departure),
                )
                schedule = c.fetchone()["schedule_id"]
                c.execute(
                    "INSERT INTO trip(route_id,driver_id,vehicle_id,schedule_id,fare,drop_off_points) VALUES(%s,%s,%s,%s,%s,%s::jsonb) RETURNING *",
                    (route, driver_id, vehicle, schedule, fare, json.dumps(drop_off_points)),
                )
                trip = c.fetchone()
                audit("trip.create", "trip", trip["trip_id"], d)
        con.commit()
        return jsonify(trip=trip), 201
    except psycopg.errors.UniqueViolation:
        con.rollback()
        return jsonify(error="ข้อมูลเที่ยวรถซ้ำกับรายการที่มีอยู่"), 409
