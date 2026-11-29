import http.server, os, sys, functools
WAHL = sys.argv[2]
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        d = open(WAHL).read().strip()
        self.directory = d
        return http.server.SimpleHTTPRequestHandler.translate_path(self, path)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache'); super().end_headers()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1])), H).serve_forever()
