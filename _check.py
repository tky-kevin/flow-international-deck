import asyncio, os
from playwright.async_api import async_playwright

ROOT = r"C:\Users\tkyke\Desktop\社會企業通識報告"
OUT = os.path.join(ROOT, "_shots")
os.makedirs(OUT, exist_ok=True)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel="chrome")
        page = await browser.new_page(viewport={"width": 1600, "height": 1000}, device_scale_factor=1)
        await page.goto("file:///" + os.path.join(ROOT, "index.html").replace("\\", "/"))
        await page.wait_for_timeout(700)
        total = await page.evaluate("document.querySelectorAll('.slide').length")
        print("total slides:", total)
        for i in range(total):
            await page.evaluate(f"window.deck.goTo({i+1})")
            await page.wait_for_timeout(720)
            info = await page.evaluate("""() => {
              const s = document.querySelector('.slide.active');
              const r = s.getBoundingClientRect();
              const scale = r.width / 1280;
              const bad = [];
              s.querySelectorAll('*').forEach(el => {
                if (el.closest('svg') || el.tagName === 'SVG') return;
                if (el.classList.contains('cover-orbit') || el.classList.contains('closing-orbit') ||
                    el.classList.contains('cover-watermark') || el.classList.contains('closing-bg') ||
                    el.classList.contains('closing-glass')) return;
                const st = getComputedStyle(el);
                if (st.display === 'none' || st.visibility === 'hidden' || st.position === 'absolute') return;
                const b = el.getBoundingClientRect();
                if (b.width === 0 || b.height === 0) return;
                const bottom = (b.bottom - r.top) / scale;
                const right = (b.right - r.left) / scale;
                const txt = (el.childElementCount === 0 ? el.textContent : '').trim();
                if (bottom > 702 || right > 1222) {
                  bad.push({tag: el.tagName, cls: el.className.toString().slice(0,28), bottom: +bottom.toFixed(0), right: +right.toFixed(0), txt: txt.slice(0,18)});
                }
              });
              const cards = s.querySelectorAll('.finding-card, .rec-card, .flow-step, .mini-card, .org-card, .swot-card, .strategy-card, .risk-item, .tension-card, .panel, .philosophy-item');
              cards.forEach(card => {
                const cr = card.getBoundingClientRect();
                card.querySelectorAll('*').forEach(el => {
                  if (el.closest('svg') || el.tagName === 'SVG') return;
                  const st = getComputedStyle(el);
                  if (st.display === 'none' || st.visibility === 'hidden' || st.position === 'absolute') return;
                  const b = el.getBoundingClientRect();
                  if (b.width === 0 || b.height === 0) return;
                  const txt = (el.childElementCount === 0 ? el.textContent : '').trim();
                  if (b.bottom > cr.bottom + 2 || b.right > cr.right + 2) {
                    bad.push({tag: el.tagName, cls: 'CARD:' + card.className.toString().slice(0,14), bottom: +((b.bottom - r.top) / scale).toFixed(0), right: +((b.right - r.left) / scale).toFixed(0), txt: txt.slice(0,18)});
                  }
                });
              });
              const uniq = [];
              const seen = new Set();
              bad.forEach(x => { const k = x.cls + x.bottom + x.txt; if (!seen.has(k)) { seen.add(k); uniq.push(x); } });
              return {title: s.dataset.title, bad: uniq.slice(0, 14)};
            }""")
            print(f"{i+1:02d} {info['title']}: {'OK' if not info['bad'] else 'CHECK'}")
            for b in info["bad"]:
                print(f"     {b['cls'] or b['tag']} b={b['bottom']} r={b['right']} {b['txt']}")
            await page.screenshot(path=os.path.join(OUT, f"{i+1:02d}.png"))
        await browser.close()

asyncio.run(main())
