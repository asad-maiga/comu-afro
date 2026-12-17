"""Local preview of the built site that mimics GitHub Pages: unknown paths get 404.html.
Usage: python scripts/serve_pages.py [port] [dir] [host]
Default host is 127.0.0.1 (pass LAN IPv4 such as 192.168.208.178 for local Wi-Fi testing)."""
import functools
import http.server
import os
import sys

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8081
root = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else '_site')
host = sys.argv[3] if len(sys.argv) > 3 else '127.0.0.1'


class Handler(http.server.SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        page = os.path.join(root, '404.html')
        if code == 404 and os.path.exists(page):
            with open(page, 'rb') as fp:
                body = fp.read()
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().send_error(code, message, explain)


http.server.ThreadingHTTPServer((host, port), functools.partial(Handler, directory=root)).serve_forever()
