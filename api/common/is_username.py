import re


def is_username(value):
    """ห้าม @ และช่องว่าง เพื่อไม่ให้ตั้งชื่อซ้ำกับอีเมลของคนอื่น"""
    return re.fullmatch(r"[^@\s]+", value) is not None
