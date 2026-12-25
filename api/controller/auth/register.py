import psycopg
from flask import jsonify

from api.common.body import body
from api.controller.auth.blueprint import auth_bp
from api.model.database.db import db
from api.security import hash_password
from api.view.public_user import public_user


@auth_bp.post("/api/auth/register")
def register():
    d = body()
    parts = str(d.get("name", "")).split(" ", 1)
    username = str(d.get("username", "")).strip().lower()
    thai_id = str(d.get("thaiId", "")).strip()
    passport_no = str(d.get("passportNo", "")).strip().upper()
    if not d.get("name") or not d.get("email") or not d.get("password") or not username:
        return jsonify(error="กรุณากรอกข้อมูลให้ครบ"), 400
    if thai_id and (not thai_id.isdigit() or len(thai_id) != 13):
        return jsonify(error="เลขบัตรประชาชนต้องเป็นตัวเลข 13 หลัก"), 400
    if not thai_id and not passport_no:
        return jsonify(error="กรุณาระบุเลขบัตรประชาชน 13 หลักหรือ Passport"), 400
    if passport_no and (len(passport_no) < 5 or not passport_no.isalnum()):
        return jsonify(error="เลข Passport ไม่ถูกต้อง"), 400
    try:
        with db().cursor() as c:
            c.execute(
                "INSERT INTO app_user(first_name,last_name,username,birthdate,phone,email,password_user,role) VALUES(%s,%s,%s,%s,%s,%s,%s,'passenger') RETURNING *",
                (
                    parts[0],
                    parts[1] if len(parts) > 1 else "-",
                    username,
                    d.get("dob") or None,
                    d.get("phone"),
                    d["email"].lower(),
                    hash_password(d["password"]),
                ),
            )
            u = c.fetchone()
            c.execute(
                "INSERT INTO passenger(user_id,id_card,passport_no) VALUES(%s,%s,%s)",
                (u["user_id"], thai_id or None, passport_no or None),
            )
            db().commit()
            return jsonify(user=public_user(u)), 201
    except psycopg.errors.UniqueViolation:
        db().rollback()
        return jsonify(error="ชื่อผู้ใช้ อีเมล หรือเอกสารยืนยันตัวตนนี้ถูกใช้งานแล้ว"), 409
