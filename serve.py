#!/usr/bin/env python3
"""Serve the Learning Hub at http://localhost:8765.

No installs needed:  python3 serve.py [port]
"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

DOCS = Path(__file__).resolve().parent / "docs"


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


class Server(ThreadingHTTPServer):
    request_queue_size = 128  # the default of 5 drops files when a browser asks for many at once


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    server = Server(("127.0.0.1", port), partial(Handler, directory=str(DOCS)))
    print(f"Learning Hub: http://localhost:{port}", flush=True)
    server.serve_forever()
