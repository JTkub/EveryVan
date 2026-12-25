"""สมัคร เข้าสู่ระบบ และข้อมูลส่วนตัว: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.auth.blueprint import auth_bp
from api.controller.auth import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    register,
    login,
    session,
    logout,
    profile,
    change_password,
)
