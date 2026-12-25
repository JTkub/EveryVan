"""สถานะบริการ: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.health.blueprint import health_bp
from api.controller.health import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    health,
    index,
)
