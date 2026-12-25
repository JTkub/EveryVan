from api.model.database.db import db


def cleanup_expired():
    with db().cursor() as c:
        c.execute(
            "UPDATE booking SET booking_status='cancelled' WHERE booking_status='pending' AND expires_at < NOW()"
        )
        c.execute(
            "UPDATE payment SET payment_status='cancelled' WHERE booking_id IN (SELECT booking_id FROM booking WHERE booking_status='cancelled') AND payment_status='unpaid'"
        )
        # Safety net: release boarded seats at the scheduled arrival time even if
        # the driver or queue staff forgot to mark each passenger as alighted.
        c.execute(
            "UPDATE booking b SET booking_status='alighted' FROM trip t JOIN schedule s USING(schedule_id) WHERE b.trip_id=t.trip_id AND b.booking_status='boarded' AND s.arrive_time IS NOT NULL AND s.arrive_time<=NOW() RETURNING b.booking_id"
        )
        released_booking_ids = [row["booking_id"] for row in c.fetchall()]
        if released_booking_ids:
            c.execute(
                "UPDATE ticket SET ticket_status='alighted' WHERE booking_id=ANY(%s)",
                (released_booking_ids,),
            )
    db().commit()
