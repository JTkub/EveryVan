from flask import jsonify

from api.controller.recurring.blueprint import recurring_bp
from api.middleware.require import require
from api.model.database.db import db


@recurring_bp.get("/api/recurring-schedules")
@require("staff", "dispatcher", "admin")
def recurring_schedules():
    with db().cursor() as c:
        c.execute("""SELECT rs.*,r.origin,r.destination,v.license_plate,v.vehicle_type,v.total_seats,d.name driver_name
            FROM recurring_schedule rs JOIN route r USING(route_id)
            JOIN vehicle v USING(vehicle_id) JOIN driver d USING(driver_id)
            ORDER BY rs.departure_time,rs.recurring_id""")
        items = c.fetchall()
        for item in items:
            item["departure_time"] = item["departure_time"].strftime("%H:%M")
            item["start_date"] = item["start_date"].isoformat()
            item["price"] = float(item.pop("fare"))
    return jsonify(schedules=items)
