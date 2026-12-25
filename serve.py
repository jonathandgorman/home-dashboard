"""Fetches official weather warnings (AEMET via MeteoAlarm), which web pages can't read directly.
  python3 serve.py                      serve the dashboard on this computer only, for testing
  python3 serve.py --write FILE ZONE    save the warnings to a file (used by the GitHub workflow)"""
import json, re, sys, time, urllib.request
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, parse_qs

FEED = "https://feeds.meteoalarm.org/api/v1/warnings/feeds-spain"
PORT = 8420
cache = {"at": 0, "data": None}

def feed():
    if not cache["data"] or time.time() - cache["at"] > 600:
        req = urllib.request.Request(FEED, headers={"User-Agent": "home-dashboard"})
        with urllib.request.urlopen(req, timeout=30) as r:
            cache.update(data=json.load(r), at=time.time())
    return cache["data"]

def warnings_for(data, zone, now):
    alerts = [w["alert"] for w in data.get("warnings", [])]
    # An update or cancellation names the alerts it replaces
    replaced = {part.split(",")[1] for a in alerts for part in (a.get("references") or "").split() if part.count(",") >= 2}
    out = {}
    for a in sorted(alerts, key=lambda a: datetime.fromisoformat(a["sent"])):
        if a["identifier"] in replaced or a.get("msgType") == "Cancel" or a.get("status") != "Actual":
            continue
        info = next((i for i in a["info"] if i.get("language", "").startswith("en")), a["info"][0])
        zones = {g["value"] for ar in info.get("area", []) for g in ar.get("geocode", [])}
        if zone not in zones or datetime.fromisoformat(info["expires"]) <= now:
            continue
        p = {x["valueName"]: x["value"] for x in info.get("parameter", [])}
        level = p.get("awareness_level", "").split(";")[1].strip() if ";" in p.get("awareness_level", "") else ""
        if level not in ("yellow", "orange", "red"):
            continue
        kind = p.get("awareness_type", "; Weather").split(";")[-1].strip()
        out[(kind, info["onset"])] = {"level": level, "kind": kind, "from": info["onset"],
                                      "to": info["expires"], "text": info.get("description", "")}
    return {"at": now.isoformat(), "warnings": list(out.values())}

class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        url = urlparse(self.path)
        if url.path != "/warnings.json":
            return super().do_GET()
        zone = parse_qs(url.query).get("zone", [""])[0]
        try:
            if not re.fullmatch(r"ES\d{3}", zone): raise ValueError("bad zone")
            code, body = 200, warnings_for(feed(), zone, datetime.now(timezone.utc))
        except Exception as e:
            code, body = 502, {"error": str(e)}
        raw = json.dumps(body).encode()
        self.send_response(code); self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw))); self.end_headers(); self.wfile.write(raw)
    def end_headers(self):
        self.send_header("Cache-Control", "no-store"); super().end_headers()
    def log_message(self, *a): pass

if __name__ == "__main__":
    if sys.argv[1:2] == ["--write"]:
        Path(sys.argv[2]).write_text(json.dumps(warnings_for(feed(), sys.argv[3], datetime.now(timezone.utc))))
        sys.exit()
    root = str(Path(__file__).resolve().parent)
    print(f"Dashboard: http://localhost:{PORT}  (leave this window open, Ctrl+C to stop)")
    ThreadingHTTPServer(("127.0.0.1", PORT), lambda *a: Handler(*a, directory=root)).serve_forever()
