import psycopg
from flask import g
from psycopg.rows import dict_row

from api import config


def db():
    if not config.DATABASE_URL:
        raise psycopg.OperationalError("DATABASE_URL is not configured")
    if "db" not in g:
        g.db = psycopg.connect(config.DATABASE_URL, row_factory=dict_row)
        with g.db.cursor() as cursor:
            cursor.execute("SET TIME ZONE 'Asia/Bangkok'")
    return g.db
