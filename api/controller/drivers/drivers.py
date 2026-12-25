from flask import jsonify

from api.controller.drivers.blueprint import drivers_bp
from api.model.database.db import db


@drivers_bp.get("/api/drivers")
def drivers():
    with db().cursor() as c:
        c.execute("SELECT * FROM driver ORDER BY name")
        return jsonify(drivers=c.fetchall())
