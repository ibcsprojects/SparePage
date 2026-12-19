# Serves site/ on http://localhost:8123 for local previews (npm run site:serve).
# Sends Cache-Control: no-store so the browser always shows the current files, including
# pages that were deleted, instead of a copy it cached earlier.
import functools
import http.server
from pathlib import Path


class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


site = Path(__file__).resolve().parent.parent / 'site'
print('Serving http://localhost:8123/')
http.server.ThreadingHTTPServer(('127.0.0.1', 8123), functools.partial(NoCache, directory=str(site))).serve_forever()
