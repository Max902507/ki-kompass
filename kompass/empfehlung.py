"""Bewertet jedes Modell gegen die gescannte Hardware und wählt Empfehlungen aus.

Die Geschwindigkeit ist eine Schätzung: Ein Sprachmodell muss pro erzeugtem Wort
(Token) seine aktiven Gewichte einmal aus dem Speicher lesen. Daher gilt grob
  Wörter pro Sekunde ≈ Speicherbandbreite / aktive Modellgröße.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

DATEN = Path(__file__).parent / "daten"
KATEGORIEN = ("alltag", "code", "bilder", "denken", "deutsch")

# Speicherbandbreite in GB/s (Herstellerangaben). Schlüssel = Suchtext im Namen.
GPU_BANDBREITE = [
    ("5090", 1792), ("5080", 960), ("5070 ti", 896), ("5070", 672), ("5060 ti", 448), ("5060", 448),
    ("4090", 1008), ("4080", 717), ("4070 ti", 504), ("4070", 504), ("4060 ti", 288), ("4060", 272),
    ("3090", 936), ("3080 ti", 912), ("3080", 760), ("3070 ti", 608), ("3070", 448),
    ("3060 ti", 448), ("3060", 360), ("3050", 224),
    ("2080 ti", 616), ("2080", 448), ("2070", 448), ("2060", 336), ("1660", 288), ("1650", 128),
    ("1080 ti", 484), ("1080", 320), ("1070", 256), ("1060", 192),
    ("9070 xt", 640), ("9070", 640), ("9060 xt", 320),
    ("7900 xtx", 960), ("7900 xt", 800), ("7900 gre", 576), ("7800 xt", 624), ("7700 xt", 432), ("7600", 288),
    ("6950 xt", 576), ("6900 xt", 512), ("6800 xt", 512), ("6800", 512), ("6750 xt", 432), ("6700 xt", 384),
    ("6650 xt", 280), ("6600", 224),
    ("b580", 456), ("b570", 380), ("a770", 560), ("a750", 512), ("a580", 512), ("a380", 186),
]
APPLE_BANDBREITE = [
    ("m4 max", 546), ("m4 pro", 273), ("m4", 120),
    ("m3 ultra", 819), ("m3 max", 400), ("m3 pro", 150), ("m3", 100),
    ("m2 ultra", 800), ("m2 max", 400), ("m2 pro", 200), ("m2", 100),
    ("m1 ultra", 800), ("m1 max", 400), ("m1 pro", 200), ("m1", 68),
    ("m5", 153),
]
CPU_BANDBREITE = 30.0      # praktisch erreichbar mit Dual-Channel DDR4/DDR5
GPU_EFFIZIENZ = 0.6        # Anteil der Nennbandbreite, der real ankommt
TEILWEISE_FAKTOR = 0.6     # Aufteilen auf Grafikkarte + Prozessor kostet zusätzlich Zeit

STUFEN = [(25, 5), (12, 4), (6, 3), (3, 2), (0, 1)]  # Wörter/s -> Bewertung


def lade_modelle() -> dict:
    return json.loads((DATEN / "modelle.json").read_text(encoding="utf-8"))


def lade_anleitungen() -> dict:
    return json.loads((DATEN / "anleitungen.json").read_text(encoding="utf-8"))


def _nachschlagen(name: str, tabelle: list[tuple[str, int]]) -> int | None:
    n = name.lower()
    for schluessel, wert in tabelle:  # spezifische Einträge stehen jeweils vorne
        if re.search(r"(?<![\w])" + re.escape(schluessel) + r"(?![\w])", n):
            return wert
    return None


def budget(hw: dict) -> dict:
    """Wie viel Speicher steht für ein Modell zur Verfügung und wie schnell ist er?"""
    ram = float(hw.get("ram_gb") or 0)
    os_reserve = 4.0 if hw.get("os", {}).get("family") == "windows" else 3.0
    ram_frei = max(0.0, min(ram * 0.85, ram - os_reserve))
    cpu_bw = CPU_BANDBREITE * (0.5 if hw.get("cpu", {}).get("avx2") is False else 1.0)

    karten = [g for g in hw.get("gpus", []) if not g.get("integrated") and (g.get("vram_gb") or 0) >= 2]
    apple = next((g for g in karten if g.get("unified")), None)
    if apple:
        bw = _nachschlagen(apple["name"], APPLE_BANDBREITE) or 100
        return {"art": "apple", "gpu_name": apple["name"], "vram": float(apple["vram_gb"]),
                "ram": 0.0, "gpu_bw": bw * 0.65, "cpu_bw": cpu_bw, "gesamt": float(apple["vram_gb"])}

    if not karten:
        return {"art": "cpu", "gpu_name": None, "vram": 0.0, "ram": ram_frei,
                "gpu_bw": 0.0, "cpu_bw": cpu_bw, "gesamt": ram_frei}

    # Mehrere Karten gleicher Marke teilen sich das Modell (Ollama/LM Studio können das).
    beste = max(karten, key=lambda g: g["vram_gb"])
    gleiche = [g for g in karten if g["vendor"] == beste["vendor"]]
    vram = sum(max(0.0, g["vram_gb"] - 0.8) for g in gleiche)
    bws = [_nachschlagen(g["name"], GPU_BANDBREITE) or _schaetze_bw(g["vram_gb"]) for g in gleiche]
    name = beste["name"] if len(gleiche) == 1 else f'{len(gleiche)}× {beste["name"]}'
    return {"art": "gpu", "gpu_name": name, "vendor": beste["vendor"], "vram": vram, "ram": ram_frei,
            "gpu_bw": min(bws) * GPU_EFFIZIENZ, "cpu_bw": cpu_bw, "gesamt": vram + ram_frei}


def _schaetze_bw(vram: float) -> int:
    if vram >= 20:
        return 900
    if vram >= 12:
        return 500
    if vram >= 8:
        return 300
    return 200


def speicherbedarf(size_gb: float) -> float:
    """Modelldatei + Arbeitsspeicher für das Gespräch (Kontext) + Puffer."""
    return round(size_gb * 1.08 + 0.7, 1)


def bewerte_variante(v: dict, b: dict, disk_frei: float | None) -> dict:
    bedarf = speicherbedarf(v["size_gb"])
    aktiv = v["size_gb"] * (v.get("active_b", v["params_b"]) / v["params_b"])
    ergebnis = {"bedarf_gb": bedarf, "platz_ok": disk_frei is None or disk_frei >= v["size_gb"] + 2}

    if bedarf > b["gesamt"]:
        ergebnis.update(ort="passt_nicht", tps=0.0, stufe=0)
        return ergebnis

    if b["art"] == "apple" or (b["art"] == "gpu" and bedarf <= b["vram"]):
        ort, tps = "gpu", b["gpu_bw"] / aktiv
    elif b["art"] == "gpu":
        anteil = b["vram"] / bedarf
        zeit = anteil * aktiv / b["gpu_bw"] + (1 - anteil) * aktiv / b["cpu_bw"]
        ort, tps = "teilweise", TEILWEISE_FAKTOR / zeit
    else:
        ort, tps = "cpu", b["cpu_bw"] / aktiv

    tps = min(tps, 150.0)
    stufe = next(s for grenze, s in STUFEN if tps >= grenze)
    ergebnis.update(ort=ort, tps=round(tps, 1), stufe=stufe)
    return ergebnis


def _gewicht(familie: dict, variante: dict, kat: str) -> float:
    if kat == "bilder" and variante.get("no_vision"):
        return 0.0
    return float(familie["use"].get(kat, 0))


def bewerte(hw: dict, db: dict | None = None) -> dict:
    db = db or lade_modelle()
    b = budget(hw)
    liste = []
    for fam in db["familien"]:
        for v in fam["variants"]:
            e = bewerte_variante(v, b, hw.get("disk_free_gb"))
            e.update(tag=v["tag"], familie=fam["id"], quality=v["quality"], size_gb=v["size_gb"])
            e["punkte"] = {k: round(v["quality"] * _gewicht(fam, v, k), 2) for k in KATEGORIEN}
            liste.append(e)
    return {"budget": b, "varianten": liste, "empfehlung": empfehle(liste)}


def _beste(kandidaten: list[dict], schluessel, anzahl: int, verschiedene_familien: bool = True) -> list[dict]:
    sortiert = sorted(kandidaten, key=schluessel, reverse=True)
    gewaehlt, familien = [], set()
    for e in sortiert:
        if verschiedene_familien and e["familie"] in familien:
            continue
        gewaehlt.append(e)
        familien.add(e["familie"])
        if len(gewaehlt) == anzahl:
            break
    return gewaehlt


def empfehle(liste: list[dict]) -> dict:
    laufen = [e for e in liste if e["ort"] != "passt_nicht" and e["platz_ok"]]

    # Hauptempfehlung: bestes Allround-Modell, das flüssig läuft. Ein sehr schnelles
    # Modell wird bevorzugt, wenn es höchstens einen Qualitätspunkt schwächer ist.
    def allround(mindest):
        k = [e for e in laufen if e["tps"] >= mindest and e["punkte"]["alltag"] > 0]
        return _beste(k, lambda e: (e["punkte"]["alltag"], e["tps"]), 1)

    tipp = None
    sehr_schnell, fluessig = allround(25), allround(12)
    if sehr_schnell and (not fluessig or sehr_schnell[0]["punkte"]["alltag"] >= fluessig[0]["punkte"]["alltag"] - 1):
        tipp = sehr_schnell[0]
    elif fluessig:
        tipp = fluessig[0]
    else:
        for mindest in (6, 3, 0.5):
            if allround(mindest):
                tipp = allround(mindest)[0]
                break

    kategorien = {}
    for kat in KATEGORIEN:
        mindest = 5 if kat == "denken" else 8
        kandidaten = [e for e in laufen if e["tps"] >= mindest and e["punkte"][kat] > 0]
        if not kandidaten:
            kandidaten = [e for e in laufen if e["tps"] >= 3 and e["punkte"][kat] > 0]
        kategorien[kat] = [e["tag"] for e in _beste(kandidaten, lambda e, k=kat: (e["punkte"][k], e["tps"]), 3)]

    klein = [e for e in laufen if e["size_gb"] <= 4.5 and e["tps"] >= 12 and e["punkte"]["alltag"] > 0
             and (not tipp or e["tag"] != tipp["tag"])]
    schnell = _beste(klein, lambda e: (e["punkte"]["alltag"], e["tps"]), 1)
    besser = [e for e in laufen if e["tps"] >= 5 and tipp and e["punkte"]["alltag"] > tipp["punkte"]["alltag"]]
    mehr = _beste(besser, lambda e: (e["punkte"]["alltag"], e["tps"]), 1)

    # Klasse des PCs: wie klug ist das beste Modell, das noch gut nutzbar läuft?
    staerkstes = max((e["quality"] for e in laufen if e["tps"] >= 8), default=0)
    if staerkstes >= 8.5:
        klasse = 4
    elif staerkstes >= 7:
        klasse = 3
    elif staerkstes >= 5:
        klasse = 2
    elif laufen:
        klasse = 1
    else:
        klasse = 0

    return {
        "tipp": tipp["tag"] if tipp else None,
        "kategorien": kategorien,
        "schnell": schnell[0]["tag"] if schnell else None,
        "mehr": mehr[0]["tag"] if mehr else None,
        "klasse": klasse,
        "anzahl_laufen": len(laufen),
    }
