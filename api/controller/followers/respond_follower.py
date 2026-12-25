from flask import jsonify

from api.common.body import body
from api.controller.followers.blueprint import followers_bp
from api.middleware.require import require
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.uid import uid


@followers_bp.patch("/api/followers/<int:follower_id>")
@require()
def respond_follower(follower_id):
    status = body().get("status")
    if status not in ("accepted", "denied"):
        return jsonify(error="สถานะคำขอไม่ถูกต้อง"), 400
    with db().cursor() as c:
        c.execute(
            "UPDATE travel_follower SET follower_status=%s WHERE follower_id=%s AND follower_user_id=%s AND follower_status='pending' RETURNING *",
            (status, follower_id, uid()),
        )
        record = c.fetchone()
        if not record:
            return jsonify(error="ไม่พบคำขอที่รอการตอบรับ"), 404
        audit("follower.respond", "travel_follower", follower_id, {"status": status})
        db().commit()
    return jsonify(follower=record)
