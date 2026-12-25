import psycopg
from flask import jsonify

from api.common.body import body
from api.common.is_photo import is_photo
from api.common.is_username import is_username
from api.controller.admin.blueprint import admin_bp
from api.middleware.require import require
from api.model.account.constants import EMPLOYEE_ROLES
from api.model.audit.audit import audit
from api.model.database.db import db
from api.security import hash_password
from api.view.admin_user_record import admin_user_record


@admin_bp.post("/api/admin/employees")
@require("admin")
def create_employee():
    d = body()
    role = str(d.get("role", "")).strip()
    name = str(d.get("name", "")).strip()
    username = str(d.get("username", "")).strip().lower()
    email = str(d.get("email", "")).strip().lower()
    phone = str(d.get("phone", "")).strip()
    password = str(d.get("password", ""))
    parts = name.split(" ", 1)
    if role not in EMPLOYEE_ROLES:
        return jsonify(error="เลือกบทบาทพนักงานไม่ถูกต้อง"), 400
    if not name or not username or not email or not password:
        return jsonify(error="กรุณากรอกชื่อ ชื่อผู้ใช้ อีเมล และรหัสผ่านให้ครบ"), 400
    if not is_username(username):
        return jsonify(error="ชื่อผู้ใช้ต้องไม่มีช่องว่างหรือเครื่องหมาย @"), 400
    if not is_photo(d.get("photo")):
        return jsonify(error="กรุณาอัปโหลดไฟล์รูปภาพ"), 400
    if len(password) < 8:
        return jsonify(error="รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร"), 400
    employee_id = str(d.get("employeeId", "")).strip()
    license_id = str(d.get("licenseId", "")).strip()
    if role == "driver" and not license_id:
        return jsonify(error="กรุณาระบุเลขใบอนุญาตขับรถ"), 400
    if role != "driver" and not employee_id:
        return jsonify(error="กรุณาระบุรหัสพนักงาน"), 400
    con = db()
    try:
        with con.cursor() as c:
            c.execute(
                "INSERT INTO app_user(first_name,last_name,username,birthdate,phone,email,password_user,role,is_active) VALUES(%s,%s,%s,%s,%s,%s,%s,%s,TRUE) RETURNING user_id",
                (
                    parts[0],
                    parts[1] if len(parts) > 1 else "-",
                    username,
                    d.get("dob") or None,
                    phone,
                    email,
                    hash_password(password),
                    role,
                ),
            )
            user_id = c.fetchone()["user_id"]
            if role == "driver":
                c.execute(
                    "INSERT INTO driver(user_id,name,license_id,phone,photo) VALUES(%s,%s,%s,%s,%s)",
                    (user_id, name, license_id, phone, d.get("photo") or ""),
                )
            else:
                c.execute(
                    "INSERT INTO staff(user_id,department,id_card) VALUES(%s,%s,%s)",
                    (user_id, str(d.get("department", "")).strip(), employee_id),
                )
            audit(
                "employee.create", "user", user_id, {"role": role, "username": username}
            )
        con.commit()
        return jsonify(user=admin_user_record(user_id)), 201
    except psycopg.errors.UniqueViolation:
        con.rollback()
        return (
            jsonify(
                error="ชื่อผู้ใช้ อีเมล รหัสพนักงาน หรือเลขใบอนุญาตนี้ถูกใช้งานแล้ว"
            ),
            409,
        )
    except psycopg.DataError:
        con.rollback()
        return jsonify(error="รูปแบบข้อมูลพนักงานไม่ถูกต้อง"), 400
