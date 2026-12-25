def is_photo(value):
    """รับเฉพาะรูปที่อัปโหลดมากับคำขอ หรือไฟล์ในเว็บนี้ ไม่รับลิงก์ภายนอก"""
    if not value:
        return True
    return isinstance(value, str) and (
        value.startswith("data:image/") or (value.startswith("/") and not value.startswith("//"))
    )
