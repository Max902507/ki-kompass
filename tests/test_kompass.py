"""Tests für KI-Kompass – nur Standardbibliothek:  python -m unittest"""
import json
import threading
import unittest
import urllib.request
from http.server import ThreadingHTTPServer

from kompass import empfehlung, scanner, server


def pc(ram, gpus=(), family="windows", avx2=True, disk=200):
    return {"os": {"family": family, "name": "Test", "arch": "x86_64"},
            "cpu": {"name": "Test-CPU", "cores": 8, "threads": 16, "avx2": avx2},
            "ram_gb": ram, "gpus": list(gpus), "disk_free_gb": disk}


def karte(name, vram, integrated=False, unified=False):
    return {"name": name, "vendor": scanner.hersteller(name), "vram_gb": vram,
            "integrated": integrated, "unified": unified}


class Scanner(unittest.TestCase):
    def test_hersteller(self):
        self.assertEqual(scanner.hersteller("NVIDIA GeForce RTX 4070 Ti"), "NVIDIA")
        self.assertEqual(scanner.hersteller("AMD Radeon RX 7900 XTX"), "AMD")
        self.assertEqual(scanner.hersteller("Intel(R) UHD Graphics 770"), "Intel")

    def test_integriert(self):
        self.assertTrue(scanner.ist_integriert("Intel(R) UHD Graphics 770", "Intel"))
        self.assertTrue(scanner.ist_integriert("Intel(R) Arc(TM) Graphics", "Intel"))
        self.assertFalse(scanner.ist_integriert("Intel(R) Arc(TM) A770 Graphics", "Intel"))
        self.assertTrue(scanner.ist_integriert("AMD Radeon(TM) Graphics", "AMD"))
        self.assertTrue(scanner.ist_integriert("AMD Radeon 780M Graphics", "AMD"))
        self.assertFalse(scanner.ist_integriert("AMD Radeon RX 7600M XT", "AMD"))
        self.assertFalse(scanner.ist_integriert("NVIDIA GeForce RTX 3060", "NVIDIA"))

    def test_virtuelle_karten_fallen_weg(self):
        nv = [scanner._karte("NVIDIA GeForce RTX 3060", 12, "nvidia-smi")]
        andere = [scanner._karte("NVIDIA GeForce RTX 3060", 4, "wmi"),
                  scanner._karte("Microsoft Basic Display Adapter", None, "wmi"),
                  scanner._karte("Intel(R) UHD Graphics 770", 1, "wmi")]
        namen = [k["name"] for k in scanner._zusammenfuehren(nv, andere)]
        self.assertEqual(namen, ["NVIDIA GeForce RTX 3060", "Intel(R) UHD Graphics 770"])

    def test_apple_speicher(self):
        self.assertAlmostEqual(scanner.apple_nutzbarer_speicher(16), 10.56)
        self.assertEqual(scanner.apple_nutzbarer_speicher(64), 48)

    def test_echter_scan_liefert_grunddaten(self):
        hw = scanner.scan()
        self.assertGreater(hw["ram_gb"], 0)
        self.assertIn(hw["os"]["family"], ("windows", "linux", "macos"))
        self.assertIsInstance(hw["gpus"], list)


