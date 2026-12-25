from flask import jsonify


def database_unavailable(_error):
    return (
        jsonify(
            error="ไม่สามารถเชื่อมต่อ PostgreSQL ได้ กรุณาตรวจสอบ DATABASE_URL และสถานะฐานข้อมูล"
        ),
        503,
    )
