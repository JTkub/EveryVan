import json

from api.model.database.db import db
from api.model.session.uid import uid


def audit(action, entity, eid="", payload=None):
    with db().cursor() as c:
        c.execute(
            "INSERT INTO audit_log(user_id,action,entity,entity_id,payload) VALUES(%s,%s,%s,%s,%s)",
            (uid(), action, entity, str(eid), json.dumps(payload or {})),
        )
