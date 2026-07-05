# File: shieldguard_api/middleware/rate_limiter.py

import time
from fastapi import HTTPException


class RateLimiter:

    def __init__(self, max_requests=60, window_seconds=60):
        self.max_requests = max_requests
        self.window = window_seconds
        self.storage = {}

    def check(self, api_key: str):

        now = time.time()

        if api_key not in self.storage:
            self.storage[api_key] = []

        timestamps = self.storage[api_key]

        # Remove old timestamps
        self.storage[api_key] = [
            t for t in timestamps if now - t < self.window
        ]

        if len(self.storage[api_key]) >= self.max_requests:
            raise HTTPException(
                status_code=429,
                detail="Rate limit exceeded"
            )

        self.storage[api_key].append(now)


rate_limiter = RateLimiter()