"""Validate and package the static game without modifying the source files."""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("tag", nargs="?", help="Release tag, e.g. v1.2.10")
args = parser.parse_args()
files = {name: (ROOT / name).read_bytes() for name in (
    "index.html", "sw.js", "manifest.webmanifest", "icon.svg",
    "icon-192.png", "icon-512.png",
)}
for path in sorted((ROOT / "assets").rglob("*")):
    relative = path.relative_to(ROOT)
    if path.is_file() and not any(part.startswith(".") for part in relative.parts):
        files[relative.as_posix()] = path.read_bytes()
manifest = json.loads(files["manifest.webmanifest"])
for icon in manifest["icons"]:
    if icon["src"] not in files:
        raise SystemExit(f"Missing icon: {icon['src']}")

html = files["index.html"].decode()
badge = re.findall(r'<div class="badge">V(\d+\.\d+\.\d+)</div>', html)
if len(badge) != 1:
    raise SystemExit("Expected one version badge")
tag = args.tag or "v" + badge[0]
if not re.fullmatch(r"v[0-9]+\.[0-9]+\.[0-9]+", tag):
    parser.error("Expected a release tag like v1.2.10")
html = html.replace(f'class="badge">V{badge[0]}', f'class="badge">V{tag[1:]}')
files["index.html"] = html.encode()
digest = hashlib.sha256(b"".join(files.values())).hexdigest()[:12]
worker, count = re.subn(r"const CACHE='[^']+'", f"const CACHE='firewall-{tag}-{digest}'",
                        files["sw.js"].decode())
if count != 1:
    raise SystemExit("Expected one service worker cache key")
files["sw.js"] = worker.encode()

scripts = re.findall(r"<script\b[^>]*>(.*?)</script>", html, re.S | re.I)
if not scripts:
    raise SystemExit("No game scripts found")
for script in [*scripts, worker]:
    subprocess.run(["node", "--check", "-"], input=script, text=True, check=True)

archive = ROOT / f"firewall-{tag}-itchio.zip"
with ZipFile(archive, "w", ZIP_DEFLATED) as package:
    for name, data in files.items():
        package.writestr(name, data)
print(archive.name)
