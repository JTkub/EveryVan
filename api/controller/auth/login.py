from flask import jsonify

from api.common.body import body
from api.controller.auth.blueprint import auth_bp
from api.model.database.db import db
from api.security import check_password, hash_token, new_session_token
from api.view.public_user import public_user


@auth_bp.post("/api/auth/login")
def login():
    d = body()
    key = d.get("username", "").lower()
    with db().cursor() as c:
        c.execute(
            "SELECT * FROM app_user WHERE username=%s OR email=%s OR email LIKE %s",
            (key, key, key + "@everyvan.com"),
        )
        u = c.fetchone()
    if not u or not check_password(d.get("password", ""), u["password_user"]):
        return jsonify(error="ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"), 401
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
