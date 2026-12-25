from flask import jsonify

from api.controller.health.blueprint import health_bp


@health_bp.get("/")
def index():
    return jsonify(service="EveryVan API", health="/api/health")
