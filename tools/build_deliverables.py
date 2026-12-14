# -*- coding: utf-8 -*-
"""產生成品資料夾：單檔 HTML、完整 PDF、六面一頁列印 PDF。"""
import asyncio, base64, os, re, shutil

import pymupdf as fitz
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "成品")
BASE = "115-1-社會企業經營與行銷學期報告-第五組-若水國際-1151214-第一版"
HTML = os.path.join(OUT, BASE + ".html")
PDF = os.path.join(OUT, BASE + ".pdf")
PDF6 = os.path.join(OUT, BASE + "_6面一頁.pdf")

MIME = {".svg": "image/svg+xml", ".png": "image/png"}


def data_uri(rel_path):
    full = os.path.join(ROOT, rel_path)
    mime = MIME[os.path.splitext(full)[1].lower()]
    payload = base64.b64encode(open(full, "rb").read()).decode("ascii")
    return "data:%s;base64,%s" % (mime, payload)


def build_single_html():
    """把所有 CSS、JS、圖片內嵌，產出一個可直接雙擊開啟的單檔。"""
    html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    css = open(os.path.join(ROOT, "styles.css"), encoding="utf-8").read()
    js = open(os.path.join(ROOT, "script.js"), encoding="utf-8").read()

    html = html.replace(
        '<link rel="stylesheet" href="styles.css">',
        "<style>\n" + css + "\n</style>",
    )
    html = html.replace(
        '<script src="script.js"></script>',
        "<script>\n" + js + "\n</script>",
    )

    for rel in sorted(set(re.findall(r'assets/[A-Za-z0-9._-]+', html))):
        html = html.replace('"' + rel + '"', '"' + data_uri(rel) + '"')

    open(HTML, "w", encoding="utf-8", newline="\n").write(html)
    leaks = re.findall(r'(?:src|href)="assets/[^"]+"', html)
    if leaks:
        raise SystemExit("仍有未內嵌的資源：" + ", ".join(leaks))


def clean_out():
    """清空成品資料夾，避免舊檔名殘留。"""
    os.makedirs(OUT, exist_ok=True)
    for name in os.listdir(OUT):
        p = os.path.join(OUT, name)
        if os.path.isdir(p):
            shutil.rmtree(p)
        else:
            os.remove(p)


async def print_pdf():
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel="chrome")
        page = await browser.new_page(viewport={"width": 1280, "height": 720})
        await page.goto("file:///" + HTML.replace("\\", "/"))
        await page.wait_for_timeout(1200)
        await page.pdf(path=PDF, width="13.333in", height="7.5in", print_background=True)
        await browser.close()


def make_six_up():
    src = fitz.open(PDF)
    out = fitz.open()

    PW, PH = 841.89, 595.28          # A4 橫式
    COLS, ROWS = 2, 3
    GAP, MARGIN = 12.0, 24.0
    CELL_H = (PH - 2 * MARGIN - (ROWS - 1) * GAP) / ROWS
    CELL_W = CELL_H * 16 / 9
    LEFT = (PW - (COLS * CELL_W + (COLS - 1) * GAP)) / 2
    TOP = (PH - (ROWS * CELL_H + (ROWS - 1) * GAP)) / 2

    for start in range(0, src.page_count, COLS * ROWS):
        sheet = out.new_page(width=PW, height=PH)
        for i in range(COLS * ROWS):
            idx = start + i
            if idx >= src.page_count:
                break
            col, row = i % COLS, i // COLS
            x = LEFT + col * (CELL_W + GAP)
            y = TOP + row * (CELL_H + GAP)
            rect = fitz.Rect(x, y, x + CELL_W, y + CELL_H)
            sheet.show_pdf_page(rect, src, idx)
            sheet.draw_rect(rect, color=(0.85, 0.88, 0.92), width=0.6)

    out.save(PDF6, deflate=True, garbage=3)
    out.close()
    src.close()


def main():
    clean_out()
    build_single_html()
    asyncio.run(print_pdf())
    make_six_up()
    full = fitz.open(PDF).page_count
    six = fitz.open(PDF6).page_count
    print("full pages:", full)
    print("6-up sheets:", six, "(should be", -(-full // 6), ")")
    for f in (HTML, PDF, PDF6):
        print(os.path.basename(f), round(os.path.getsize(f) / 1024 / 1024, 2), "MB")


if __name__ == "__main__":
    main()
