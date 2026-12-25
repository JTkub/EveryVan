from flask import jsonify

from api.controller.auth.blueprint import auth_bp
from api.middleware.require import require
from api.model.session.bearer_token import bearer_token
from api.model.session.current_user import current_user
from api.view.public_user import public_user


@auth_bp.get("/api/auth/session")
@require()
def session():
    return jsonify(token=bearer_token(), user=public_user(current_user()))
