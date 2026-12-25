def route_endpoints(data):
    # Older clients omitted origin because all routes started in Bangkok.
    origin = data.get("origin", "กรุงเทพฯ")
    destination = data.get("destination", "")
    if not all(isinstance(value, str) and value.strip() and len(value.strip()) <= 150
               for value in (origin, destination)):
        raise ValueError("กรุณาระบุต้นทางและปลายทางไม่เกิน 150 ตัวอักษร")
    origin, destination = origin.strip(), destination.strip()
    if origin == destination:
        raise ValueError("ต้นทางและปลายทางต้องเป็นคนละจุด")
    return origin, destination
