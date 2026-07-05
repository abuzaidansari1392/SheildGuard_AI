class ShieldGuardError(Exception):
    """Base exception for SDK"""
    pass


class APIKeyError(ShieldGuardError):
    """Invalid API key"""
    pass


class RequestError(ShieldGuardError):
    """API request failed"""
    pass