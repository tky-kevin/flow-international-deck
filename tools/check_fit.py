import asyncio, os
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = "file:///" + os.path.join(ROOT, "index.html").replace("\\", "/")
SIZES = [(1920,1080),(1600,900),(1366,768),(1280,720),(1024,768),(900,1200),(800,600),(390,844)]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(channel="chrome")
        for w,h in SIZES:
            page = await b.new_page(viewport={"width":w,"height":h})
            await page.goto(URL)
            await page.wait_for_timeout(500)
            r = await page.evaluate("""() => {
                const s = document.querySelector('.stage').getBoundingClientRect();
                return {l:s.left, t:s.top, r:s.right, bo:s.bottom, w:innerWidth, h:innerHeight};
            }""")
            ok = r['l'] >= -0.5 and r['t'] >= -0.5 and r['r'] <= r['w']+0.5 and r['bo'] <= r['h']+0.5
            gaps = (round(r['l'],1), round(r['t'],1), round(r['w']-r['r'],1), round(r['h']-r['bo'],1))
            print(f"{w}x{h}: {'OK ' if ok else 'CROP'} gaps(l,t,r,b)={gaps}")
            await page.close()
        await b.close()

asyncio.run(main())
