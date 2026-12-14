"""Hardware-Scan für Windows, Linux und macOS.

Nur Python-Standardbibliothek, damit Einsteiger nichts nachinstallieren müssen.
Ergebnis ist ein einfaches dict (siehe scan()).
"""
from __future__ import annotations

import json
import os
import platform
import re
import shutil
import subprocess
import sys
from pathlib import Path

GIB = 1024 ** 3

# Virtuelle oder Fernwartungs-Grafikkarten, die für KI nichts bringen.
_VIRTUELL = ("basic display", "basic render", "remote", "virtual", "parsec", "idd",
             "displaylink", "citrix", "vmware", "virtualbox", "hyper-v", "spacedesk",
             "meta virtual", "dummy", "qxl", "llvmpipe", "svga")


def _run(cmd: list[str], timeout: int = 10) -> str:
    """Befehl ausführen, bei jedem Fehler leeren Text liefern."""
    try:
        r = subprocess.run(
            cmd, capture_output=True, text=True, timeout=timeout,
            encoding="utf-8", errors="replace",
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
    except (OSError, subprocess.SubprocessError):
        return ""
    return r.stdout if r.returncode == 0 else ""


def _lesen(pfad: str | Path) -> str:
    try:
        return Path(pfad).read_text(encoding="utf-8", errors="replace").strip()
    except OSError:
        return ""


# ---------------------------------------------------------------- Grafikkarten

def hersteller(name: str) -> str:
    n = name.lower()
    if any(w in n for w in ("nvidia", "geforce", "quadro", "tesla", "rtx", "gtx")):
        return "NVIDIA"
    if any(w in n for w in ("amd", "radeon", "ati ")):
        return "AMD"
    if "intel" in n:
        return "Intel"
    if "apple" in n:
        return "Apple"
    return "?"


def ist_integriert(name: str, marke: str) -> bool:
    """Grafik im Prozessor (teilt sich den Arbeitsspeicher) statt eigener Karte."""
    n = name.lower()
    if marke == "Intel":
        # "Intel(R) Arc(TM) A770 Graphics" ist eine Karte,
        # "Intel(R) Arc(TM) Graphics" (Core Ultra) ist im Prozessor.
        return not re.search(r"arc.*\b[ab]\d{3}", n)
    if marke == "AMD":
        if re.search(r"\brx\b|radeon pro|instinct|firepro", n):
            return False
        return bool(re.search(r"radeon\(tm\) graphics|radeon graphics|vega \d+|\b\d{3}m\b|amd graphics", n))
    if marke == "Apple":
        return False  # eigener Fall: gemeinsamer Speicher, aber schnell
    return False


def _karte(name: str, vram_gb: float | None, quelle: str) -> dict:
    name = re.sub(r"\s+", " ", name).strip()
    marke = hersteller(name)
    return {
        "name": name,
        "vendor": marke,
        "vram_gb": round(vram_gb, 1) if vram_gb else None,
        "integrated": ist_integriert(name, marke),
        "unified": False,
        "source": quelle,
    }


def _ist_virtuell(name: str) -> bool:
    n = name.lower()
    return any(w in n for w in _VIRTUELL)


def nvidia_smi() -> list[dict]:
    out = _run(["nvidia-smi", "--query-gpu=name,memory.total", "--format=csv,noheader,nounits"])
    karten = []
    for zeile in out.splitlines():
        teile = [t.strip() for t in zeile.split(",")]
        if len(teile) < 2:
            continue
        try:
            mib = float(teile[1])
        except ValueError:
            continue
        karten.append(_karte(teile[0], mib / 1024, "nvidia-smi"))
    return karten


def _zusammenfuehren(nvidia: list[dict], andere: list[dict]) -> list[dict]:
    """nvidia-smi ist genauer – NVIDIA-Einträge aus anderen Quellen ersetzen."""
    ergebnis = list(nvidia)
    namen = set()
    for k in andere:
        if _ist_virtuell(k["name"]):
            continue
        if nvidia and k["vendor"] == "NVIDIA":
            continue
        schluessel = k["name"].lower()
        if schluessel in namen:
            continue
        namen.add(schluessel)
        ergebnis.append(k)
    return ergebnis


# ---------------------------------------------------------------- Windows

def _reg_wert(schluessel, name):
    import winreg
    try:
        wert, _typ = winreg.QueryValueEx(schluessel, name)
    except OSError:
        return None
    if isinstance(wert, bytes):
        return int.from_bytes(wert[:8], "little") if wert else None
    return wert


def _windows_registry_vram() -> dict[str, float]:
    """Echte Grafikspeichergröße aus der Registry (WMI meldet höchstens 4 GB)."""
    try:
        import winreg
    except ImportError:
        return {}
    basis = r"SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}"
    werte: dict[str, float] = {}
    try:
        wurzel = winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, basis)
    except OSError:
        return werte
    i = 0
    while True:
        try:
            unter = winreg.EnumKey(wurzel, i)
        except OSError:
            break
        i += 1
        if not unter.isdigit():
            continue
        try:
            with winreg.OpenKey(wurzel, unter) as k:
                name = _reg_wert(k, "DriverDesc")
                mem = _reg_wert(k, "HardwareInformation.qwMemorySize") or \
                    _reg_wert(k, "HardwareInformation.MemorySize")
        except OSError:
            continue
        if name and isinstance(mem, int) and mem > 0:
            werte[str(name).strip().lower()] = max(werte.get(str(name).strip().lower(), 0), mem / GIB)
    return werte


