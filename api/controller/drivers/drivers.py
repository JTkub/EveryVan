from flask import jsonify

from api.controller.drivers.blueprint import drivers_bp
from api.model.database.db import db
from api.model.session.uid import uid


@drivers_bp.get("/api/drivers")
def drivers():
    with db().cursor() as c:
        # endpoint นี้เปิดสาธารณะ เบอร์โทรส่งให้เฉพาะคนขับเจ้าของข้อมูล
        c.execute(
            "SELECT driver_id,name,photo,rating,CASE WHEN user_id=%s THEN phone END phone FROM driver ORDER BY name",
            (uid(),),
        )
        return jsonify(drivers=c.fetchall())
