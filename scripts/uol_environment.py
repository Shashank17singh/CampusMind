import os
import sys
from importlib import import_module
from pathlib import Path


def configure_backend(task: str) -> str:
    BASE_DIR = Path(__file__).resolve().parent.parent
    BACKEND_DIR = BASE_DIR / "backend"
    if str(BACKEND_DIR) not in sys.path:
        sys.path.insert(0, str(BACKEND_DIR))

    # Ensure database and environment variables
    if not os.environ.get("DATABASE_URL"):
        env_file = BACKEND_DIR / ".env"
        if env_file.exists():
            from dotenv import load_dotenv

            load_dotenv(env_file)

    if not os.environ.get("DATABASE_URL"):
        raise RuntimeError(f"DATABASE_URL environment variable is required to run {task}.")

    os.environ.setdefault("EMBEDDING_DEVICE", "cpu")
    os.environ.setdefault("LLM_PROVIDER", "groq")
    os.environ.setdefault("ENVIRONMENT", "production")
    os.environ.setdefault("COOKIE_SECURE", "true")
    os.environ.setdefault("CELERY_EAGER", "True")

    return os.environ.get("BACKEND_URL", "https://shashank17singh-campusmind.hf.space")

def load_ingestion():
    try:
        name = f"{__package__}.uol_ingestion" if __package__ else "uol_ingestion"
        return import_module(name)
    except ImportError as error:
        raise SystemExit(f"Failed to load backend modules: {error}") from None
