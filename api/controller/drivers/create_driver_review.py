import psycopg
from flask import jsonify

from api.common.body import body
from api.controller.drivers.blueprint import drivers_bp
from api.middleware.require import require
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.uid import uid


@drivers_bp.post("/api/drivers/<int:driver_id>/reviews")
@require("passenger")
def create_driver_review(driver_id):
    d = body()
    try:
        rating = int(d.get("rating"))
    except (TypeError, ValueError):
        return jsonify(error="คะแนนต้องเป็นตัวเลข 1 ถึง 5"), 400
    comment = str(d.get("comment", "")).strip()
    try:
        booking_id = int(d.get("booking_id"))
    except (TypeError, ValueError):
        return jsonify(error="กรุณาระบุเที่ยวที่เดินทางเสร็จแล้ว"), 400
    if rating < 1 or rating > 5 or not comment:
        return jsonify(error="กรุณาให้คะแนน 1 ถึง 5 และระบุความคิดเห็น"), 400
    with db().cursor() as c:
        c.execute("SELECT passenger_id FROM passenger WHERE user_id=%s", (uid(),))
        passenger = c.fetchone()
        if not passenger:
            return jsonify(error="ไม่พบข้อมูลผู้โดยสาร"), 400
        c.execute(
            "SELECT 1 FROM booking b JOIN trip t USING(trip_id) WHERE b.booking_id=%s AND b.passenger_id=%s AND t.driver_id=%s AND b.booking_status='completed'",
            (booking_id, passenger["passenger_id"], driver_id),
        )
        if not c.fetchone():
            return jsonify(error="รีวิวได้เฉพาะเที่ยวของคุณที่เดินทางเสร็จแล้ว"), 403
        try:
            c.execute(
                "INSERT INTO driver_review(driver_id,passenger_id,booking_id,rating,comment) VALUES(%s,%s,%s,%s,%s) RETURNING *",
                (driver_id, passenger["passenger_id"], booking_id, rating, comment),
            )
            review = c.fetchone()
        except psycopg.errors.UniqueViolation:
            db().rollback()
            return jsonify(error="คุณรีวิวเที่ยวนี้แล้ว"), 409
        c.execute(
            "UPDATE driver SET rating=(SELECT ROUND(AVG(rating)::numeric,1) FROM driver_review WHERE driver_id=%s) WHERE driver_id=%s",
            (driver_id, driver_id),
        )
        audit("driver.review", "driver", driver_id, {"rating": rating})
        db().commit()
        return jsonify(review=review), 201
