from flask import jsonify

from api.controller.notifications.blueprint import notifications_bp
from api.middleware.require import require
from api.model.database.db import db
from api.model.session.uid import uid


@notifications_bp.get("/api/notifications")
@require()
def notifications():
    with db().cursor() as c:
        c.execute(
            "SELECT notification_id,message,notification_type,is_read,created_at FROM notification WHERE user_id=%s ORDER BY created_at DESC LIMIT 30",
            (uid(),),
        )
        return jsonify(notifications=c.fetchall())
