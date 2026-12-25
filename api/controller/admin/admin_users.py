from flask import jsonify, request

from api.controller.admin.blueprint import admin_bp
from api.middleware.require import require
from api.model.account.constants import EMPLOYEE_ROLES
from api.model.database.db import db
from api.view.admin_user_record import admin_user_record


@admin_bp.get("/api/admin/users")
@require("admin")
def admin_users():
    query = str(request.args.get("q", "")).strip()
    role = str(request.args.get("role", "")).strip()
    status = str(request.args.get("status", "")).strip()
    clauses = []
    params = []
    if query:
        clauses.append(
            "(u.username ILIKE %s OR u.email ILIKE %s OR u.phone ILIKE %s OR u.first_name||' '||u.last_name ILIKE %s)"
        )
        params.extend([f"%{query}%"] * 4)
    if role:
        if role not in ("passenger", "admin", *EMPLOYEE_ROLES):
            return jsonify(error="ประเภทบัญชีไม่ถูกต้อง"), 400
        clauses.append("u.role=%s")
        params.append(role)
    if status in ("active", "inactive"):
        clauses.append("u.is_active=%s")
        params.append(status == "active")
    where = (" WHERE " + " AND ".join(clauses)) if clauses else ""
    with db().cursor() as c:
        c.execute(
            "SELECT u.user_id FROM app_user u"
            + where
            + " ORDER BY CASE WHEN u.role='admin' THEN 0 WHEN u.role='passenger' THEN 2 ELSE 1 END,u.create_at DESC",
            params,
        )
        ids = [row["user_id"] for row in c.fetchall()]
    return jsonify(users=[admin_user_record(user_id) for user_id in ids])
