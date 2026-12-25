from api.model.journey.constants import ORIGIN_BOARDING_POINTS


def origin_boarding_points(origin):
    # Retain the existing terminal choices only for the legacy Bangkok origin.
    return (origin, *ORIGIN_BOARDING_POINTS) if origin == "กรุงเทพฯ" else (origin,)
