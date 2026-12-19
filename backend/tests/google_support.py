"""Google OAuth fixtures for the sign-in and roster suites."""

from typing import Any
from urllib.parse import parse_qs

import httpx
import jwt
import pytest

from app.config import get_settings


class FakeGoogle:
    """Stands in for Google's token endpoint and records what it was sent."""

    def __init__(self) -> None:
        self.claims: dict[str, Any] = {}
        self.requests: list[dict[str, list[str]]] = []
        self.status = 200

    def handler(self, request: httpx.Request) -> httpx.Response:
        form = parse_qs(request.content.decode())
        self.requests.append(form)
        if self.status != 200:
            return httpx.Response(self.status, json={"error": "invalid_grant"})
        id_token = jwt.encode(self.claims, "google-signs-this", algorithm="HS256")
        return httpx.Response(200, json={"id_token": id_token, "access_token": "unused"})


def configure_google(monkeypatch: pytest.MonkeyPatch, client_id: str, redirect_uri: str) -> None:
    settings = get_settings()
    monkeypatch.setattr(settings, "google_client_id", client_id)
    monkeypatch.setattr(settings, "google_client_secret", "secret")
    monkeypatch.setattr(settings, "google_redirect_uri", redirect_uri)
