from api.model.database.db import db


def notify_followers(trip_id, message, kind="incident"):
    with db().cursor() as c:
        c.execute(
            "INSERT INTO notification(user_id,message,notification_type) SELECT DISTINCT f.follower_user_id,%s,%s FROM booking b JOIN passenger p USING(passenger_id) JOIN travel_follower f ON f.passenger_user_id=p.user_id WHERE b.trip_id=%s AND b.booking_status IN ('paid','boarded') AND f.follower_status='accepted'",
            (message, kind, trip_id),
        )
