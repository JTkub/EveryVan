"""เส้นทางรถ: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.routes.blueprint import routes_bp
from api.controller.routes import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    routes,
)
