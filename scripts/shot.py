"""Screenshot pages over CDP with real device emulation.

Plain `--headless --screenshot` ignores the meta viewport tag, so a phone-width
capture silently renders the desktop layout scaled down and every mobile check
passes when it should not. Emulation has to be set through
Emulation.setDeviceMetricsOverride instead.

Usage: python3 scripts/shot.py <out_dir> <mobile|desktop> <path> [path ...]
"""
from __future__ import annotations

import asyncio
import base64
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

import websockets

BASE = "http://localhost:3000"
PROFILES = {
    "mobile": dict(width=390, height=844, deviceScaleFactor=3, mobile=True),
    "desktop": dict(width=1440, height=900, deviceScaleFactor=1, mobile=False),
}
PORT = 9333


def start_chrome(profile_dir: Path) -> subprocess.Popen:
    proc = subprocess.Popen(
        ["google-chrome", "--headless=new", f"--remote-debugging-port={PORT}",
         f"--user-data-dir={profile_dir}", "--no-first-run", "--no-sandbox",
         "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    for _ in range(60):
        try:
            urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json/version", timeout=1)
            return proc
        except Exception:
            time.sleep(0.4)
    raise RuntimeError("chrome did not expose a debugging port")


async def capture(ws_url: str, profile: dict, paths: list[str], out: Path, tag: str) -> None:
    async with websockets.connect(ws_url, max_size=80 * 1024 * 1024) as ws:
        n = 0

        async def send(method: str, params: dict | None = None):
            nonlocal n
            n += 1
            await ws.send(json.dumps({"id": n, "method": method, "params": params or {}}))
            while True:
                msg = json.loads(await ws.recv())
                if msg.get("id") == n:
                    return msg.get("result", {})

        await send("Page.enable")
        await send("Runtime.enable")
        await send("Network.enable")
        await send("Network.setCacheDisabled", {"cacheDisabled": True})
        await send("Emulation.setDeviceMetricsOverride", profile)
        if profile["mobile"]:
            await send("Emulation.setTouchEmulationEnabled", {"enabled": True, "maxTouchPoints": 5})
            await send("Network.setUserAgentOverride", {
                "userAgent": "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 "
                             "(KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36"})

        for path in paths:
            await send("Page.navigate", {"url": BASE + path})
            await asyncio.sleep(2.2)

            # Walk the page top to bottom so lazy-loaded images enter the
            # viewport and decode. Without this every below-the-fold image
            # captures blank and the screenshot lies about what shipped.
            metrics = await send("Page.getLayoutMetrics")
            full_h = metrics.get("cssContentSize", {}).get("height", profile["height"])
            step = profile["height"]
            for y in range(0, int(full_h), step):
                await send("Runtime.evaluate", {"expression": f"window.scrollTo(0,{y})"})
                await asyncio.sleep(0.35)
            await send("Runtime.evaluate", {"expression": "window.scrollTo(0,0)"})
            await asyncio.sleep(1.2)

            metrics = await send("Page.getLayoutMetrics")
            css = metrics.get("cssContentSize", {})
            doc_w = css.get("width", profile["width"])

            shot = await send("Page.captureScreenshot",
                              {"format": "png", "captureBeyondViewport": True})
            name = (path.strip("/").replace("/", "_") or "home") + f"-{tag}.png"
            (out / name).write_bytes(base64.b64decode(shot["data"]))

            overflow = doc_w > profile["width"] + 1
            flag = f"  OVERFLOW doc={doc_w}px vs viewport={profile['width']}px" if overflow else ""
            print(f"  {name:34} {int(doc_w)}x{int(css.get('height', 0))}{flag}")


def main() -> None:
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    tag = sys.argv[2]
    paths = sys.argv[3:]
    profile_dir = out / f".chrome-{tag}"
    proc = start_chrome(profile_dir)
    try:
        # Newer Chrome requires PUT (not GET) to open a target via /json/new.
        req = urllib.request.Request(
            f"http://127.0.0.1:{PORT}/json/new?about:blank", method="PUT")
        info = json.loads(urllib.request.urlopen(req, timeout=5).read())
        asyncio.run(capture(info["webSocketDebuggerUrl"], PROFILES[tag], paths, out, tag))
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
