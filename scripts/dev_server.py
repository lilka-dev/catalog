#!/usr/bin/env python3
"""Serves site/ for local work on the website, with catalog data from the live mirror.

    python3 scripts/dev_server.py            # http://localhost:8000
    python3 scripts/dev_server.py --port 8001

Files in site/ are served as they are. Catalog data that isn't in site/
(apps/, wallpapers/, mods/, authors*.json, feed.xml) is fetched from
https://catalog.lilka.dev, so no local API or mirror run is needed to see
real items. The analytics script is left out of index.html, so local visits
don't count. Standard library only.
"""

import argparse
import http.server
import os
import urllib.error
import urllib.request

UPSTREAM = "https://catalog.lilka.dev"
DATA_PREFIXES = ("apps/", "wallpapers/", "mods/", "authors.json", "authors_info.json", "feed.xml")
SITE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site")


class Handler(http.server.SimpleHTTPRequestHandler):
    cache = {}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SITE, **kwargs)

    def do_GET(self):
        path = self.path.split("?")[0].split("#")[0].lstrip("/")
        local = os.path.join(SITE, path)
        if path in ("", "index.html"):
            return self.send_index()
        if path.startswith(DATA_PREFIXES) and not os.path.exists(local):
            return self.proxy(path)
        return super().do_GET()

    def send_index(self):
        with open(os.path.join(SITE, "index.html"), "rb") as f:
            html = f.read()
        # Local visits must not reach the real analytics
        html = b"\n".join(line for line in html.split(b"\n") if b"cloud.umami.is/script.js" not in line)
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(html)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(html)

    def proxy(self, path):
        if path not in self.cache:
            try:
                req = urllib.request.Request(f"{UPSTREAM}/{path}", headers={"User-Agent": "lilka-catalog-dev"})
                with urllib.request.urlopen(req, timeout=20) as r:
                    self.cache[path] = (r.status, r.headers.get("Content-Type", "application/octet-stream"), r.read())
            except urllib.error.HTTPError as e:
                self.cache[path] = (e.code, "text/plain", b"not found")
            except OSError as e:
                self.send_error(502, str(e))
                return
        status, ctype, body = self.cache[path]
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8000)
    args = ap.parse_args()
    server = http.server.ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    print(f"Catalog at http://localhost:{args.port} (data from {UPSTREAM})", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
