"""การจอง: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.bookings.blueprint import bookings_bp
from api.controller.bookings import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    bookings,
    create_booking,
    pay,
    cancel,
    board,
    alight,
)
