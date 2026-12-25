from flask import jsonify

from api.controller.tickets.blueprint import tickets_bp
from api.middleware.require import require
from api.model.database.db import db
from api.model.session.current_user import current_user


@tickets_bp.get("/api/tickets")
@require()
def tickets():
    u = current_user()
    condition = (
        " WHERE p.user_id=%s"
        if u["role"] == "passenger"
        else " WHERE d.user_id=%s" if u["role"] == "driver" else ""
    )
    sql = (
        "SELECT t.ticket_id,t.booking_id,t.scanned_at,t.ticket_status,CASE WHEN p.user_id=%s THEN t.qr_code END qr_code,b.seat_number,b.booking_status,r.origin,r.destination,s.departure_time,v.license_plate,d.name driver_name,d.photo FROM ticket t JOIN booking b USING(booking_id) JOIN passenger p USING(passenger_id) JOIN trip tr ON tr.trip_id=b.trip_id JOIN route r ON r.route_id=tr.route_id JOIN schedule s ON s.schedule_id=tr.schedule_id JOIN vehicle v ON v.vehicle_id=tr.vehicle_id JOIN driver d ON d.driver_id=tr.driver_id"
        + condition
        + " ORDER BY t.ticket_id DESC"
    )
    with db().cursor() as c:
        c.execute(sql, (u["user_id"], *((u["user_id"],) if condition else ())))
        return jsonify(tickets=c.fetchall())
