"""คิวสายประจำ: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.recurring.blueprint import recurring_bp
from api.controller.recurring import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    recurring_schedules,
    save_recurring_schedule,
)
