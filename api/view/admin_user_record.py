from api.model.database.db import db


def admin_user_record(user_id):
    with db().cursor() as c:
        c.execute(
            """
            SELECT u.user_id,u.username,u.first_name,u.last_name,u.birthdate,u.phone,u.email,
                   u.role,u.is_active,u.create_at,s.department,s.id_card staff_id_card,
                   d.license_id,d.photo,p.id_card passenger_id_card
            FROM app_user u
            LEFT JOIN staff s ON s.user_id=u.user_id
            LEFT JOIN driver d ON d.user_id=u.user_id
            LEFT JOIN passenger p ON p.user_id=u.user_id
            WHERE u.user_id=%s
        """,
            (user_id,),
        )
        row = c.fetchone()
    if not row:
        return None
    is_staff_role = row["role"] in ("staff", "dispatcher", "accountant")
    return {
        "id": row["user_id"],
        "username": row["username"] or row["email"],
        "name": f'{row["first_name"]} {row["last_name"]}',
        "dob": str(row["birthdate"] or ""),
        "phone": row["phone"] or "",
        "email": row["email"],
        "role": row["role"],
        "isActive": row["is_active"],
        "createdAt": row["create_at"],
        "department": (row["department"] or "") if is_staff_role else "",
        "employeeId": (row["staff_id_card"] or "") if is_staff_role else "",
        "licenseId": (row["license_id"] or "") if row["role"] == "driver" else "",
        "photo": (row["photo"] or "") if row["role"] == "driver" else "",
        "thaiId": (
            (row["passenger_id_card"] or "") if row["role"] == "passenger" else ""
        ),
    }
