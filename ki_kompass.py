#!/usr/bin/env python3
"""KI-Kompass – startet die Oberfläche im Browser.

  python ki_kompass.py            Oberfläche im Browser öffnen
  python ki_kompass.py --text     Ergebnis nur im Terminal anzeigen (ohne Browser)
  python ki_kompass.py --demo     Mit einem Beispiel-PC statt echter Hardware
"""
import argparse
import sys

if sys.version_info < (3, 8):
    sys.exit("KI-Kompass braucht Python 3.8 oder neuer.")

from kompass import __version__, empfehlung, server  # noqa: E402


def text_ausgabe(demo: bool, sprache: str) -> None:
    hw = server.hardware(demo)
    r = empfehlung.bewerte(hw)
    db = empfehlung.lade_modelle()
    familien = {f["id"]: f for f in db["familien"]}
    de = sprache == "de"
    print(f"\nKI-Kompass {__version__}\n" + "=" * 40)
    print(f"{'System' if de else 'System'}:      {hw['os']['name']}")
    print(f"{'Prozessor' if de else 'Processor'}:   {hw['cpu']['name']}")
    print(f"{'Arbeitsspeicher' if de else 'Memory'}: {hw['ram_gb']} GB")
    for g in hw["gpus"]:
        vram = f"{g['vram_gb']} GB" if g.get("vram_gb") else "?"
        art = " (im Prozessor)" if g.get("integrated") and de else (" (integrated)" if g.get("integrated") else "")
        print(f"{'Grafik' if de else 'Graphics'}:      {g['name']} – {vram}{art}")
    e = r["empfehlung"]
    print("\n" + ("Unsere Empfehlung" if de else "Our recommendation") + f":  {e['tipp'] or '–'}")
    namen = {"alltag": ("Alltag", "Everyday"), "code": ("Programmieren", "Coding"),
             "bilder": ("Bilder", "Images"), "denken": ("Denken & Mathe", "Reasoning"),
             "deutsch": ("Deutsche Texte", "German text")}
    for kat, tags in e["kategorien"].items():
        print(f"  {namen[kat][0 if de else 1]:16} {', '.join(tags) or '–'}")
    print("\n" + ("Alle Modelle (geschätzte Wörter pro Sekunde)" if de else "All models (estimated words per second)"))
    for v in sorted(r["varianten"], key=lambda x: (-x["stufe"], -x["quality"])):
        status = "passt nicht" if v["ort"] == "passt_nicht" else f"{v['tps']:>5} /s  ({v['ort']})"
        if not de and v["ort"] == "passt_nicht":
            status = "does not fit"
        print(f"  {v['tag']:24} {familien[v['familie']]['name']:18} {status}")
    print("\n" + ("Installieren z. B. mit:  ollama run " if de else "Install e.g. with:  ollama run ") + (e["tipp"] or ""))


def main() -> None:
    p = argparse.ArgumentParser(description="KI-Kompass – passendes lokales KI-Modell finden")
    p.add_argument("--text", action="store_true", help="nur Text im Terminal, kein Browser")
    p.add_argument("--demo", action="store_true", help="Beispiel-PC statt echter Hardware")
    p.add_argument("--port", type=int, default=8765, help="Port der Oberfläche (Standard 8765)")
    p.add_argument("--no-browser", action="store_true", help="Browser nicht automatisch öffnen")
    p.add_argument("--lang", choices=["de", "en"], default="de", help="Sprache für --text")
    a = p.parse_args()
    for strom in (sys.stdout, sys.stderr):  # Umlaute auch in alten Konsolen nicht abstürzen lassen
        if hasattr(strom, "reconfigure"):
            if strom.isatty():
                strom.reconfigure(errors="replace")
            else:  # umgeleitet in Datei/Pipe: immer UTF-8
                strom.reconfigure(encoding="utf-8", errors="replace")
    if a.text:
        text_ausgabe(a.demo, a.lang)
    else:
        server.starten(a.port, browser=not a.no_browser, demo=a.demo)


if __name__ == "__main__":
    main()
