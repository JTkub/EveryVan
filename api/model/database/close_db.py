from flask import g


def close_db(exc=None):
    con = g.pop("db", None)
    if con:
        con.close()
