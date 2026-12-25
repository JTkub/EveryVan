"""ตัวนับอยู่ในหน่วยความจำ ใช้ได้เพราะ API รันเป็น process เดียว (gunicorn --workers 1)"""
import threading

MAX_KEYS = 10_000

lock = threading.Lock()
attempts = {}  # key -> เวลาหมดอายุของแต่ละครั้ง เรียงจากเก่าไปใหม่
