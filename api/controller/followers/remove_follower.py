from flask import jsonify

from api.controller.followers.blueprint import followers_bp
from api.middleware.require import require
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.session.uid import uid


@followers_bp.delete("/api/followers/<int:follower_id>")
@require("passenger")
def remove_follower(follower_id):
    with db().cursor() as c:
        c.execute(
            "DELETE FROM travel_follower WHERE follower_id=%s AND passenger_user_id=%s RETURNING follower_id",
            (follower_id, uid()),
        )
        deleted = c.fetchone()
        if not deleted:
            return jsonify(error="ไม่พบผู้ติดตามหรือคุณไม่มีสิทธิ์ลบ"), 404
        audit("follower.remove", "travel_follower", follower_id)
        db().commit()
    return jsonify(ok=True)
