#!/usr/bin/env python3
"""Serves trial copies of the site, each from the root of its own port (the
site's links are root-absolute, so a copy cannot live under a path). The
copies are the folders of proposals/ at the root of the repo (README, "Trying
a new look"):

    http://localhost:8100/   proposals/ itself: the chooser page (gallery.py)
    http://localhost:8101/   proposals/01-*, and so on: 81NN for folder NN-*
    http://localhost:8111/   proposals/_base: the current look with the new shared content

A miss is answered with the copy's own 404.html, as GitHub Pages does, and
nothing is cached, so a reload shows the last edit.

    python3 tools/proposals/serve.py [folder]      (Ctrl+C stops all of them)
"""
import functools, http.server, pathlib, re, sys, threading

here = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parents[2] / "proposals").resolve()
if not here.is_dir():
    sys.exit(f"{here}: no such folder (make proposals/ and git-ignore it first)")


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")   # always the file as it is now
        super().end_headers()

    def send_error(self, code, message=None, explain=None):
        page = pathlib.Path(self.directory) / "404.html"
        if code == 404 and page.is_file():               # as GitHub Pages does
            body = page.read_bytes()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)
            return
        super().send_error(code, message, explain)

    def log_message(self, *args):
        pass


def serve(port, folder):
    handler = functools.partial(Handler, directory=str(folder))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    print(f"http://localhost:{port}/  {folder.name}")


serve(8100, here)
if (here / "_base").is_dir():
    serve(8111, here / "_base")                          # the current design with the new shared content
for folder in sorted(here.iterdir()):
    m = re.match(r"(\d\d)-", folder.name)
    if folder.is_dir() and m:
        serve(8100 + int(m.group(1)), folder)
try:
    threading.Event().wait()
except KeyboardInterrupt:
    pass
