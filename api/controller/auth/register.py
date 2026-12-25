import psycopg
from flask import jsonify, request

from api.common.body import body
from api.common.is_email import is_email
from api.common.is_thai_id import is_thai_id
from api.common.is_username import is_username
from api.common.text import text
from api.controller.auth.blueprint import auth_bp
from api.middleware.too_many_requests import too_many_requests
from api.model.database.db import db
from api.model.rate_limit.take_attempt import take_attempt
from api.security import hash_password
from api.view.public_user import public_user


@auth_bp.post("/api/auth/register")
def register():
    d = body()
    name = text(d, "name").strip()
    parts = name.split(" ", 1)
    username = text(d, "username").strip().lower()
    email = text(d, "email").strip().lower()
    password = text(d, "password")
    thai_id = text(d, "thaiId").strip()
    passport_no = text(d, "passportNo").strip().upper()
    if not name or not email or not password or not username:
        return jsonify(error="กรุณากรอกข้อมูลให้ครบ"), 400
    if not is_username(username):
        return jsonify(error="ชื่อผู้ใช้ต้องไม่มีช่องว่างหรือเครื่องหมาย @"), 400
    if not is_email(email):
        return jsonify(error="รูปแบบอีเมลไม่ถูกต้อง"), 400
    if len(password) < 8:
        return jsonify(error="รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร"), 400
    if thai_id and not is_thai_id(thai_id):
        return jsonify(error="เลขบัตรประชาชนต้องเป็นตัวเลข 13 หลัก"), 400
    if not thai_id and not passport_no:
        return jsonify(error="กรุณาระบุเลขบัตรประชาชน 13 หลักหรือ Passport"), 400
    if passport_no and (len(passport_no) < 5 or not passport_no.isalnum()):
        return jsonify(error="เลข Passport ไม่ถูกต้อง"), 400
    wait = take_attempt(("register", request.remote_addr), 20, 60 * 60)
    if wait:
        return too_many_requests(wait, "สมัครสมาชิกจากเครือข่ายนี้หลายครั้งเกินไป")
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
                    email,
                    hash_password(password),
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
