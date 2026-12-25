from api.model.database.db import db
from api.model.session.uid import uid


def current_user():
    if not uid():
        return None
    with db().cursor() as c:
        c.execute("SELECT * FROM app_user WHERE user_id=%s", (uid(),))
        return c.fetchone()
