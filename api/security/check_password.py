import base64
import hashlib
import secrets

from .constants import PASSWORD_ITERATIONS


def check_password(value: str, stored: str) -> bool:
    try:
        raw = base64.b64decode(stored)
        for iterations in (PASSWORD_ITERATIONS, 180_000):
            expected = hashlib.pbkdf2_hmac(
                "sha256", value.encode("utf-8"), raw[:16], iterations
            )
            if secrets.compare_digest(expected, raw[16:]):
                return True
        return False
    except (ValueError, TypeError):
        return False
