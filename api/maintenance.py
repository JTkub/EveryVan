"""Run with python -m api.maintenance; does not depend on visitors opening the web."""
import logging
import time

from api.app import app
from api.model.booking.cleanup_expired import cleanup_expired
from api.model.database.db import db
from api.model.database.initialize_schema import initialize_schema
from api.model.notification.create_departure_notifications import create_departure_notifications
from api.model.recurring.generate_daily_trips import generate_daily_trips


def run_once():
    with app.app_context():
        initialize_schema()
        created = generate_daily_trips(db())
        db().commit()
        cleanup_expired()
        create_departure_notifications()
        return created


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    while True:
        try:
            logging.info("Daily queue: %s trips created", run_once())
        except Exception:
            logging.exception("Daily queue failed; retrying in 30 seconds")
        time.sleep(30)
