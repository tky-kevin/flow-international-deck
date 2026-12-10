import asyncio, os
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "_shots")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel="chrome")
        page = await browser.new_page(viewport={"width": 1280, "height": 720})
        await page.goto("file:///" + os.path.join(ROOT, "index.html").replace("\\", "/"))
        await page.wait_for_timeout(500)
        await page.keyboard.press("o")
        await page.wait_for_timeout(400)
        await page.screenshot(path=os.path.join(OUT, "_overview.png"))
        await page.keyboard.press("Escape")
        await page.keyboard.press("n")
        await page.wait_for_timeout(400)
        await page.screenshot(path=os.path.join(OUT, "_notes.png"))
        await page.keyboard.press("n")
        await page.goto("file:///" + os.path.join(ROOT, "index.html").replace("\\", "/") + "#13")
        await page.wait_for_timeout(800)
        await page.pdf(path=os.path.join(OUT, "_deck.pdf"), width="13.333in", height="7.5in", print_background=True)
        print("pdf done")
        await browser.close()

asyncio.run(main())
