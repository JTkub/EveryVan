"""การแจ้งเตือน: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.notifications.blueprint import notifications_bp
from api.controller.notifications import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    notifications,
    read_notifications,
)
