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

from api import config
from api.controller import BLUEPRINTS
from api.middleware.before import before
from api.middleware.cors import cors
from api.middleware.database_unavailable import database_unavailable
from api.model.database.close_db import close_db

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = config.MAX_CONTENT_LENGTH

app.register_error_handler(psycopg.OperationalError, database_unavailable)
app.before_request(before)
app.after_request(cors)
app.teardown_appcontext(close_db)

for blueprint in BLUEPRINTS:
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5000")))
