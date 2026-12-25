"""คนขับและรีวิว: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.drivers.blueprint import drivers_bp
from api.controller.drivers import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    drivers,
    create_driver_review,
)
