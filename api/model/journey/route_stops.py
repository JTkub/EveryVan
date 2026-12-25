def route_stops(points, destination, origin=None):
    stops = list(dict.fromkeys(point.strip() for point in (points or []) if point.strip()))
    return [point for point in stops if point not in (origin, destination)] + [destination]
