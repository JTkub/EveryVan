"""ผู้ติดตามการเดินทาง: หนึ่งไฟล์ต่อหนึ่ง endpoint"""
from api.controller.followers.blueprint import followers_bp
from api.controller.followers import (  # noqa: F401 - import เพื่อผูก route เข้ากับ blueprint
    followers,
    add_follower,
    respond_follower,
    remove_follower,
)