_PS_SKRIPT = (
    "$g=@(Get-CimInstance Win32_VideoController | ForEach-Object {@{name=$_.Name;ram=[double]$_.AdapterRAM}});"
    "$c=(Get-CimInstance Win32_Processor | Measure-Object -Property NumberOfCores -Sum).Sum;"
    "@{gpus=$g;cores=$c} | ConvertTo-Json -Depth 3 -Compress"
)


def _windows() -> dict:
    import ctypes

    class MEMORYSTATUSEX(ctypes.Structure):
        _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong),
                    ("ullTotalPhys", ctypes.c_ulonglong), ("ullAvailPhys", ctypes.c_ulonglong),
                    ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong),
                    ("ullTotalVirtual", ctypes.c_ulonglong), ("ullAvailVirtual", ctypes.c_ulonglong),
                    ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]

    ms = MEMORYSTATUSEX()
    ms.dwLength = ctypes.sizeof(MEMORYSTATUSEX)
    ram = ms.ullTotalPhys / GIB if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(ms)) else 0

    cpu_name = ""
    try:
        import winreg
        with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE,
                            r"HARDWARE\DESCRIPTION\System\CentralProcessor\0") as k:
            cpu_name = str(_reg_wert(k, "ProcessorNameString") or "")
    except OSError:
        pass

    try:
        avx2 = bool(ctypes.windll.kernel32.IsProcessorFeaturePresent(40))  # PF_AVX2_INSTRUCTIONS_AVAILABLE
    except (AttributeError, OSError):
        avx2 = None
    if platform.machine().upper() in ("ARM64", "AARCH64"):
        avx2 = None

    kerne = None
    wmi_karten: list[dict] = []
    roh = _run(["powershell", "-NoProfile", "-NonInteractive", "-Command", _PS_SKRIPT], timeout=20)
    reg_vram = _windows_registry_vram()
    try:
        daten = json.loads(roh) if roh.strip() else {}
    except json.JSONDecodeError:
        daten = {}
    if daten:
        kerne = daten.get("cores")
        gpus = daten.get("gpus") or []
        if isinstance(gpus, dict):
            gpus = [gpus]
        for g in gpus:
            name = str(g.get("name") or "").strip()
            if not name:
                continue
            vram = reg_vram.get(name.lower()) or ((g.get("ram") or 0) / GIB) or None
            wmi_karten.append(_karte(name, vram, "wmi"))
    else:
        wmi_karten = [_karte(n, v, "registry") for n, v in reg_vram.items()]

    build = sys.getwindowsversion().build
    version = "11" if build >= 22000 else platform.release()
    return {
        "os": {"family": "windows", "name": f"Windows {version}", "version": f"Build {build}",
               "arch": platform.machine()},
        "cpu": {"name": cpu_name.strip() or platform.processor(), "cores": kerne,
                "threads": os.cpu_count(), "avx2": avx2},
        "ram_gb": round(ram, 1),
        "gpus": _zusammenfuehren(nvidia_smi(), wmi_karten),
    }


# ---------------------------------------------------------------- Linux

def _linux_cpu() -> tuple[str, int | None, bool | None]:
    info = _lesen("/proc/cpuinfo")
    name = ""
    kerne = set()
    phys = core = None
    flags = ""
    for zeile in info.splitlines():
        if ":" not in zeile:
            if phys is not None and core is not None:
                kerne.add((phys, core))
            phys = core = None
            continue
        k, v = (t.strip() for t in zeile.split(":", 1))
        if k in ("model name", "Model", "Hardware") and not name:
            name = v
        elif k == "physical id":
            phys = v
        elif k == "core id":
            core = v
        elif k in ("flags", "Features") and not flags:
            flags = v
    if phys is not None and core is not None:
        kerne.add((phys, core))
    if not name:
        for zeile in _run(["lscpu"]).splitlines():
            if zeile.lower().startswith("model name"):
                name = zeile.split(":", 1)[1].strip()
                break
    arm = platform.machine().lower() in ("aarch64", "arm64")
    avx2 = None if arm else ("avx2" in flags.split())
    return name or platform.processor(), (len(kerne) or None), avx2


def _lspci_name(slot: str) -> str:
    out = _run(["lspci", "-mm", "-s", slot])
    teile = re.findall(r'"([^"]*)"', out)
    if len(teile) >= 3:
        firma = teile[1].split(",")[0].split(" [")[0]
        geraet = teile[2]
        m = re.search(r"\[([^\]]+)\]", geraet)  # "Navi 31 [Radeon RX 7900 XTX]" -> Klammerinhalt
        return f"{firma} {m.group(1) if m else geraet}"
    return ""


