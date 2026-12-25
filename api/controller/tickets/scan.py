import json

from flask import jsonify

from api.common.body import body
from api.common.now import now
from api.controller.tickets.blueprint import tickets_bp
from api.middleware.require import require
from api.model.access.can_manage_trip import can_manage_trip
from api.model.audit.audit import audit
from api.model.database.db import db
from api.model.recurring.constants import BANGKOK
from api.model.session.current_user import current_user


@tickets_bp.post("/api/scan")
@require("driver")
def scan():
    raw = body().get("qr_payload") or body().get("qr_code")
    code = raw.get("qr_code") if isinstance(raw, dict) else raw
    if isinstance(code, str) and code.lstrip().startswith("{"):
        try:
            payload = json.loads(code)
            code = payload.get("qr_code") if isinstance(payload, dict) else None
        except json.JSONDecodeError:
            code = None
    if not isinstance(code, str) or not code.strip() or len(code) > 255:
        return jsonify(valid=False, error="รหัสตั๋วไม่ถูกต้อง"), 400
    with db().cursor() as c:
        c.execute(
            """SELECT t.*,b.booking_status,b.seat_number,b.trip_id,pm.payment_status,
                r.destination,v.license_plate,s.departure_time,s.arrive_time,s.active_status,tr.trip_status
                FROM ticket t JOIN booking b USING(booking_id) JOIN payment pm USING(booking_id)
                JOIN trip tr ON tr.trip_id=b.trip_id JOIN route r ON r.route_id=tr.route_id
                JOIN vehicle v ON v.vehicle_id=tr.vehicle_id JOIN schedule s ON s.schedule_id=tr.schedule_id
                WHERE t.qr_code=%s FOR UPDATE OF tr,b,t""", (code.strip(),))
        ticket = c.fetchone()
        if not ticket:
            return jsonify(valid=False, error="ไม่พบตั๋ว"), 404
        if not can_manage_trip(ticket["trip_id"], current_user()):
            return jsonify(valid=False, error="ตั๋วไม่ได้อยู่ในความรับผิดชอบของคุณ"), 403
        if ticket["payment_status"] != "success" or ticket["booking_status"] not in ("paid", "boarded"):
            return jsonify(valid=False, error="ตั๋วยังไม่ชำระเงิน ถูกยกเลิก หรือใช้เดินทางแล้ว"), 409
        already = ticket["booking_status"] == "boarded"
        if not already:
            if (not ticket["active_status"] or ticket["trip_status"] not in ("waiting", "departed", "travelling")
                or ticket["departure_time"].astimezone(BANGKOK).date() != now().astimezone(BANGKOK).date()
                or (ticket["arrive_time"] and ticket["arrive_time"] <= now())):
                return jsonify(valid=False, error="ตั๋วไม่ใช่เที่ยวรถวันนี้ หรือเที่ยวรถปิดเช็กอินแล้ว"), 409
            c.execute("UPDATE booking SET booking_status='boarded' WHERE booking_id=%s", (ticket["booking_id"],))
            c.execute("UPDATE ticket SET ticket_status='boarded',scanned_at=NOW() WHERE ticket_id=%s RETURNING scanned_at",
                      (ticket["ticket_id"],))
            ticket["scanned_at"] = c.fetchone()["scanned_at"]
            ticket["ticket_status"] = "boarded"
            ticket["booking_status"] = "boarded"
            audit("ticket.scan_check_in", "ticket", ticket["ticket_id"], {"booking_id": ticket["booking_id"]})
        db().commit()
        return jsonify(valid=True, status="boarded", already_checked_in=already,
                       ticket=ticket, payment_status=ticket["payment_status"])
