import time

from flask import request

from api import config
from api.model.booking.cleanup_expired import cleanup_expired
from api.model.database.db import db
from api.model.database.initialize_schema import initialize_schema
from api.model.notification.create_departure_notifications import create_departure_notifications
from api.model.recurring.generate_daily_trips import generate_daily_trips


def before():
    if request.method == "OPTIONS":
        return "", 204
    if request.path.startswith("/api/"):
        initialize_schema()
        current = time.monotonic()
        if current >= config.next_maintenance_at and config.maintenance_lock.acquire(
            blocking=False
        ):
            try:
                generate_daily_trips(db())
                db().commit()
                cleanup_expired()
                create_departure_notifications()
                with db().cursor() as c:
                    c.execute("DELETE FROM auth_session WHERE expires_at<=NOW()")
                db().commit()
                config.next_maintenance_at = current + 5
            finally:
                config.maintenance_lock.release()
