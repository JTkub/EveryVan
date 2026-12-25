from api.model.database.db import db


def notify_trip(trip_id, message, kind="schedule_change"):
    with db().cursor() as c:
        c.execute(
            "INSERT INTO notification(user_id,message,notification_type) SELECT p.user_id,%s,%s FROM booking b JOIN passenger p USING(passenger_id) WHERE b.trip_id=%s AND b.booking_status NOT IN ('cancelled','completed','alighted')",
            (message, kind, trip_id),
        )
