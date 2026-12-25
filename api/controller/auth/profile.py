import psycopg
from flask import jsonify

from api.common.body import body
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
    p = str(d.get("name", "")).split(" ", 1)
    thai_id = str(d.get("thaiId", "")).strip()
    if thai_id and (not thai_id.isdigit() or len(thai_id) != 13):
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
                    d.get("email"),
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
