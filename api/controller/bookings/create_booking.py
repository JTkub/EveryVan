import psycopg
from flask import jsonify

from api.common.body import body
from api.common.now import now
from api.controller.bookings.blueprint import bookings_bp
from api.middleware.require import require
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.journey.origin_boarding_points import origin_boarding_points
from api.model.journey.route_stops import route_stops
from api.model.recurring.lock_generation import lock_generation
from api.model.session.uid import uid

# กันบัญชีเดียวกดจองค้างไว้จนเต็มคัน
MAX_UNPAID_SEATS = 5


@bookings_bp.post("/api/bookings")
@require("passenger")
def create_booking():
    d = body()
    alighting_point = str(d.get("alighting_point", "")).strip()
    boarding_point = str(d.get("boarding_point", "")).strip()
    try:
        trip_id = int(d.get("trip_id"))
        seat_number = int(d.get("seat_number"))
    except (TypeError, ValueError):
        return jsonify(error="ข้อมูลเที่ยวรถหรือที่นั่งไม่ถูกต้อง"), 400
    if not alighting_point or not boarding_point:
        return jsonify(error="กรุณาระบุจุดขึ้นและจุดลงรถ"), 400
    seat = str(seat_number)
    con = db()
    try:
        with con.transaction():
            with con.cursor() as c:
                lock_generation(c)
                c.execute(
                    "SELECT passenger_id FROM passenger WHERE user_id=%s", (uid(),)
                )
                p = c.fetchone()
                if not p:
                    return jsonify(error="ไม่พบข้อมูลผู้โดยสาร"), 400
                c.execute(
                    "SELECT COUNT(*) held FROM booking WHERE passenger_id=%s AND booking_status='pending' AND expires_at>NOW()",
                    (p["passenger_id"],),
                )
                if c.fetchone()["held"] >= MAX_UNPAID_SEATS:
                    return jsonify(error=f"คุณมีที่นั่งรอชำระเงินครบ {MAX_UNPAID_SEATS} ที่แล้ว กรุณาชำระเงินหรือยกเลิกก่อนจองเพิ่ม"), 429
                c.execute(
                    "SELECT t.schedule_id,t.fare,t.trip_status,t.drop_off_points,t.current_stop,r.origin,r.destination,v.total_seats,s.active_status,s.departure_time FROM trip t JOIN route r USING(route_id) JOIN vehicle v USING(vehicle_id) JOIN schedule s USING(schedule_id) WHERE t.trip_id=%s FOR UPDATE",
                    (trip_id,),
                )
                t = c.fetchone()
                if not t:
                    return jsonify(error="ไม่พบเที่ยวรถ"), 404
                if t["trip_status"] not in ("waiting", "travelling", "departed") or not t["active_status"]:
                    return jsonify(error="เที่ยวรถนี้ปิดรับการจองแล้ว"), 409
                if t["trip_status"] == "waiting" and t["departure_time"] <= now():
                    return jsonify(error="เที่ยวรถนี้ออกเดินทางแล้ว กรุณารอสถานะจุดรับถัดไป"), 409
                if seat_number < 1 or seat_number > t["total_seats"]:
                    return jsonify(error="หมายเลขที่นั่งไม่ถูกต้อง"), 400
                allowed_stops = route_stops(t["drop_off_points"], t["destination"], t["origin"])
                if alighting_point not in allowed_stops:
                    return jsonify(error="จุดลงรถนี้ไม่มีในเที่ยวรถที่เลือก"), 400
                boarding_index = allowed_stops.index(boarding_point) if boarding_point in allowed_stops else -1
                if boarding_index < 0 and boarding_point not in origin_boarding_points(t["origin"]):
                    return jsonify(error="จุดขึ้นรถนี้ไม่มีในเที่ยวรถที่เลือก"), 400
                if allowed_stops.index(alighting_point) <= boarding_index:
                    return jsonify(error="จุดลงต้องอยู่หลังจุดขึ้นของคุณ"), 400
                if t["trip_status"] in ("travelling", "departed"):
                    current_index = allowed_stops.index(t["current_stop"]) if t["current_stop"] in allowed_stops else -1
                    if boarding_index < max(current_index, 0):
                        return jsonify(error="รถผ่านจุดขึ้นนี้แล้ว กรุณาเลือกจุดรับที่รถยังไม่ผ่าน"), 409
                c.execute(
                    "SELECT 1 FROM booking WHERE trip_id=%s AND seat_number=%s AND booking_status NOT IN ('cancelled','completed','alighted')",
                    (trip_id, seat),
                )
                if c.fetchone():
                    return jsonify(error="ที่นั่งนี้ถูกจองแล้ว"), 409
                c.execute(
                    "INSERT INTO booking(passenger_id,trip_id,schedule_id,seat_number,boarding_point,alighting_point) VALUES(%s,%s,%s,%s,%s,%s) RETURNING *",
                    (
                        p["passenger_id"],
                        trip_id,
                        t["schedule_id"],
                        seat,
                        boarding_point,
                        alighting_point,
                    ),
                )
                b = c.fetchone()
                c.execute(
                    "INSERT INTO payment(booking_id,amount) VALUES(%s,%s)",
                    (b["booking_id"], t["fare"]),
                )
                audit("booking.create", "booking", b["booking_id"], d)
        con.commit()
        return jsonify(booking=b), 201
    except psycopg.errors.UniqueViolation:
        con.rollback()
        return jsonify(error="ที่นั่งนี้ถูกจองแล้ว"), 409
