"""จุดเริ่มของ API: สร้าง Flask app แล้วผูก middleware กับ controller"""
from __future__ import annotations

import os
import sys
from pathlib import Path

# รองรับการรันตรงด้วย `python api/app.py` นอกเหนือจาก `api.app:app`
if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import psycopg
from flask import Flask
from werkzeug.middleware.proxy_fix import ProxyFix

from api import config
from api.controller import BLUEPRINTS
from api.middleware.before import before
from api.middleware.cors import cors
from api.middleware.database_unavailable import database_unavailable
from api.middleware.invalid_data import invalid_data
from api.model.database.close_db import close_db

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = config.MAX_CONTENT_LENGTH
if config.TRUSTED_PROXIES:
    app.wsgi_app = ProxyFix(app.wsgi_app, x_for=config.TRUSTED_PROXIES)

app.register_error_handler(psycopg.OperationalError, database_unavailable)
app.register_error_handler(psycopg.DataError, invalid_data)
app.register_error_handler(psycopg.IntegrityError, invalid_data)
app.before_request(before)
app.after_request(cors)
app.teardown_appcontext(close_db)

for blueprint in BLUEPRINTS:
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host=os.getenv("HOST", "127.0.0.1"), port=int(os.getenv("PORT", "5000")))
