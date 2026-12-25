from api.model.rate_limit import store


def refund_attempt(key):
    """คืนครั้งล่าสุด เพื่อให้รายการที่สำเร็จไม่กินโควตา"""
    with store.lock:
        times = store.attempts.get(key)
        if times:
            times.pop()
            if not times:
                del store.attempts[key]
