from flask import jsonify

from api.controller.notifications.blueprint import notifications_bp
from api.middleware.require import require
from api.model.database.db import db
from api.model.session.uid import uid


@notifications_bp.post("/api/notifications/read")
@require()
def read_notifications():
    with db().cursor() as c:
        c.execute("UPDATE notification SET is_read=TRUE WHERE user_id=%s", (uid(),))
        db().commit()
    return jsonify(ok=True)
