from datetime import date, time
from decimal import Decimal, InvalidOperation

from api.model.journey.route_endpoints import route_endpoints
from api.model.recurring.constants import CAPACITIES


def normalize_template(data):
    origin, destination = route_endpoints(data)
    plate = str(data.get("license_plate", "")).strip()
    vehicle_type = str(data.get("vehicle_type", ""))
    points = data.get("drop_off_points")
    if not destination or len(destination) > 150 or not plate or len(plate) > 20:
        raise ValueError("กรุณาระบุปลายทางและทะเบียนรถให้ถูกต้อง")
    if vehicle_type not in CAPACITIES:
        raise ValueError("ประเภทรถไม่ถูกต้อง")
    if not isinstance(points, list) or not all(isinstance(p, str) for p in points):
        raise ValueError("กรุณาระบุรายการจุดลงรถ")
    points = list(dict.fromkeys(p.strip() for p in points if p.strip()))
    if not 1 <= len(points) <= 30 or any(len(p) > 150 for p in points):
        raise ValueError("กรุณาระบุจุดลงรถ 1-30 จุด แต่ละจุดไม่เกิน 150 ตัวอักษร")
    try:
        departure = time.fromisoformat(data["departure_time"])
        start = date.fromisoformat(data["start_date"])
        duration = int(data.get("duration_minutes", 120))
        driver = int(data["driver_id"])
        fare = Decimal(str(data["price"]))
        seats = int(data.get("total_seats", CAPACITIES[vehicle_type]))
    except (KeyError, TypeError, ValueError, InvalidOperation):
        raise ValueError("เวลา วันที่ คนขับ หรือค่าโดยสารไม่ถูกต้อง") from None
    if departure.tzinfo or departure.second or departure.microsecond:
        raise ValueError("กรุณาระบุเวลาในรูปแบบ HH:MM ตามเวลาประเทศไทย")
    if not 1 <= duration <= 1440 or driver <= 0 or seats != CAPACITIES[vehicle_type]:
        raise ValueError("ระยะเวลาเดินทาง คนขับ หรือจำนวนที่นั่งไม่ถูกต้อง")
    if not fare.is_finite() or fare < 0 or fare > Decimal("99999999.99") or fare.as_tuple().exponent < -2:
        raise ValueError("ค่าโดยสารต้องเป็นจำนวนเงินไม่ติดลบและมีทศนิยมไม่เกิน 2 ตำแหน่ง")
    enabled = data.get("enabled", True)
    if not isinstance(enabled, bool):
        raise ValueError("สถานะสายประจำไม่ถูกต้อง")
    return dict(origin=origin, destination=destination, license_plate=plate, vehicle_type=vehicle_type,
                drop_off_points=points, departure_time=departure, start_date=start,
                duration_minutes=duration, driver_id=driver, fare=fare,
                total_seats=seats, enabled=enabled)
