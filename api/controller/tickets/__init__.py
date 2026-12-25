"""ตั๋วและการสแกน QR: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.tickets.blueprint import tickets_bp
from api.controller.tickets import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    tickets,
    ticket_qr,
    scan,
)
