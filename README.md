# KI-Kompass

**Welche lokale KI läuft gut auf meinem PC?** KI-Kompass scannt deine Hardware, empfiehlt dir das passende KI-Modell, erklärt die Vor- und Nachteile der gängigen Modelle und zeigt dir Schritt für Schritt, wie du es installierst – ohne dass du selbst recherchieren musst.

*English below.*

![KI-Kompass – Empfehlung](docs/bilder/3-tipp.png)

## Was das Tool kann

- **Hardware-Scan** für Windows, Linux und macOS: Prozessor, Arbeitsspeicher, Grafikkarte samt Grafikspeicher (NVIDIA, AMD, Intel, Apple Silicon), freier Speicherplatz, AVX2.
- **Empfehlung**: ein klarer Tipp, eine kleine schnelle Alternative, eine stärkere Alternative und die besten Modelle je Zweck (Alltag, Programmieren, Bilder, Logik & Mathe, deutsche Texte).
- **Modell-Lexikon**: 14 gängige Modellfamilien mit über 50 Größen (Qwen 3.5, Gemma 4, gpt-oss, Llama, Mistral, DeepSeek-R1, Phi-4, Qwen Coder, Qwen3-VL …) – mit Ampel, wie gut jede Größe auf *deinem* PC läuft.
- **Installationsanleitungen** für LM Studio, Ollama, Jan, GPT4All und Open WebUI – für dein Betriebssystem, mit Befehlen zum Kopieren und Abhak-Liste.
- Deutsch und Englisch umschaltbar. Alles läuft lokal, nichts wird hochgeladen.

## Starten

Voraussetzung: **Python 3.8 oder neuer** (keine weiteren Pakete nötig).

| System | So startest du |
|---|---|
| Windows | `start-windows.bat` doppelklicken |
| macOS | `start-mac.command` doppelklicken (beim ersten Mal: Rechtsklick → Öffnen) |
| Linux | im Terminal: `bash start-linux.sh` |

Der Browser öffnet sich automatisch mit der Oberfläche. Alternativ im Terminal:

```
python ki_kompass.py            # Oberfläche im Browser
python ki_kompass.py --text     # Ergebnis nur im Terminal (z. B. Server ohne Browser)
python ki_kompass.py --demo     # Beispiel-PC statt echter Hardware
```

Eine bebilderte Anleitung für Einsteiger liegt als PDF bei: **[KI-Kompass_Anleitung.pdf](KI-Kompass_Anleitung.pdf)**

## Wie die Empfehlung entsteht

Ein Sprachmodell muss komplett in den Speicher passen und liest pro erzeugtem Wort (Token) seine aktiven Gewichte einmal aus dem Speicher. Daraus schätzt KI-Kompass:

- **Passt es?** Modellgröße + Puffer für das Gespräch gegen Grafikspeicher + freien Arbeitsspeicher.
- **Wie schnell?** Speicherbandbreite (Grafikkarte, Apple-Chip oder Arbeitsspeicher) geteilt durch die aktive Modellgröße. MoE-Modelle wie `gpt-oss:20b` oder `qwen3.5:35b` (nur ca. 3 Mrd. aktive Parameter) sind deshalb schneller, als ihre Größe vermuten lässt.
- **Wie gut?** Eine Qualitätseinschätzung von 1–10 pro Modell, gewichtet nach Einsatzzweck.

Die Geschwindigkeiten sind **Schätzungen**; echte Werte hängen von Programm, Treiber und Einstellungen ab.

## Modell-Liste aktualisieren

Alle Modelle stehen in [`kompass/daten/modelle.json`](kompass/daten/modelle.json), alle Anleitungen in [`kompass/daten/anleitungen.json`](kompass/daten/anleitungen.json). Neue Modelle lassen sich dort ohne Programmierkenntnisse ergänzen (Größe = Download-Größe der Standard-Variante bei ollama.com). Stand der Daten: 12.12.2026.

## Tests

```
python -m unittest discover -s tests -t .
```

## Projektaufbau

```
ki_kompass.py            Startpunkt
start-windows.bat / start-mac.command / start-linux.sh
kompass/scanner.py       Hardware-Scan (nur Standardbibliothek)
kompass/empfehlung.py    Bewertung und Empfehlung
kompass/server.py        lokaler Webserver (nur 127.0.0.1)
kompass/web/             Oberfläche (HTML/CSS/JS, kein Internet nötig)
kompass/daten/           Modelle, Anleitungen, Demo-PC
docs/                    Quelle der PDF-Anleitung und Screenshots
```

---

## English

**Which local AI runs well on my PC?** KI-Kompass scans your hardware, recommends the right local AI model, explains the pros and cons of all common models and walks you through the installation step by step (LM Studio, Ollama, Jan, GPT4All, Open WebUI).

Requires **Python 3.8+**, no extra packages. Start with `start-windows.bat`, `start-mac.command` or `bash start-linux.sh` – the interface opens in your browser and can be switched to English (top right). Terminal-only: `python ki_kompass.py --text --lang en`.

Speeds are estimates based on memory size and bandwidth. Everything runs locally; nothing is uploaded.

## Lizenz / License

MIT – siehe [LICENSE](LICENSE). Die genannten KI-Modelle und Programme unterliegen ihren eigenen Lizenzen.
