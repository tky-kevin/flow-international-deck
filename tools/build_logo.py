"""Build assets/flow-logo.svg as a true vector logo.

Source: the supplied raster logo. The glass ring and the wave are traced with
subpixel marching squares and converted to cubic Bezier paths; the wordmark is
converted from font outlines to paths. The SVG therefore contains no raster
image and no font dependency, while keeping the original shapes.
"""

import os

import cv2
import numpy as np
from PIL import Image
from skimage import measure
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont, TTCollection

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.expanduser("~"), "Downloads", "images-Photoroom.png")
OUT = os.path.join(ROOT, "assets", "flow-logo.svg")
FONT_CN = r"C:\Windows\Fonts\msjhbd.ttc"
FONT_FLOW = r"C:\Windows\Fonts\GOTHICB.TTF"
FONT_TAG = r"C:\Windows\Fonts\GOTHIC.TTF"


def catmull_rom_path(points, closed=True):
    """Convert a polyline to a smooth cubic Bezier path (Catmull-Rom)."""
    pts = np.asarray(points, dtype=float)
    n = len(pts)
    if n < 3:
        return ""
    if closed:
        idx = lambda i: pts[i % n]
        segments = range(n)
    else:
        idx = lambda i: pts[min(max(i, 0), n - 1)]
        segments = range(n - 1)
    d = ["M%.2f %.2f" % (pts[0][0], pts[0][1])]
    for i in segments:
        p0, p1, p2, p3 = idx(i - 1), idx(i), idx(i + 1), idx(i + 2)
        c1 = p1 + (p2 - p0) / 6.0
        c2 = p2 - (p3 - p1) / 6.0
        d.append("C%.2f %.2f %.2f %.2f %.2f %.2f" % (c1[0], c1[1], c2[0], c2[1], p2[0], p2[1]))
    if closed:
        d.append("Z")
    return "".join(d)


def smooth_closed(points, sigma=2.2, step=1.2):
    """Resample a closed polyline evenly and smooth it periodically."""
    pts = np.asarray(points, dtype=float)
    if np.allclose(pts[0], pts[-1]):
        pts = pts[:-1]
    seg = np.linalg.norm(np.diff(np.vstack([pts, pts[:1]]), axis=0), axis=1)
    total = seg.sum()
    if total <= 0:
        return pts
    cum = np.concatenate([[0.0], np.cumsum(seg)])
    count = max(24, int(round(total / step)))
    target = np.linspace(0, total, count, endpoint=False)
    out = np.column_stack([
        np.interp(target, cum, np.append(pts[:, 0], pts[0, 0])),
        np.interp(target, cum, np.append(pts[:, 1], pts[0, 1])),
    ])
    from scipy.ndimage import gaussian_filter1d
    for axis in (0, 1):
        out[:, axis] = gaussian_filter1d(out[:, axis], sigma=sigma, mode="wrap")
    return out


def trace_component(alpha, label, comp_id, tolerance=1.0):
    """Trace one connected component as subpixel closed contours."""
    mask = np.where(label == comp_id, alpha, 0).astype(np.float64)
    contours = measure.find_contours(mask, level=110.0)
    paths = []
    for c in contours:
        if len(c) < 8:
            continue
        # find_contours returns (row, col)
        pts = np.column_stack([c[:, 1], c[:, 0]])
        pts = measure.approximate_polygon(pts, tolerance=tolerance)
        if len(pts) < 6:
            continue
        pts = smooth_closed(pts)
        paths.append(catmull_rom_path(pts, closed=True))
    return paths


def load_font(path, index=0):
    try:
        return TTCollection(path).fonts[index]
    except Exception:
        return TTFont(path)


