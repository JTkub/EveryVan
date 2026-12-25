import psycopg
from flask import jsonify

from api.common.body import body
from api.common.is_photo import is_photo
from api.common.is_thai_id import is_thai_id
from api.common.is_username import is_username
from api.controller.admin.blueprint import admin_bp
from api.middleware.require import require
from api.model.account.constants import EMPLOYEE_ROLES
from api.model.audit.audit import audit
from api.model.database.db import db
from api.security import hash_password
from api.view.admin_user_record import admin_user_record


@admin_bp.patch("/api/admin/users/<int:user_id>")
@require("admin")
def update_managed_user(user_id):
    d = body()
    target = admin_user_record(user_id)
    if not target:
        return jsonify(error="ไม่พบบัญชีผู้ใช้"), 404
    if target["role"] == "admin":
        return jsonify(error="แก้ไขบัญชีผู้ดูแลระบบจากหน้านี้ไม่ได้"), 403
    role = str(d.get("role", target["role"])).strip()
    is_customer = target["role"] == "passenger"
    if is_customer and role != "passenger":
        return (
            jsonify(error="ไม่สามารถเปลี่ยนบัญชีลูกค้าเป็นบัญชีพนักงานจากหน้านี้"),
            400,
        )
    if not is_customer and role not in EMPLOYEE_ROLES:
        return jsonify(error="เลือกบทบาทพนักงานไม่ถูกต้อง"), 400
    name = str(d.get("name", target["name"])).strip()
    username = str(d.get("username", target["username"])).strip().lower()
    email = str(d.get("email", target["email"])).strip().lower()
    phone = str(d.get("phone", target["phone"])).strip()
    parts = name.split(" ", 1)
    if not name or not username or not email:
        return jsonify(error="กรุณากรอกชื่อ ชื่อผู้ใช้ และอีเมลให้ครบ"), 400
    if username != target["username"] and not is_username(username):
        return jsonify(error="ชื่อผู้ใช้ต้องไม่มีช่องว่างหรือเครื่องหมาย @"), 400
    if d.get("photo") != target["photo"] and not is_photo(d.get("photo")):
        return jsonify(error="กรุณาอัปโหลดไฟล์รูปภาพ"), 400
    active = d.get("isActive", target["isActive"])
    if not isinstance(active, bool):
        return jsonify(error="สถานะบัญชีไม่ถูกต้อง"), 400
    password = str(d.get("password", ""))
    if password and len(password) < 8:
        return jsonify(error="รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร"), 400
    employee_id = str(d.get("employeeId", target["employeeId"])).strip()
    license_id = str(d.get("licenseId", target["licenseId"])).strip()
    thai_id = str(d.get("thaiId", target["thaiId"])).strip()
    if is_customer and thai_id and not is_thai_id(thai_id):
        return jsonify(error="เลขบัตรประชาชนต้องเป็นตัวเลข 13 หลัก"), 400
    if not is_customer and role == "driver" and not license_id:
        return jsonify(error="กรุณาระบุเลขใบอนุญาตขับรถ"), 400
    if not is_customer and role != "driver" and not employee_id:
        return jsonify(error="กรุณาระบุรหัสพนักงาน"), 400
    con = db()
    try:
        with con.cursor() as c:
            password_sql = ",password_user=%s" if password else ""
            values = [
                parts[0],
                parts[1] if len(parts) > 1 else "-",
                username,
                d.get("dob", target["dob"]) or None,
                phone,
                email,
                role,
                active,
            ]
            if password:
                values.append(hash_password(password))
            values.append(user_id)
            c.execute(
                f"UPDATE app_user SET first_name=%s,last_name=%s,username=%s,birthdate=%s,phone=%s,email=%s,role=%s,is_active=%s{password_sql} WHERE user_id=%s",
                values,
            )
            if is_customer:
                c.execute(
                    "UPDATE passenger SET id_card=%s WHERE user_id=%s",
                    (thai_id or None, user_id),
                )
            elif role == "driver":
                c.execute("SELECT driver_id FROM driver WHERE user_id=%s", (user_id,))
                linked = c.fetchone()
                if linked:
                    c.execute(
                        "UPDATE driver SET name=%s,license_id=%s,phone=%s,photo=COALESCE(%s,photo) WHERE driver_id=%s",
                        (name, license_id, phone, d.get("photo") or None, linked["driver_id"]),
                    )
                else:
                    c.execute(
                        "SELECT driver_id,user_id FROM driver WHERE license_id=%s",
                        (license_id,),
                    )
                    by_license = c.fetchone()
                    if by_license and by_license["user_id"] is None:
                        c.execute(
                            "UPDATE driver SET user_id=%s,name=%s,phone=%s,photo=COALESCE(%s,photo) WHERE driver_id=%s",
                            (user_id, name, phone, d.get("photo") or None, by_license["driver_id"]),
                        )
                    elif by_license:
                        raise psycopg.errors.UniqueViolation
                    else:
                        c.execute(
                            "INSERT INTO driver(user_id,name,license_id,phone,photo) VALUES(%s,%s,%s,%s,%s)",
                            (user_id, name, license_id, phone, d.get("photo") or ""),
                        )
                c.execute("DELETE FROM staff WHERE user_id=%s", (user_id,))
            else:
                c.execute(
                    "INSERT INTO staff(user_id,department,id_card) VALUES(%s,%s,%s) ON CONFLICT(user_id) DO UPDATE SET department=EXCLUDED.department,id_card=EXCLUDED.id_card",
                    (
                        user_id,
                        str(d.get("department", target["department"])).strip(),
                        employee_id,
                    ),
                )
                if target["role"] == "driver":
                    c.execute(
                        "UPDATE driver SET user_id=NULL WHERE user_id=%s", (user_id,)
                    )
            if password or not active:
                c.execute("DELETE FROM auth_session WHERE user_id=%s", (user_id,))
            audit(
                "customer.update" if is_customer else "employee.update",
                "user",
                user_id,
                {"role": role, "is_active": active, "password_reset": bool(password)},
            )
        con.commit()
        return jsonify(user=admin_user_record(user_id))
    except psycopg.errors.UniqueViolation:
        con.rollback()
        return (
            jsonify(
                error="ชื่อผู้ใช้ อีเมล เลขบัตร รหัสพนักงาน หรือเลขใบอนุญาตนี้ถูกใช้งานแล้ว"
            ),
            409,
        )
    except psycopg.DataError:
        con.rollback()
        return jsonify(error="รูปแบบข้อมูลพนักงานไม่ถูกต้อง"), 400
