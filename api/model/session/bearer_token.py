from flask import request


def bearer_token():
    return request.headers.get("Authorization", "").removeprefix("Bearer ").strip()
