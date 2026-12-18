import sys
from pathlib import Path


def configure_eval_paths() -> None:
    directory = Path(__file__).resolve().parent
    sys.path.insert(0, str(directory.parent / "backend"))
    sys.path.insert(0, str(directory))
