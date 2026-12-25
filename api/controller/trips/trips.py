from flask import jsonify

from api.controller.trips.blueprint import trips_bp
from api.model.database.db import db
from api.model.journey.route_stops import route_stops
from api.model.session.current_user import current_user


@trips_bp.get("/api/trips")
def trips():
    u = current_user()
    with db().cursor() as c:
        c.execute(
            "SELECT t.trip_id,t.trip_status,t.current_stop,t.current_stop_updated_at,t.drop_off_points,t.fare,r.origin,r.destination,s.departure_time,s.arrive_time,v.vehicle_type,v.license_plate,v.total_seats,d.driver_id,d.user_id driver_user_id,d.name driver_name,d.photo,d.license_id,COALESCE(array_agg(b.seat_number) FILTER(WHERE b.booking_status NOT IN ('cancelled','completed','alighted')),ARRAY[]::text[]) occupied,COALESCE(array_agg(b.seat_number) FILTER(WHERE b.booking_status='pending'),ARRAY[]::text[]) pending FROM trip t JOIN route r USING(route_id) JOIN schedule s USING(schedule_id) JOIN vehicle v USING(vehicle_id) JOIN driver d USING(driver_id) LEFT JOIN booking b USING(trip_id) WHERE s.active_status GROUP BY t.trip_id,t.trip_status,t.current_stop,t.current_stop_updated_at,t.drop_off_points,t.fare,r.origin,r.destination,s.departure_time,s.arrive_time,v.vehicle_type,v.license_plate,v.total_seats,d.driver_id,d.user_id,d.name,d.photo,d.license_id ORDER BY s.departure_time"
        )
        out = []
        for x in c.fetchall():
            if u and u["role"] == "driver" and x["driver_user_id"] != u["user_id"]:
                continue
            if not u or u["role"] == "passenger":
                stops = route_stops(x["drop_off_points"], x["destination"], x["origin"])
                current_index = stops.index(x["current_stop"]) if x["current_stop"] in stops else -1
                has_next_stop = max(current_index, 0) < len(stops) - 1
                if x["trip_status"] != "waiting" and not (x["trip_status"] in ("travelling", "departed") and has_next_stop):
                    continue
            out.append(
                {
                    "id": str(x["trip_id"]),
                    "plateNo": x["license_plate"],
                    "vanType": x["vehicle_type"],
                    "capacity": x["total_seats"],
                    "status": x["trip_status"].title(),
                    "origin": x["origin"],
                    "destination": x["destination"],
                    "dropOffPoints": route_stops(x["drop_off_points"], x["destination"], x["origin"]),
                    "departureTime": x["departure_time"].strftime("%H:%M"),
                    "arrivalTime": (
                        x["arrive_time"].strftime("%H:%M") if x["arrive_time"] else None
                    ),
                    "price": float(x["fare"]),
                    "driverId": str(x["driver_id"]),
                    "occupiedSeats": [int(s) for s in x["occupied"]],
                    "pendingSeats": [int(s) for s in x["pending"]],
                    "date": x["departure_time"].date().isoformat(),
                    "currentStop": x["current_stop"],
                    "currentStopUpdatedAt": x["current_stop_updated_at"],
                    "driver": {
                        "name": x["driver_name"],
                        "photo": x["photo"],
                        "licenseNo": x["license_id"],
                    },
                }
            )
        return jsonify(vans=out)
