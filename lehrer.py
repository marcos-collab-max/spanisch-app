#!/usr/bin/env python3
"""
¡Vamos! Spanisch – Offline-Lehrer
Startet die Lern-App auf deinem Laptop und verbindet den Chat-Lehrer mit einem
lokalen KI-Modell über Ollama. Danach braucht nichts mehr Internet.

Start:   python lehrer.py
Optionen:
  --modell NAME   anderes Ollama-Modell verwenden (Standard: qwen3:8b)
  --port 8080     anderer Port
  --wlan          auch für das Handy im gleichen WLAN erreichbar machen
  --kein-browser  Browser nicht automatisch öffnen
Benötigt nur Python 3.8+ (keine Zusatzpakete) und Ollama (https://ollama.com).
"""
import argparse, json, os, socket, sys, threading, urllib.request, urllib.error, webbrowser
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

OLLAMA = "http://127.0.0.1:11434"
APP_DIR = os.path.dirname(os.path.abspath(__file__))
STANDARD_MODELL = "qwen3:8b"
MODELL = STANDARD_MODELL


def ollama(pfad, daten=None, timeout=300):
    req = urllib.request.Request(OLLAMA + pfad, method="POST" if daten is not None else "GET")
    body = None
    if daten is not None:
        body = json.dumps(daten).encode("utf-8")
        req.add_header("Content-Type", "application/json")
    with urllib.request.urlopen(req, body, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def installierte_modelle():
    try:
        return [m["name"] for m in ollama("/api/tags", timeout=5).get("models", [])]
    except Exception:
        return None


def frage_lehrer(prompt):
    anfrage = {
        "model": MODELL,
        "stream": False,
        "format": "json",
        "options": {"temperature": 0.4},
        "messages": [
            {"role": "system", "content": "Du antwortest immer nur mit gültigem JSON, genau im verlangten Format."},
            {"role": "user", "content": prompt},
        ],
    }
    if MODELL.startswith(("qwen3", "deepseek-r1")):
        anfrage["think"] = False  # schneller, ohne langes "Nachdenken"
    antwort = ollama("/api/chat", anfrage)
    return antwort.get("message", {}).get("content", "")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=APP_DIR, **k)

    def log_message(self, fmt, *args):
        pass  # ruhige Konsole

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def json_antwort(self, code, daten):
        b = json.dumps(daten, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        if self.path.startswith("/api/health"):
            modelle = installierte_modelle()
            return self.json_antwort(200, {"ok": modelle is not None and MODELL in (modelle or []),
                                           "ollama": modelle is not None, "model": MODELL})
        return super().do_GET()

    def do_POST(self):
        if not self.path.startswith("/api/tutor"):
            return self.json_antwort(404, {"error": "unbekannt"})
        try:
            n = int(self.headers.get("Content-Length", "0"))
            if n > 200_000:
                return self.json_antwort(413, {"error": "Anfrage zu groß"})
            prompt = json.loads(self.rfile.read(n).decode("utf-8")).get("prompt", "")
            if not prompt:
                return self.json_antwort(400, {"error": "Leere Anfrage"})
            print("  Lehrer denkt nach …", flush=True)
            return self.json_antwort(200, {"text": frage_lehrer(prompt)})
        except urllib.error.URLError:
            return self.json_antwort(503, {"error": "Ollama läuft nicht. Starte Ollama und versuche es nochmal."})
        except Exception as e:
            return self.json_antwort(500, {"error": f"Fehler beim lokalen Lehrer: {e}"})


def lokale_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1))
        return s.getsockname()[0]
    except Exception:
        return "127.0.0.1"
    finally:
        s.close()


def main():
    global MODELL
    p = argparse.ArgumentParser(description="¡Vamos! Spanisch – Offline-Lehrer")
    p.add_argument("--modell", default=STANDARD_MODELL)
    p.add_argument("--port", type=int, default=8080)
    p.add_argument("--wlan", action="store_true")
    p.add_argument("--kein-browser", action="store_true")
    a = p.parse_args()
    MODELL = a.modell

    print("\n  ¡Vamos! Spanisch – Offline-Lehrer\n")
    modelle = installierte_modelle()
    if modelle is None:
        print("  ! Ollama ist nicht erreichbar. Installiere es von https://ollama.com und starte es.")
        print("    Die App funktioniert trotzdem, nur der Chat-Lehrer nicht.\n")
    elif MODELL not in modelle:
        passend = [m for m in modelle if m.split(":")[0] == MODELL.split(":")[0]]
        if passend:
            MODELL = passend[0]
        elif modelle:
            print(f"  ! Modell {MODELL} ist nicht installiert. Ich nehme {modelle[0]}.")
            print(f"    Für das empfohlene Modell einmal ausführen:  ollama pull {STANDARD_MODELL}\n")
            MODELL = modelle[0]
        else:
            print(f"  ! Noch kein Modell installiert. Einmal ausführen:  ollama pull {STANDARD_MODELL}\n")
    print(f"  Modell: {MODELL}")

    host = "0.0.0.0" if a.wlan else "127.0.0.1"
    server = ThreadingHTTPServer((host, a.port), Handler)
    url = f"http://localhost:{a.port}/index.html"
    print(f"  App:    {url}")
    if a.wlan:
        print(f"  Handy:  http://{lokale_ip()}:{a.port}/index.html  (gleiches WLAN)")
    print("\n  Fenster offen lassen, solange du lernst. Beenden mit Strg+C.\n")
    if not a.kein_browser:
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  ¡Hasta luego!")


if __name__ == "__main__":
    main()
