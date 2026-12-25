from flask import jsonify

from api.controller.health.blueprint import health_bp


@health_bp.get("/api/health")
def health():
    return jsonify(status="ok", database="postgresql")
