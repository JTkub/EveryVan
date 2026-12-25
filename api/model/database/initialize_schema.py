from api import config
from api.model.account.disable_default_demo_accounts import disable_default_demo_accounts
from api.model.database.db import db


def initialize_schema():
    if not config.schema_ready:
        with config.schema_lock:
            if not config.schema_ready:
                with db().cursor() as c:
                    c.execute("SELECT pg_advisory_xact_lock(73819023)")
                    c.execute((config.ROOT / "ticket_schema.sql").read_text(encoding="utf8"))
                disable_default_demo_accounts()
                db().commit()
                config.schema_ready = True
