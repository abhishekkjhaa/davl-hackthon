"""Utility helper functions."""

from datetime import datetime
import json
from typing import Any


def serialize_response(obj: Any) -> Any:
    """Convert non-serializable objects to JSON-compatible format."""
    if hasattr(obj, '__dict__'):
        return obj.__dict__
    elif isinstance(obj, datetime):
        return obj.isoformat()
    else:
        return str(obj)


def format_error_response(message: str, status_code: int = 400) -> dict:
    """Format error response."""
    return {
        "success": False,
        "error": message,
        "status_code": status_code
    }


def format_success_response(data: dict) -> dict:
    """Format success response."""
    return {
        "success": True,
        "data": data
    }


def validate_required_fields(data: dict, required_fields: list) -> tuple:
    """Validate required fields in data."""
    missing = [field for field in required_fields if field not in data]
    if missing:
        return False, f"Missing required fields: {', '.join(missing)}"
    return True, None
