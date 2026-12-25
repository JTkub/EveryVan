from api.model.rate_limit import store


def clear_attempts(key):
    with store.lock:
        store.attempts.pop(key, None)
