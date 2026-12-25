"""เที่ยวรถ: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.trips.blueprint import trips_bp
from api.controller.trips import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    trips,
    seats,
    create_trip,
    alight_stop,
    trip_location,
    trip_status,
    trip_time,
    trip_incident,
    complete_trip,
)
