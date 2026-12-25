from flask import jsonify


def too_many_requests(wait, message="ทำรายการถี่เกินไป"):
    minutes = -(-wait // 60)
    response = jsonify(error=f"{message} กรุณารอประมาณ {minutes} นาทีแล้วลองใหม่")
    response.status_code = 429
    response.headers["Retry-After"] = str(wait)
    return response
