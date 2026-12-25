from flask import jsonify

from api.controller.auth.blueprint import auth_bp
from api.middleware.require import require
from api.model.database.db import db
from api.model.session.bearer_token import bearer_token
from api.security import hash_token


@auth_bp.post("/api/auth/logout")
@require()
def logout():
    with db().cursor() as c:
        c.execute(
            "DELETE FROM auth_session WHERE token_hash=%s",
            (hash_token(bearer_token()),),
        )
    db().commit()
    return jsonify(ok=True)
