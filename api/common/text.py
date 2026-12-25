def text(data, name):
    """อ่านค่าข้อความจากคำขอ ชนิดอื่นถือว่าไม่ได้ส่งมา"""
    value = data.get(name)
    return value if isinstance(value, str) else ""
