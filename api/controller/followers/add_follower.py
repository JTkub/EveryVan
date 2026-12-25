import psycopg
from flask import jsonify

from api.common.body import body
from api.controller.followers.blueprint import followers_bp
from api.middleware.require import require
from api.middleware.too_many_requests import too_many_requests
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.rate_limit.take_attempt import take_attempt
from api.model.session.uid import uid


@followers_bp.post("/api/followers")
@require("passenger")
def add_follower():
    data = body()
    phone = str(data.get("phone", "")).strip()
    relationship = str(data.get("relationship", "")).strip()
    if not phone or not relationship or len(relationship) > 10:
        return jsonify(error="กรุณาระบุเบอร์โทรและความสัมพันธ์ไม่เกิน 10 ตัวอักษร"), 400
    wait = take_attempt(("follow", uid()), 20, 60 * 60)
    if wait:
        return too_many_requests(wait, "ส่งคำขอติดตามหลายครั้งเกินไป")
    with db().cursor() as c:
        c.execute("SELECT user_id FROM app_user WHERE phone=%s AND is_active LIMIT 2", (phone,))
        matches = c.fetchall()
        if not matches:
            return jsonify(error="ไม่พบบัญชีผู้ใช้จากเบอร์โทรนี้"), 404
        if len(matches) > 1:
            # คนอื่นอาจใส่เบอร์นี้ในบัญชีตัวเองเพื่อดักดูการเดินทาง
            return jsonify(error="เบอร์นี้ผูกกับหลายบัญชี จึงระบุผู้ติดตามไม่ได้"), 409
        target = matches[0]
        if target["user_id"] == uid():
            return jsonify(error="ไม่สามารถเพิ่มตัวเองเป็นผู้ติดตามได้"), 400
        try:
            c.execute(
                "INSERT INTO travel_follower(passenger_user_id,follower_user_id,relationship) VALUES(%s,%s,%s) RETURNING follower_id",
                (uid(), target["user_id"], relationship),
            )
            created = c.fetchone()
        except psycopg.errors.UniqueViolation:
            db().rollback()
            return jsonify(error="ส่งคำขอให้บัญชีนี้แล้ว"), 409
        audit("follower.request", "travel_follower", created["follower_id"])
        db().commit()
    return jsonify(id=created["follower_id"]), 201
