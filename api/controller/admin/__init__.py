"""ผู้ดูแลจัดการบัญชี: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.admin.blueprint import admin_bp
from api.controller.admin import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    admin_users,
    create_employee,
    update_managed_user,
)
