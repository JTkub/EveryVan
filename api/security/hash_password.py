import base64
import hashlib
import secrets

from .constants import PASSWORD_ITERATIONS


def hash_password(value: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256", value.encode("utf-8"), salt, PASSWORD_ITERATIONS
    )
    return base64.b64encode(salt + digest).decode("ascii")
