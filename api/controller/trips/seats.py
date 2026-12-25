from flask import jsonify

from api.controller.trips.blueprint import trips_bp
from api.model.database.db import db


@trips_bp.get("/api/trips/<int:trip_id>/seats")
def seats(trip_id):
    with db().cursor() as c:
        c.execute(
            "SELECT v.total_seats,COALESCE(array_agg(b.seat_number) FILTER(WHERE b.booking_status NOT IN ('cancelled','completed','alighted')),ARRAY[]::text[]) occupied FROM trip t JOIN vehicle v USING(vehicle_id) LEFT JOIN booking b USING(trip_id) WHERE t.trip_id=%s GROUP BY v.total_seats",
            (trip_id,),
        )
        x = c.fetchone()
    if not x:
        return jsonify(error="ไม่พบเที่ยวรถ"), 404
    return jsonify(total=x["total_seats"], occupied=x["occupied"])
