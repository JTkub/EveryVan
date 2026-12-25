from api.model.database.db import db


def public_user(u):
    thai_id = ""
    passenger = None
    if u["role"] == "passenger":
        with db().cursor() as c:
            c.execute("SELECT id_card,passport_no FROM passenger WHERE user_id=%s", (u["user_id"],))
            passenger = c.fetchone()
            thai_id = (passenger or {}).get("id_card") or ""
    return {
        "id": u["user_id"],
        "username": u.get("username") or u["email"],
        "role": u["role"],
        "profile": {
            "name": u["first_name"] + " " + u["last_name"],
            "dob": str(u["birthdate"] or ""),
            "phone": u["phone"] or "",
            "email": u["email"],
            "thaiId": thai_id,
            "passportNo": (passenger or {}).get("passport_no") or "",
        },
    }
