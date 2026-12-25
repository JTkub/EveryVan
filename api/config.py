"""ค่าตั้งต้นและสถานะที่ใช้ร่วมกันทั้ง API

อ่านผ่าน `config.ชื่อค่า` เสมอ ไม่ใช้ `from api.config import ...`
เพราะค่าบางตัวเปลี่ยนระหว่างทำงาน และเทสต์ต้องสลับฐานข้อมูลได้
"""
import os
import threading
from pathlib import Path

from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent
load_dotenv(ROOT.parent / ".env")
DATABASE_URL = os.getenv("DATABASE_URL", "")
MAX_CONTENT_LENGTH = 256 * 1024
# จำนวน reverse proxy ที่อยู่หน้า API (nginx ใน Docker = 1) ตั้งเกินจริงจะทำให้ปลอม IP ได้
TRUSTED_PROXIES = int(os.getenv("TRUSTED_PROXIES", "0"))
ALLOWED_ORIGINS = {
    value.strip()
    for value in (
        os.getenv("CORS_ORIGINS")
        or os.getenv("CORS_ORIGIN")
        or "http://localhost:5173,http://127.0.0.1:5173"
    ).split(",")
    if value.strip()
}

schema_ready = False
schema_lock = threading.Lock()
next_maintenance_at = 0.0
maintenance_lock = threading.Lock()
