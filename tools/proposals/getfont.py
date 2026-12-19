#!/usr/bin/env python3
"""Fetches a Google Fonts family to host on the site: the Latin-subset woff2
files, a font-face.css with root-absolute /fonts/ URLs, and the licence text
from github.com/google/fonts. A one-off fetch while trying a look; the site
itself makes no third-party request. The files land in
proposals/_fonts/<slug>/, to be copied into a trial copy's fonts/ folder.

The Latin subset has no arrows (U+2190, U+2192). Check the licence the script
saved before using the face (playbook §17: commercial use, reserved names).

  tools/proposals/getfont.py <slug> "<css2 family spec>" <licence dir in google/fonts>
  tools/proposals/getfont.py shantell-sans "Shantell+Sans:wght@300..800" ofl/shantellsans
"""
import re, sys, pathlib, urllib.request

UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
slug, spec, licdir = sys.argv[1:4]
out = pathlib.Path(__file__).resolve().parents[2] / "proposals" / "_fonts" / slug
out.mkdir(parents=True, exist_ok=True)

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30).read()

css = get(f"https://fonts.googleapis.com/css2?family={spec}&display=swap").decode()
faces = re.findall(r"/\* latin \*/\s*(@font-face \{.*?\})", css, flags=re.S)
if not faces:
    sys.exit(f"{slug}: no latin faces")
local = []
for face in faces:
    style = re.search(r"font-style: (\w+)", face).group(1)
    weight = re.search(r"font-weight: ([\d ]+)", face).group(1).strip().replace(" ", "-")
    stretch = re.search(r"font-stretch: ([\d% ]+)", face)
    name = f"{slug}-{weight}{'-italic' if style == 'italic' else ''}.woff2"
    url = re.search(r"url\((https://[^)]+)\)", face).group(1)
    (out / name).write_bytes(get(url))
    face = face.replace(url, f"/fonts/{name}")
    face = re.sub(r"\s*unicode-range:[^;]+;", "", face)
    local.append(face)
    print(f"  {name}  {(out / name).stat().st_size // 1024} KB")
(out / "font-face.css").write_text("\n".join(local) + "\n")
for lic in ("OFL.txt", "LICENSE.txt"):
    try:
        (out / f"{slug}-LICENSE.txt").write_bytes(get(f"https://raw.githubusercontent.com/google/fonts/main/{licdir}/{lic}"))
        break
    except Exception:
        continue
else:
    print(f"  !! no licence file found for {slug} in {licdir}")
