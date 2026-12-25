import math
import time

from api.model.rate_limit import store


def take_attempt(key, limit, window):
    """บันทึกหนึ่งครั้ง คืน 0 ถ้ายังไม่เกิน หรือจำนวนวินาทีที่ต้องรอถ้าเกินแล้ว"""
    now = time.monotonic()
    with store.lock:
        if len(store.attempts) >= store.MAX_KEYS:
            for old in [k for k, times in store.attempts.items() if times[-1] <= now]:
                del store.attempts[old]
        recent = [expires for expires in store.attempts.get(key, ()) if expires > now]
        if len(recent) >= limit:
            return max(1, math.ceil(recent[0] - now))
        store.attempts[key] = [*recent, now + window]
    return 0
