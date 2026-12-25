from api.model.database.db import db
from api.model.session.bearer_token import bearer_token
from api.security import hash_token


def uid():
    token = bearer_token()
    if not token:
        return None
    with db().cursor() as c:
        c.execute(
            "SELECT s.user_id FROM auth_session s JOIN app_user u USING(user_id) WHERE s.token_hash=%s AND s.expires_at>NOW() AND u.is_active",
            (hash_token(token),),
        )
        row = c.fetchone()
        return row["user_id"] if row else None
