from functools import wraps

from flask import jsonify

from api.model.session.current_user import current_user


def require(*roles):
    def deco(fn):
        @wraps(fn)
        def wrap(*a, **kw):
            u = current_user()
            if not u:
                return jsonify(error="กรุณาเข้าสู่ระบบก่อนใช้งาน"), 401
            if roles and u["role"] not in roles:
                return jsonify(error="บัญชีนี้ไม่มีสิทธิ์ทำรายการ"), 403
            return fn(*a, **kw)

        return wrap

    return deco
