"""รายงานการเงิน: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.reports.blueprint import reports_bp
from api.controller.reports import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    report,
)
