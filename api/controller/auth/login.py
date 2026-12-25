from flask import jsonify, request

from api.common.body import body
from api.common.text import text
from api.controller.auth.blueprint import auth_bp
from api.middleware.too_many_requests import too_many_requests
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.rate_limit.clear_attempts import clear_attempts
from api.model.rate_limit.refund_attempt import refund_attempt
from api.model.rate_limit.take_attempt import take_attempt
from api.security import check_password, hash_password, hash_token, new_session_token
from api.view.public_user import public_user

WINDOW = 5 * 60
# ใช้เทียบเมื่อไม่พบบัญชี เวลาตอบจะได้ใกล้เคียงกันและบอกไม่ได้ว่ามีบัญชีนี้หรือไม่
UNKNOWN_ACCOUNT = hash_password(new_session_token())


@auth_bp.post("/api/auth/login")
def login():
    d = body()
    key = text(d, "username").strip().lower()[:200]
    account_key = ("login", request.remote_addr, key)
    address_key = ("login", request.remote_addr)
    # นับตาม IP ก่อน เพื่อจำกัดจำนวนชื่อบัญชีที่ IP เดียวสุ่มเข้ามาได้
    wait = take_attempt(address_key, 100, WINDOW) or take_attempt(account_key, 10, WINDOW)
    if wait:
        return too_many_requests(wait, "เข้าสู่ระบบไม่สำเร็จหลายครั้ง")
    with db().cursor() as c:
        c.execute(
            "SELECT * FROM app_user WHERE username=%(key)s OR email=%(key)s OR email=%(key)s || '@everyvan.com' ORDER BY username=%(key)s DESC NULLS LAST,email=%(key)s DESC LIMIT 1",
            {"key": key},
        )
        u = c.fetchone()
    valid = check_password(text(d, "password"), u["password_user"] if u else UNKNOWN_ACCOUNT)
    if not u or not valid:
        audit("auth.login_failed", "user", u["user_id"] if u else "", {"address": request.remote_addr})
        db().commit()
        return jsonify(error="ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"), 401
    clear_attempts(account_key)
    refund_attempt(address_key)
    if not u["is_active"]:
        return jsonify(error="บัญชีนี้ถูกปิดใช้งาน กรุณาติดต่อผู้ดูแลระบบ"), 403
    token = new_session_token()
    with db().cursor() as c:
        c.execute(
            "INSERT INTO auth_session(token_hash,user_id) VALUES(%s,%s)",
            (hash_token(token), u["user_id"]),
        )
    db().commit()
    return jsonify(token=token, user=public_user(u))
