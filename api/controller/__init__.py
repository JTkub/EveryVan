"""Controller: รับคำขอ ตรวจข้อมูล และตอบกลับ แยกโฟลเดอร์ตามเรื่อง"""
from api.controller.admin import admin_bp
from api.controller.auth import auth_bp
from api.controller.bookings import bookings_bp
from api.controller.drivers import drivers_bp
from api.controller.followers import followers_bp
from api.controller.health import health_bp
from api.controller.notifications import notifications_bp
from api.controller.recurring import recurring_bp
from api.controller.reports import reports_bp
from api.controller.routes import routes_bp
from api.controller.tickets import tickets_bp
from api.controller.trips import trips_bp

BLUEPRINTS = (
    health_bp,
    followers_bp,
    auth_bp,
    admin_bp,
    notifications_bp,
    routes_bp,
    drivers_bp,
    trips_bp,
    recurring_bp,
    bookings_bp,
    tickets_bp,
    reports_bp,
)
