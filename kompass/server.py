"""Kleiner lokaler Webserver: liefert die Oberfläche und die Scan-Ergebnisse.

Lauscht nur auf 127.0.0.1 – von außen ist nichts erreichbar.
"""
from __future__ import annotations

import json
import mimetypes
import socket
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

from . import __version__, empfehlung, scanner

WEB = Path(__file__).parent / "web"
DEMO = Path(__file__).parent / "daten" / "demo_pc.json"


class Zustand:
    demo = False
    cache: dict | None = None
    server: ThreadingHTTPServer | None = None


def hardware(demo: bool) -> dict:
    if demo:
        daten = json.loads(DEMO.read_text(encoding="utf-8"))
        daten["demo"] = True
        return daten
    return scanner.scan()


def ergebnis(neu: bool = False) -> dict:
    if neu or Zustand.cache is None:
        hw = hardware(Zustand.demo)
        Zustand.cache = {"hardware": hw, **empfehlung.bewerte(hw)}
    return Zustand.cache


class Handler(BaseHTTPRequestHandler):
    server_version = "KI-Kompass"

    def log_message(self, *args):  # Konsole ruhig halten
        pass

    def _json(self, daten, status=200):
        roh = json.dumps(daten, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(roh)))
        self.end_headers()
        self.wfile.write(roh)

    def do_GET(self):
        pfad = urlparse(self.path).path
        if pfad == "/api/daten":
            return self._json({"version": __version__, "modelle": empfehlung.lade_modelle(),
                               "anleitungen": empfehlung.lade_anleitungen()})
        if pfad == "/api/scan":
            try:
                return self._json(ergebnis(neu=True))
            except Exception as fehler:  # Scan darf die Oberfläche nie lahmlegen
                return self._json({"fehler": str(fehler)}, 500)
        if pfad == "/":
            pfad = "/index.html"
        datei = (WEB / pfad.lstrip("/")).resolve()
        if WEB.resolve() not in datei.parents or not datei.is_file():
            self.send_error(404)
            return
        roh = datei.read_bytes()
        typ = mimetypes.guess_type(datei.name)[0] or "application/octet-stream"
        if typ.startswith("text/") or typ.endswith("javascript"):
            typ += "; charset=utf-8"
        self.send_response(200)
        self.send_header("Content-Type", typ)
        self.send_header("Content-Length", str(len(roh)))
        self.end_headers()
        self.wfile.write(roh)

    def do_POST(self):
        if urlparse(self.path).path == "/api/beenden":
            self._json({"ok": True})
            threading.Thread(target=Zustand.server.shutdown, daemon=True).start()
            return
        self.send_error(404)


def freier_port(wunsch: int) -> int:
    for port in [wunsch, *range(wunsch + 1, wunsch + 20), 0]:
        with socket.socket() as s:
            try:
                s.bind(("127.0.0.1", port))
                return s.getsockname()[1]
            except OSError:
                continue
    raise OSError("Kein freier Port gefunden")


def starten(port: int = 8765, browser: bool = True, demo: bool = False) -> None:
    Zustand.demo = demo
    port = freier_port(port)
    Zustand.server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    url = f"http://127.0.0.1:{port}/"
    print(f"\n  KI-Kompass {__version__} läuft:  {url}")
    print("  Das Fenster bitte offen lassen. Beenden: Knopf „Beenden“ in der App oder Strg+C.\n")
    if browser:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        Zustand.server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        Zustand.server.server_close()
        print("  KI-Kompass beendet.")
