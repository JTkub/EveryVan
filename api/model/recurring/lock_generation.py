def lock_generation(cursor):
    # Shared across API workers and the background scheduler; held until commit.
    cursor.execute("SELECT pg_advisory_xact_lock(73819024)")