class Empfehlung(unittest.TestCase):
    def test_bandbreite_spezifisch_vor_allgemein(self):
        self.assertEqual(empfehlung._nachschlagen("NVIDIA GeForce RTX 4070 Ti", empfehlung.GPU_BANDBREITE), 504)
        self.assertEqual(empfehlung._nachschlagen("NVIDIA GeForce RTX 4060 Ti", empfehlung.GPU_BANDBREITE), 288)
        self.assertEqual(empfehlung._nachschlagen("Apple M4 Pro", empfehlung.APPLE_BANDBREITE), 273)

    def test_schwacher_laptop_bekommt_kleines_modell(self):
        r = empfehlung.bewerte(pc(8, [karte("Intel(R) UHD Graphics", 1, integrated=True)]))
        self.assertEqual(r["budget"]["art"], "cpu")
        tipp = r["empfehlung"]["tipp"]
        self.assertIsNotNone(tipp)
        groesse = next(v for v in r["varianten"] if v["tag"] == tipp)["size_gb"]
        self.assertLessEqual(groesse, 4.5)

    def test_zu_wenig_speicher(self):
        r = empfehlung.bewerte(pc(2))
        self.assertIsNone(r["empfehlung"]["tipp"])
        self.assertEqual(r["empfehlung"]["klasse"], 0)

    def test_starke_grafikkarte(self):
        r = empfehlung.bewerte(pc(64, [karte("NVIDIA GeForce RTX 4090", 24)]))
        self.assertEqual(r["empfehlung"]["klasse"], 4)
        tipp = next(v for v in r["varianten"] if v["tag"] == r["empfehlung"]["tipp"])
        self.assertEqual(tipp["ort"], "gpu")
        self.assertGreaterEqual(tipp["quality"], 7)

    def test_mac_nutzt_gemeinsamen_speicher(self):
        mac = pc(32, [karte("Apple M2 Pro", scanner.apple_nutzbarer_speicher(32), unified=True)], family="macos")
        r = empfehlung.bewerte(mac)
        self.assertEqual(r["budget"]["art"], "apple")
        self.assertTrue(all(v["ort"] in ("gpu", "passt_nicht") for v in r["varianten"]))

    def test_zu_wenig_festplatte(self):
        r = empfehlung.bewerte(pc(64, [karte("NVIDIA GeForce RTX 4090", 24)], disk=3))
        self.assertTrue(all(not v["platz_ok"] or v["size_gb"] <= 1 for v in r["varianten"]))

    def test_kein_avx2_ist_langsamer(self):
        mit = empfehlung.bewerte(pc(16))["varianten"][0]["tps"]
        ohne = empfehlung.bewerte(pc(16, avx2=False))["varianten"][0]["tps"]
        self.assertLess(ohne, mit)

    def test_teilweise_ausgelagert_langsamer_als_ganz_auf_gpu(self):
        b = empfehlung.budget(pc(32, [karte("NVIDIA GeForce RTX 3060", 12)]))
        klein = empfehlung.bewerte_variante({"params_b": 8, "size_gb": 5}, b, 100)
        gross = empfehlung.bewerte_variante({"params_b": 27, "size_gb": 17}, b, 100)
        self.assertEqual(klein["ort"], "gpu")
        self.assertEqual(gross["ort"], "teilweise")
        self.assertLess(gross["tps"], klein["tps"])


class Daten(unittest.TestCase):
    def test_modelle_vollstaendig(self):
        db = empfehlung.lade_modelle()
        tags = set()
        for f in db["familien"]:
            for sprache in ("de", "en"):
                for feld in ("summary", "pros", "cons", "ideal"):
                    self.assertTrue(f[sprache][feld], f"{f['id']} {sprache} {feld}")
            self.assertEqual(set(f["use"]), set(empfehlung.KATEGORIEN))
            for v in f["variants"]:
                self.assertNotIn(v["tag"], tags)
                tags.add(v["tag"])
                self.assertGreater(v["size_gb"], 0)
                self.assertTrue(1 <= v["quality"] <= 10)
                self.assertTrue(v["search"])

    def test_anleitungen_vollstaendig(self):
        for p in empfehlung.lade_anleitungen()["programme"]:
            for os_name in p["os"]:
                schritte = [s for s in p["schritte"] if (not s.get("nur") or s["nur"] == os_name) and s.get("nicht") != os_name]
                self.assertGreaterEqual(len(schritte), 3, f"{p['id']} {os_name}")
            for s in p["schritte"]:
                for sprache in ("de", "en"):
                    self.assertTrue(s[sprache]["titel"] and s[sprache]["text"])
        ids = [p["id"] for p in empfehlung.lade_anleitungen()["programme"]]
        self.assertIn("ollama", ids)
        self.assertIn("lmstudio", ids)


class Webserver(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        server.Zustand.demo = True
        cls.srv = ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
        server.Zustand.server = cls.srv
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()
        cls.url = f"http://127.0.0.1:{cls.srv.server_address[1]}"

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()
        cls.srv.server_close()

    def hole(self, pfad):
        with urllib.request.urlopen(self.url + pfad, timeout=10) as r:
            return r.status, r.read()

    def test_oberflaeche(self):
        status, roh = self.hole("/")
        self.assertEqual(status, 200)
        self.assertIn(b"KI-Kompass", roh)

    def test_scan_demo(self):
        _, roh = self.hole("/api/scan")
        d = json.loads(roh)
        self.assertTrue(d["hardware"]["demo"])
        self.assertIsNotNone(d["empfehlung"]["tipp"])

    def test_kein_zugriff_ausserhalb(self):
        with self.assertRaises(urllib.error.HTTPError):
            self.hole("/../ki_kompass.py")


if __name__ == "__main__":
    unittest.main()