def _linux_gpus() -> list[dict]:
    karten = []
    for karte in sorted(Path("/sys/class/drm").glob("card[0-9]*")):
        if "-" in karte.name:
            continue
        geraet = karte / "device"
        anbieter = _lesen(geraet / "vendor")
        slot = os.path.basename(os.path.realpath(geraet))
        name = _lspci_name(slot)
        vram = None
        roh = _lesen(geraet / "mem_info_vram_total")
        if roh.isdigit():
            vram = int(roh) / GIB
        if anbieter == "0x10de":
            name = name or "NVIDIA GPU"
        elif anbieter == "0x1002":
            name = name or "AMD Radeon"
        elif anbieter == "0x8086":
            name = name or "Intel Graphics"
        else:
            continue
        k = _karte(name, vram, "sysfs")
        if anbieter == "0x1002" and vram is not None and vram < 2.5 and "rx" not in name.lower():
            k["integrated"] = True  # APU: nur reservierter Bereich des Arbeitsspeichers
        karten.append(k)
    return karten


def _linux() -> dict:
    ram = 0.0
    for zeile in _lesen("/proc/meminfo").splitlines():
        if zeile.startswith("MemTotal:"):
            ram = int(zeile.split()[1]) * 1024 / GIB
            break
    name, kerne, avx2 = _linux_cpu()
    os_name = "Linux"
    for zeile in _lesen("/etc/os-release").splitlines():
        if zeile.startswith("PRETTY_NAME="):
            os_name = zeile.split("=", 1)[1].strip().strip('"')
            break
    return {
        "os": {"family": "linux", "name": os_name, "version": platform.release(),
               "arch": platform.machine()},
        "cpu": {"name": name, "cores": kerne, "threads": os.cpu_count(), "avx2": avx2},
        "ram_gb": round(ram, 1),
        "gpus": _zusammenfuehren(nvidia_smi(), _linux_gpus()),
    }


# ---------------------------------------------------------------- macOS

def apple_nutzbarer_speicher(ram_gb: float) -> float:
    """macOS gibt der Grafik standardmäßig ca. 2/3 (bis 36 GB) bzw. 3/4 des Speichers frei."""
    return ram_gb * (0.75 if ram_gb > 36 else 0.66)


def _mac() -> dict:
    def sysctl(name: str) -> str:
        return _run(["sysctl", "-n", name]).strip()

    ram = int(sysctl("hw.memsize") or 0) / GIB
    marke = sysctl("machdep.cpu.brand_string")
    kerne = int(sysctl("hw.physicalcpu") or 0) or None
    arm = sysctl("hw.optional.arm64") == "1"
    avx2 = None if arm else ("AVX2" in sysctl("machdep.cpu.leaf7_features"))

    karten: list[dict] = []
    gpu_kerne = None
    try:
        sp = json.loads(_run(["system_profiler", "SPDisplaysDataType", "-json"], timeout=25) or "{}")
    except json.JSONDecodeError:
        sp = {}
    for eintrag in sp.get("SPDisplaysDataType", []):
        name = eintrag.get("sppci_model") or eintrag.get("_name") or ""
        if arm:
            gpu_kerne = eintrag.get("sppci_cores")
            continue
        vram_text = eintrag.get("spdisplays_vram") or eintrag.get("spdisplays_vram_shared") or ""
        m = re.search(r"([\d.]+)\s*(GB|MB)", str(vram_text))
        vram = (float(m.group(1)) / (1024 if m.group(2) == "MB" else 1)) if m else None
        karten.append(_karte(name, vram, "system_profiler"))

    if arm:
        k = _karte(marke or "Apple Silicon", apple_nutzbarer_speicher(ram), "sysctl")
        k["vendor"] = "Apple"
        k["unified"] = True
        k["integrated"] = False
        if gpu_kerne:
            k["gpu_cores"] = gpu_kerne
        karten = [k]

    return {
        "os": {"family": "macos", "name": f"macOS {platform.mac_ver()[0]}".strip(),
               "version": platform.mac_ver()[0], "arch": "arm64" if arm else platform.machine()},
        "cpu": {"name": marke, "cores": kerne, "threads": os.cpu_count(), "avx2": avx2},
        "ram_gb": round(ram, 1),
        "gpus": karten,
    }


# ---------------------------------------------------------------- Gesamt

def scan() -> dict:
    """Komplette Hardware einlesen. Fehler einzelner Teile brechen den Scan nicht ab."""
    system = platform.system()
    if system == "Windows":
        daten = _windows()
    elif system == "Darwin":
        daten = _mac()
    else:
        daten = _linux()
    try:
        frei = shutil.disk_usage(Path.home()).free / GIB
    except OSError:
        frei = None
    daten["disk_free_gb"] = round(frei, 1) if frei is not None else None
    daten["disk_path"] = str(Path.home().anchor or Path.home())
    daten["demo"] = False
    return daten


if __name__ == "__main__":
    print(json.dumps(scan(), indent=2, ensure_ascii=False))
