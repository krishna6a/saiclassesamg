"""Build a self-contained single-file distribution: python build.py"""
from pathlib import Path
import re

root = Path(__file__).resolve().parent
html = (root / "index.html").read_text(encoding="utf-8")

html = re.sub(
    r'<link rel="stylesheet" href="(css/[^"]+)"\s*>',
    lambda m: "<style>\n" + (root / m.group(1)).read_text(encoding="utf-8") + "\n</style>",
    html,
)
html = re.sub(
    r'<script src="(js/[^"]+)"\s*></script>',
    lambda m: "<script>\n" + (root / m.group(1)).read_text(encoding="utf-8") + "\n</script>",
    html,
)
(root / "sai-classes-amgaon.html").write_text(html, encoding="utf-8")
print("Built sai-classes-amgaon.html")


