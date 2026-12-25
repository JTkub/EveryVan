from flask import jsonify

from api.controller.followers.blueprint import followers_bp
from api.middleware.require import require
from api.model.database.db import db
from api.model.session.uid import uid


@followers_bp.get("/api/followers")
@require()
def followers():
    user_id = uid()
    # ชื่อเจ้าของเบอร์เปิดเผยหลังเขาตอบรับแล้วเท่านั้น ไม่เช่นนั้นใครก็สุ่มเบอร์เพื่อหาชื่อคนได้
    with db().cursor() as c:
        c.execute(
            "SELECT f.follower_id id,CASE WHEN f.follower_status='accepted' THEN u.first_name||' '||u.last_name ELSE 'เบอร์ลงท้าย '||COALESCE(RIGHT(u.phone,4),'-') END name,CASE WHEN f.follower_status='accepted' THEN u.phone END phone,f.relationship,f.follower_status status FROM travel_follower f JOIN app_user u ON u.user_id=f.follower_user_id WHERE f.passenger_user_id=%s ORDER BY f.created_at DESC",
            (user_id,),
        )
        outgoing = c.fetchall()
        c.execute(
            "SELECT f.follower_id id,u.first_name||' '||u.last_name name,u.phone,f.relationship,f.follower_status status FROM travel_follower f JOIN app_user u ON u.user_id=f.passenger_user_id WHERE f.follower_user_id=%s AND f.follower_status='pending' ORDER BY f.created_at DESC",
            (user_id,),
        )
        incoming = c.fetchall()
        c.execute(
            "SELECT f.follower_id id,u.first_name||' '||u.last_name name,u.phone,f.relationship,f.follower_status status,r.destination,t.current_stop,t.current_stop_updated_at,t.trip_status,s.departure_time FROM travel_follower f JOIN app_user u ON u.user_id=f.passenger_user_id LEFT JOIN passenger p ON p.user_id=u.user_id LEFT JOIN booking b ON b.passenger_id=p.passenger_id AND b.booking_status IN ('paid','boarded') LEFT JOIN trip t ON t.trip_id=b.trip_id LEFT JOIN route r ON r.route_id=t.route_id LEFT JOIN schedule s ON s.schedule_id=t.schedule_id WHERE f.follower_user_id=%s AND f.follower_status='accepted' ORDER BY s.departure_time DESC NULLS LAST",
            (user_id,),
        )
        tracking = c.fetchall()
    return jsonify(outgoing=outgoing, incoming=incoming, tracking=tracking)
