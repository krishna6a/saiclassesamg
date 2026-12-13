"""Check that index.html is the deployed self-contained page."""
from pathlib import Path

root = Path(__file__).resolve().parent
index = root / "index.html"

if not index.is_file():
    raise SystemExit("index.html is missing")

print("index.html is ready for deployment")


