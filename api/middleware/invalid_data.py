from flask import jsonify


def invalid_data(_error):
    """ค่าที่ฐานข้อมูลไม่รับ เช่น วันที่ผิดหรือข้อความยาวเกิน เป็นความผิดของคำขอ ไม่ใช่ระบบล่ม"""
    return jsonify(error="ข้อมูลไม่ถูกต้องหรือยาวเกินกำหนด"), 400
