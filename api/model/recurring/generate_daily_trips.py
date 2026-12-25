import json
from datetime import datetime, timedelta

from api.model.recurring.constants import BANGKOK, HORIZON_DAYS
from api.model.recurring.lock_generation import lock_generation


def generate_daily_trips(connection, current=None):
    """Synchronize a seven-day window. Never rewrite booked or manually adjusted trips."""
    current = (current or datetime.now(BANGKOK)).astimezone(BANGKOK)
    today = current.date()
    created = 0
    with connection.cursor() as c:
        lock_generation(c)
        c.execute("SELECT * FROM recurring_schedule ORDER BY recurring_id FOR UPDATE")
        for template in c.fetchall():
            # Pause only unbooked, untouched future trips. Occurrence records remain
            # so resuming reactivates the same trip instead of creating duplicates.
            c.execute("""UPDATE schedule s SET active_status=FALSE
                FROM trip t WHERE t.schedule_id=s.schedule_id AND t.recurring_id=%s
                AND s.departure_time>%s AND t.trip_status='waiting' AND NOT t.schedule_override
                AND NOT EXISTS(SELECT 1 FROM booking b WHERE b.trip_id=t.trip_id
                    AND b.booking_status NOT IN ('cancelled','completed','alighted'))
                AND (%s=FALSE OR t.service_date<%s)""",
                (template["recurring_id"], current, template["enabled"], template["start_date"]))
            if not template["enabled"]:
                continue
            # Also update generated trips beyond the current window after an edit.
            c.execute("""SELECT t.trip_id,t.schedule_id,t.service_date FROM trip t
                JOIN schedule s USING(schedule_id) WHERE t.recurring_id=%s
                AND s.departure_time>%s AND t.trip_status='waiting' AND NOT t.schedule_override
                AND t.service_date>=%s AND NOT EXISTS(SELECT 1 FROM booking b
                    WHERE b.trip_id=t.trip_id AND b.booking_status NOT IN ('cancelled','completed','alighted'))
                ORDER BY t.trip_id FOR UPDATE OF t,s""",
                (template["recurring_id"], current, template["start_date"]))
            for trip in c.fetchall():
                dep = datetime.combine(trip["service_date"], template["departure_time"], BANGKOK)
                c.execute("UPDATE schedule SET departure_time=%s,arrive_time=%s,active_status=%s WHERE schedule_id=%s",
                          (dep, dep + timedelta(minutes=template["duration_minutes"]), dep > current, trip["schedule_id"]))
                c.execute("UPDATE trip SET route_id=%s,driver_id=%s,vehicle_id=%s,fare=%s,drop_off_points=%s::jsonb WHERE trip_id=%s",
                          (template["route_id"], template["driver_id"], template["vehicle_id"], template["fare"], json.dumps(template["drop_off_points"]), trip["trip_id"]))
            for offset in range(HORIZON_DAYS):
                service_date = today + timedelta(days=offset)
                dep = datetime.combine(service_date, template["departure_time"], BANGKOK)
                if service_date < template["start_date"] or dep <= current:
                    continue
                c.execute("SELECT 1 FROM trip WHERE recurring_id=%s AND service_date=%s",
                          (template["recurring_id"], service_date))
                if c.fetchone():
                    continue
                c.execute("INSERT INTO schedule(departure_time,arrive_time) VALUES(%s,%s) RETURNING schedule_id",
                          (dep, dep + timedelta(minutes=template["duration_minutes"])))
                schedule_id = c.fetchone()["schedule_id"]
                c.execute("""INSERT INTO trip(route_id,driver_id,vehicle_id,schedule_id,fare,drop_off_points,recurring_id,service_date)
                    VALUES(%s,%s,%s,%s,%s,%s::jsonb,%s,%s)""",
                    (template["route_id"], template["driver_id"], template["vehicle_id"], schedule_id,
                     template["fare"], json.dumps(template["drop_off_points"]), template["recurring_id"], service_date))
                created += 1
    return created
