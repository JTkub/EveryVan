from flask import jsonify

from api.controller.bookings.blueprint import bookings_bp
from api.middleware.require import require
from api.model.database.db import db
from api.model.session.current_user import current_user


@bookings_bp.get("/api/bookings")
@require()
def bookings():
    u = current_user()
    filt = (
        "AND p.user_id=%s"
        if u["role"] == "passenger"
        else (
            "AND tr.driver_id IN (SELECT driver_id FROM driver WHERE user_id=%s)"
            if u["role"] == "driver"
            else ""
        )
    )
    with db().cursor() as c:
        c.execute(
            "SELECT b.*,u.first_name||' '||u.last_name passenger_name,u.phone,r.origin,r.destination,s.departure_time,v.license_plate,d.driver_id,d.name driver_name,d.photo driver_photo,t.ticket_id,CASE WHEN p.user_id=%s THEN t.qr_code END qr_code,pm.payment_status,pm.receipt_no,pm.amount FROM booking b JOIN passenger p USING(passenger_id) JOIN app_user u USING(user_id) JOIN trip tr ON tr.trip_id=b.trip_id JOIN route r ON r.route_id=tr.route_id JOIN schedule s ON s.schedule_id=tr.schedule_id JOIN vehicle v ON v.vehicle_id=tr.vehicle_id JOIN driver d ON d.driver_id=tr.driver_id LEFT JOIN ticket t USING(booking_id) LEFT JOIN payment pm USING(booking_id) WHERE 1=1 "
            + filt
            + " ORDER BY b.booking_datetime DESC",
            (u["user_id"], *((u["user_id"],) if filt else ())),
        )
        return jsonify(bookings=c.fetchall())
