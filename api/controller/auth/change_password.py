from flask import jsonify

from api.common.body import body
from api.controller.auth.blueprint import auth_bp
from api.middleware.require import require
from api.middleware.too_many_requests import too_many_requests
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.rate_limit.clear_attempts import clear_attempts
from api.model.rate_limit.take_attempt import take_attempt
from api.model.session.bearer_token import bearer_token
from api.model.session.current_user import current_user
from api.security import check_password, hash_password, hash_token


@auth_bp.put("/api/auth/password")
@require()
def change_password():
    d = body()
    current_password = str(d.get("currentPassword", ""))
    new_password = str(d.get("newPassword", ""))
    user = current_user()
    if not current_password or not new_password:
        return jsonify(error="กรุณากรอกรหัสผ่านปัจจุบันและรหัสผ่านใหม่"), 400
    attempt_key = ("password", user["user_id"])
    wait = take_attempt(attempt_key, 10, 5 * 60)
    if wait:
        return too_many_requests(wait, "กรอกรหัสผ่านปัจจุบันผิดหลายครั้ง")
    if not check_password(current_password, user["password_user"]):
        return jsonify(error="รหัสผ่านปัจจุบันไม่ถูกต้อง"), 400
    clear_attempts(attempt_key)
    if len(new_password) < 8:
        return jsonify(error="รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร"), 400
    if check_password(new_password, user["password_user"]):
        return jsonify(error="รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านปัจจุบัน"), 400
    token_hash = hash_token(bearer_token())
    with db().cursor() as c:
        c.execute(
            "UPDATE app_user SET password_user=%s WHERE user_id=%s",
            (hash_password(new_password), user["user_id"]),
        )
        c.execute(
            "DELETE FROM auth_session WHERE user_id=%s AND token_hash<>%s",
            (user["user_id"], token_hash),
        )
        audit(
            "password.change", "user", user["user_id"], {"other_sessions_revoked": True}
        )
    db().commit()
    return jsonify(ok=True)
