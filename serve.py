#!/usr/bin/env python3
"""Serve the Learning Hub at http://localhost:8765 and save sign-ups to signups.csv.

No installs needed:  python3 serve.py [port]
"""
import csv
import json
import re
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent
SIGNUPS = HERE / "signups.csv"  # outside docs/, so visitors can't open it
FIELDS = ["time", "email", "name", "resource"]
EMAIL = re.compile(r"[^\s@]+@[^\s@]+\.[^\s@]{2,}")
LOCK = threading.Lock()


def cell(value):
    """One tidy line, and never something a spreadsheet would run as a formula."""
    value = " ".join(str(value or "").split())[:200]
    return "'" + value if value[:1] in "=+-@" and value else value


class Handler(SimpleHTTPRequestHandler):
    def reply(self, status, body):
        data = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path != "/api/signup":
            return self.reply(404, {"error": "not found"})
        try:
            size = int(self.headers.get("Content-Length", 0))
            if not 0 < size <= 4096:
                raise ValueError
            data = json.loads(self.rfile.read(size))
            if not EMAIL.fullmatch(data["email"].strip()):
                raise ValueError
        except (ValueError, KeyError, TypeError, AttributeError):
            return self.reply(400, {"success": False, "message": "invalid sign-up"})
        with LOCK:
            new = not SIGNUPS.exists()
            with SIGNUPS.open("a", newline="", encoding="utf-8") as f:
                out = csv.writer(f)
                if new:
                    out.writerow(FIELDS)
                out.writerow([cell(data.get(k)) for k in FIELDS])
        self.reply(200, {"success": True})

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


class Server(ThreadingHTTPServer):
    request_queue_size = 128  # the default of 5 drops files when a browser asks for many at once


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    server = Server(("127.0.0.1", port), partial(Handler, directory=str(HERE / "docs")))
    print(f"Learning Hub: http://localhost:{port}", flush=True)
    server.serve_forever()
