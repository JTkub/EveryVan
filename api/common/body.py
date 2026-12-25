from flask import request


def body():
    return request.get_json(silent=True) or {}
