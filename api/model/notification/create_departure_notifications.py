from api.model.database.db import db


def create_departure_notifications():
    with db().cursor() as c:
        c.execute(
            "INSERT INTO notification(user_id,message,notification_type) SELECT DISTINCT p.user_id,'รถของคุณใกล้ถึงเวลาออกเดินทาง กรุณาเตรียมตัว','departure' FROM booking b JOIN passenger p USING(passenger_id) JOIN trip t ON t.trip_id=b.trip_id JOIN schedule s ON s.schedule_id=t.schedule_id WHERE b.booking_status='paid' AND s.departure_time BETWEEN NOW() AND NOW()+INTERVAL '15 minutes' AND NOT EXISTS (SELECT 1 FROM notification n WHERE n.user_id=p.user_id AND n.notification_type='departure' AND n.created_at > NOW()-INTERVAL '1 hour')"
        )
    db().commit()
