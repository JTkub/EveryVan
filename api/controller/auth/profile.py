import psycopg
from flask import jsonify

from api.common.body import body
from api.common.is_email import is_email
from api.common.is_thai_id import is_thai_id
from api.common.text import text
from api.controller.auth.blueprint import auth_bp
from api.middleware.require import require
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.uid import uid
from api.view.public_user import public_user


@auth_bp.put("/api/auth/profile")
@require()
def profile():
    d = body()
    name = text(d, "name").strip()
    p = name.split(" ", 1)
    email = text(d, "email").strip().lower()
    thai_id = text(d, "thaiId").strip()
    if not name or not is_email(email):
        return jsonify(error="กรุณาระบุชื่อและอีเมลให้ถูกต้อง"), 400
    if thai_id and not is_thai_id(thai_id):
        return jsonify(error="เลขบัตรประชาชนต้องเป็นตัวเลข 13 หลัก"), 400
    try:
        with db().cursor() as c:
            c.execute(
                "UPDATE app_user SET first_name=%s,last_name=%s,birthdate=%s,phone=%s,email=%s WHERE user_id=%s RETURNING *",
                (
                    p[0],
                    p[1] if len(p) > 1 else "-",
                    d.get("dob") or None,
                    d.get("phone"),
                    email,
                    uid(),
                ),
            )
            u = c.fetchone()
            if u["role"] == "passenger":
                c.execute(
                    "UPDATE passenger SET id_card=%s WHERE user_id=%s",
                    (thai_id or None, uid()),
                )
            audit(
                "profile.update",
                "user",
                u["user_id"],
                {"updated_fields": ["name", "dob", "phone", "email", "thaiId"]},
            )
            db().commit()
            return jsonify(profile=public_user(u)["profile"])
    except psycopg.errors.UniqueViolation:
        db().rollback()
        return jsonify(error="อีเมลหรือเลขบัตรประชาชนนี้ถูกใช้งานแล้ว"), 409
