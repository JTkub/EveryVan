def is_thai_id(value):
    return len(value) == 13 and value.isascii() and value.isdigit()
