from flask import jsonify

from api.controller.reports.blueprint import reports_bp
from api.middleware.require import require
from api.model.database.db import db


@reports_bp.get("/api/reports/daily")
@require("accountant", "staff", "dispatcher", "admin")
def report():
    with db().cursor() as c:
        c.execute(
            "SELECT COUNT(*) count,COALESCE(SUM(amount),0) total FROM payment WHERE payment_status='success' AND (payment_datetime AT TIME ZONE 'Asia/Bangkok')::date=(NOW() AT TIME ZONE 'Asia/Bangkok')::date"
        )
        s = c.fetchone()
        c.execute(
            "SELECT pm.*,u.first_name||' '||u.last_name passenger_name FROM payment pm JOIN booking b USING(booking_id) JOIN passenger p USING(passenger_id) JOIN app_user u USING(user_id) ORDER BY pm.payment_datetime DESC"
        )
        return jsonify(summary=s, transactions=c.fetchall())