def text_block(font, text, tx, ty, tw, th):
    glyphset = font.getGlyphSet()
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    space_g = cmap.get(ord(" "))
    space_adv = hmtx.metrics[space_g][0] if space_g else 0

    glyphs = []
    x = 0.0
    for ch in text:
        gname = cmap.get(ord(ch))
        adv = hmtx.metrics[gname][0] if gname else space_adv
        glyphs.append((ch, gname, x, adv))
        x += adv

    minx, maxx, miny, maxy = 1e9, -1e9, 1e9, -1e9
    for ch, gname, px, adv in glyphs:
        if not gname:
            continue
        bp = BoundsPen(glyphset)
        glyphset[gname].draw(bp)
        if bp.bounds is None:
            continue
        gx0, gy0, gx1, gy1 = bp.bounds
        minx = min(minx, px + gx0)
        maxx = max(maxx, px + gx1)
        miny = min(miny, gy0)
        maxy = max(maxy, gy1)

    s = th / (maxy - miny)
    nat_w = (maxx - minx) * s
    gaps = max(1, len(text) - 1)
    track = (tw - nat_w) / gaps / s

    x = 0.0
    placed = []
    for ch, gname, _, adv in glyphs:
        placed.append((gname, x))
        x += adv + track

    inmin = 1e9
    for gname, px in placed:
        if not gname:
            continue
        bp = BoundsPen(glyphset)
        glyphset[gname].draw(bp)
        if bp.bounds is not None:
            inmin = min(inmin, px + bp.bounds[0])

    pen = SVGPathPen(glyphset)
    tpen = TransformPen(pen, (s, 0, 0, -s, tx - inmin * s, ty + th + s * miny))
    for gname, px in placed:
        if not gname:
            continue
        glyphset[gname].draw(TransformPen(tpen, (1, 0, 0, 1, px, 0)))
    return pen.getCommands()


def main():
    im = Image.open(SRC).convert("RGBA")
    l, t, r, b = im.getbbox()
    im = im.crop((max(0, l - 6), max(0, t - 6), min(im.width, r + 6), min(im.height, b + 6)))
    w, h = im.size
    rgba = np.array(im)
    alpha = rgba[:, :, 3]

    hard = (alpha > 96).astype(np.uint8)
    nlab, lab, stats, _ = cv2.connectedComponentsWithStats(hard, 8)
    ids = list(range(1, nlab))
    glass_id = max(ids, key=lambda i: stats[i, 3] if stats[i, 0] < 260 else -1)
    wave_id = max(
        (i for i in ids if i != glass_id and stats[i, 0] > 20 and stats[i, 1] > 100 and stats[i, 2] < 220),
        key=lambda i: stats[i, 4],
    )

    cup_paths = trace_component(alpha, lab, glass_id, tolerance=1.0)
    cup_paths += trace_component(alpha, lab, wave_id, tolerance=1.0)

    jheng = load_font(FONT_CN)
    gothic_b = load_font(FONT_FLOW)
    gothic = load_font(FONT_TAG)

    d_flow = text_block(gothic_b, "FLOW", 296, 7, 320, 90)
    d_cn = text_block(jheng, "若水國際", 290, 115, 326, 76)
    d_tag = text_block(gothic, "Tech for Good", 296, 209, 315, 35)

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="若水國際 FLOW">
  <defs>
    <linearGradient id="flowBlue" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="{h}">
      <stop offset="0" stop-color="#4ED1E8"/>
      <stop offset="0.12" stop-color="#2BA9DC"/>
      <stop offset="0.32" stop-color="#1668E3"/>
      <stop offset="1" stop-color="#1668E3"/>
    </linearGradient>
  </defs>
  <g fill="url(#flowBlue)" fill-rule="evenodd">
    <path d="{' '.join(cup_paths)}"/>
    <path d="{d_flow}"/>
    <path d="{d_cn}"/>
    <path d="{d_tag}"/>
  </g>
</svg>
'''
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write(svg)
    print("wrote", OUT, os.path.getsize(OUT), "bytes, cup subpaths", len(cup_paths))


if __name__ == "__main__":
    main()
