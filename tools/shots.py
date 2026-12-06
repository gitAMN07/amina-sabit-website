import sys, asyncio
from playwright.async_api import async_playwright
BASE = "http://localhost:8765/"
async def main(shots):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for name, path, w, hgt, full in shots:
            pg = await b.new_page(viewport={"width": w, "height": hgt})
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "Failed to load resource" not in m.text else None)
            await pg.goto(BASE + path, wait_until="domcontentloaded")
            await pg.wait_for_timeout(1800)
            await pg.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('shown'))")
            await pg.wait_for_timeout(900)
            await pg.screenshot(path=f"/tmp/shots/{name}.png", full_page=full)
            print(name, "errors:", errs)
        await b.close()
shots = [tuple(s.split(",")) for s in sys.argv[1:]]
shots = [(a, b, int(c), int(d), e == "1") for a, b, c, d, e in shots]
asyncio.run(main(shots))
