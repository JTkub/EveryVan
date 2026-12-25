from flask import jsonify

from api.controller.routes.blueprint import routes_bp
from api.model.database.db import db


@routes_bp.get("/api/routes")
def routes():
    with db().cursor() as c:
        c.execute("SELECT * FROM route ORDER BY destination")
        return jsonify(routes=c.fetchall())
