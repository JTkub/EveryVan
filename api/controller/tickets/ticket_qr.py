import io
import json

import qrcode
from flask import Response, jsonify
from qrcode.image.pure import PyPNGImage

from api.controller.tickets.blueprint import tickets_bp
from api.middleware.require import require
from api.model.access.can_access_ticket import can_access_ticket
from api.model.database.db import db
from api.model.session.current_user import current_user


@tickets_bp.get("/api/tickets/<int:ticket_id>/qr")
@require()
def ticket_qr(ticket_id):
    if not can_access_ticket(ticket_id, current_user()):
        return jsonify(error="คุณไม่มีสิทธิ์เข้าถึงตั๋วนี้"), 403
    with db().cursor() as c:
        c.execute("SELECT * FROM ticket WHERE ticket_id=%s", (ticket_id,))
        t = c.fetchone()
    if not t:
        return jsonify(error="ไม่พบตั๋ว"), 404
    image = qrcode.make(
        json.dumps(
            {"ticket_id": ticket_id, "qr_code": t["qr_code"]}, separators=(",", ":")
        ),
        image_factory=PyPNGImage,
    )
    out = io.BytesIO()
    image.save(out)
    return Response(out.getvalue(), mimetype="image/png")
