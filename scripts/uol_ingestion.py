"""Backend entry points used by both university ingestion scripts."""

from app.db import session_scope as session_scope
from app.ingestion.pipeline import run_ingestion as run_ingestion
from app.ingestion.service import create_document as create_document
from app.ingestion.tasks import build_deps as build_deps
from app.models import Document as Document
