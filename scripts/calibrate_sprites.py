#!/usr/bin/env python3
"""
Smart 4x2 sprite sheet calibrator:
- Auto-detects actual panel divider lines (handles non-uniform AI panel widths!)
- Strips divider lines and chroma-key backgrounds cleanly with despill
- Drops stray edge-bleed fragments from neighboring panels
- Aligns every character frame to exact horizontal center + foot baseline (94%)
- Outputs crisp transparent RGBA WebP sprite sheets + src/data/spriteAtlas.json
"""
import json
import os
from collections import deque
from PIL import Image

ARTIFACT_DIR = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/584151bb-c9d3-4dc4-8a8a-04508b67c66a"
AION_SRC = os.path.join(ARTIFACT_DIR, "scratch/refs/yksmania/public/assets/aion-cartoon.png")
OUT_SPRITES_DIR = "/home/antigravity/kaansavukduran/yksmaniaabsurd/public/sprites"
OUT_ART_DIR = "/home/antigravity/kaansavukduran/yksmaniaabsurd/public/art"
OUT_ATLAS_JSON = "/home/antigravity/kaansavukduran/yksmaniaabsurd/src/data/spriteAtlas.json"

CELL_W = 256
CELL_H = 320
COLS = 4
ROWS = 2
FOOT_BASELINE_RATIO = 0.94


def find_latest_artifact(prefix: str) -> str:
    matches = [
        f for f in os.listdir(ARTIFACT_DIR)
        if f.startswith(prefix + "_") and f.endswith((".jpg", ".png", ".webp"))
    ]
    if not matches:
        raise FileNotFoundError(f"Missing artifact for {prefix}")
    matches.sort()
    return os.path.join(ARTIFACT_DIR, matches[-1])


def is_bg_pixel(r: int, g: int, b: int, key: str, tol: int = 42) -> bool:
    if key == "magenta":
        return (r > 150 and b > 135 and g < 140 and (r - g) > tol and (b - g) > tol) or (
            abs(r - 255) + abs(g - 0) + abs(b - 255) < 195
        )
    if key == "green":
        return (g > 145 and r < 145 and b < 145 and (g - r) > tol and (g - b) > tol) or (
            abs(r - 0) + abs(g - 255) + abs(b - 0) < 200
        )
    return False


def is_dark_line(r: int, g: int, b: int) -> bool:
    return r < 75 and g < 75 and b < 75


def find_horizontal_split(img: Image.Image, key: str) -> int:
    w, h = img.size
    px = img.load()
    y_min = int(h * 0.42)
    y_max = int(h * 0.58)
    best_y = h // 2
    best_score = -1e9
    for y in range(y_min, y_max):
        dark_cnt = 0
        bg_cnt = 0
        for x in range(0, w, 3):
            r, g, b, _ = px[x, y]
            if is_dark_line(r, g, b):
                dark_cnt += 1
            elif is_bg_pixel(r, g, b, key, 40):
                bg_cnt += 1
        total = max(1, w // 3)
        # Prefer strong continuous dark divider line OR pure background gap
        score = (dark_cnt / total) * 3.0 + (bg_cnt / total) * 1.4 - abs(y - h / 2) / h * 0.3
        if score > best_score:
            best_score = score
            best_y = y
    return best_y


def find_vertical_splits(img: Image.Image, y0: int, y1: int, key: str) -> list[int]:
    w, _ = img.size
    px = img.load()
    splits = [0]
    for i in range(1, COLS):
        expected = int(round(w * i / COLS))
        x_min = max(10, expected - int(w * 0.11))
        x_max = min(w - 10, expected + int(w * 0.11))
        best_x = expected
        best_score = -1e9
        for x in range(x_min, x_max):
            dark_cnt = 0
            bg_cnt = 0
            samples = 0
            for y in range(y0 + 12, y1 - 12, 3):
                r, g, b, _ = px[x, y]
                samples += 1
                if is_dark_line(r, g, b):
                    dark_cnt += 1
                elif is_bg_pixel(r, g, b, key, 40):
                    bg_cnt += 1
            if samples == 0:
                continue
            dark_ratio = dark_cnt / samples
            bg_ratio = bg_cnt / samples
            # Strong divider line wins heavily; otherwise cleanest chroma valley wins
            score = (dark_ratio * 4.0 if dark_ratio > 0.65 else 0.0) + bg_ratio * 1.8 - abs(x - expected) / w * 0.4
            if score > best_score:
                best_score = score
                best_x = x
        splits.append(best_x)
    splits.append(w)
    return splits


def clean_cell(cell_img: Image.Image, key: str) -> Image.Image:
    rgba = cell_img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    # Erase outer 6px frame borders (removes residual black panel divider strokes)
    border_pad = 6
    for y in range(h):
        for x in range(w):
            if x < border_pad or x >= w - border_pad or y < border_pad or y >= h - border_pad:
                r, g, b, _ = px[x, y]
                if is_dark_line(r, g, b) or is_bg_pixel(r, g, b, key, 35):
                    px[x, y] = (0, 0, 0, 0)

    # Flood fill background from entire outer rim
    visited = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        for y in (0, 1, h - 2, h - 1):
            if not visited[y][x]:
                r, g, b, a = px[x, y]
                if a == 0 or is_bg_pixel(r, g, b, key, 36):
                    px[x, y] = (0, 0, 0, 0)
                    visited[y][x] = True
                    q.append((x, y))
    for y in range(h):
        for x in (0, 1, w - 2, w - 1):
            if not visited[y][x]:
                r, g, b, a = px[x, y]
                if a == 0 or is_bg_pixel(r, g, b, key, 36):
                    px[x, y] = (0, 0, 0, 0)
                    visited[y][x] = True
                    q.append((x, y))

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx]:
                r, g, b, a = px[nx, ny]
                if a == 0 or is_bg_pixel(r, g, b, key, 36):
                    visited[ny][nx] = True
                    px[nx, ny] = (0, 0, 0, 0)
                    q.append((nx, ny))

    # Remove enclosed chroma pockets
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 0 and is_bg_pixel(r, g, b, key, 65):
                px[x, y] = (0, 0, 0, 0)

    # Connected component cleanup: remove tiny stray border fragments / thin edge lines
    comp_id = [[-1] * w for _ in range(h)]
    comps = []
    for y in range(h):
        for x in range(w):
            if px[x, y][3] > 20 and comp_id[y][x] == -1:
                cid = len(comps)
                cq = deque([(x, y)])
                comp_id[y][x] = cid
                pixels = []
                min_x = max_x = x
                min_y = max_y = y
                while cq:
                    cx, cy = cq.popleft()
                    pixels.append((cx, cy))
                    if cx < min_x: min_x = cx
                    if cx > max_x: max_x = cx
                    if cy < min_y: min_y = cy
                    if cy > max_y: max_y = cy
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < w and 0 <= ny < h and comp_id[ny][nx] == -1 and px[nx, ny][3] > 20:
                            comp_id[ny][nx] = cid
                            cq.append((nx, ny))
                comps.append((pixels, min_x, min_y, max_x, max_y))

    if comps:
        largest = max(len(c[0]) for c in comps)
        for pixels, min_x, min_y, max_x, max_y in comps:
            area = len(pixels)
            bw = max_x - min_x + 1
            bh = max_y - min_y + 1
            touches_edge = min_x <= 7 or max_x >= w - 8 or min_y <= 7 or max_y >= h - 8
            is_thin_line = (bw <= 6 and bh > 20) or (bh <= 6 and bw > 20)
            # Drop stray fragments touching panel edges or thin divider remnants
            if is_thin_line or (touches_edge and area < largest * 0.14) or area < 18:
                for cx, cy in pixels:
                    px[cx, cy] = (0, 0, 0, 0)

    # Despill edges adjacent to transparency
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if (
                px[x - 1, y][3] == 0
                or px[x + 1, y][3] == 0
                or px[x, y - 1][3] == 0
                or px[x, y + 1][3] == 0
            ):
                if key == "magenta" and r > g + 22 and b > g + 22:
                    if ((r + b) // 2) - g > 58:
                        px[x, y] = (0, 0, 0, 0)
                    else:
                        px[x, y] = (min(r, g + 14), g, min(b, g + 14), int(a * 0.72))
                elif key == "green" and g > r + 22 and g > b + 22:
                    if g - ((r + b) // 2) > 58:
                        px[x, y] = (0, 0, 0, 0)
                    else:
                        px[x, y] = (r, min(g, max(r, b) + 14), b, int(a * 0.72))

    return rgba


def align_and_pack_sheet(src_path: str, out_path: str, key: str | None) -> dict:
    img = Image.open(src_path).convert("RGBA")
    sw, sh = img.size

    if key is None:
        y_splits = [0, sh // 2, sh]
        row_x_splits = [
            [int(round(c * sw / COLS)) for c in range(COLS + 1)],
            [int(round(c * sw / COLS)) for c in range(COLS + 1)],
        ]
    else:
        mid_y = find_horizontal_split(img, key)
        y_splits = [0, mid_y, sh]
        row_x_splits = [
            find_vertical_splits(img, y_splits[0], y_splits[1], key),
            find_vertical_splits(img, y_splits[1], y_splits[2], key),
        ]

    cleaned_cells = []
    bboxes = []
    for row in range(ROWS):
        y0, y1 = y_splits[row], y_splits[row + 1]
        xs = row_x_splits[row]
        for col in range(COLS):
            x0, x1 = xs[col], xs[col + 1]
            crop = img.crop((x0, y0, x1, y1))
            if key is not None:
                crop = clean_cell(crop, key)
            bbox = crop.getbbox()
            cleaned_cells.append(crop)
            bboxes.append(bbox)

    max_h = max((b[3] - b[1]) for b in bboxes if b)
    max_w = max((b[2] - b[0]) for b in bboxes if b)
    target_h = int(CELL_H * 0.88)
    target_w = int(CELL_W * 0.90)
    scale = min(target_h / max(1, max_h), target_w / max(1, max_w))

    sheet = Image.new("RGBA", (CELL_W * COLS, CELL_H * ROWS), (0, 0, 0, 0))
    frame_meta = []

    for idx, (crop, bbox) in enumerate(zip(cleaned_cells, bboxes)):
        row = idx // COLS
        col = idx % COLS
        if not bbox:
            frame_meta.append({"index": idx, "col": col, "row": row, "coverage": 0.0, "baselineY": FOOT_BASELINE_RATIO})
            continue
        trimmed = crop.crop(bbox)
        nw = max(1, int(round(trimmed.width * scale)))
        nh = max(1, int(round(trimmed.height * scale)))
        resized = trimmed.resize((nw, nh), Image.Resampling.LANCZOS)

        dest_x = col * CELL_W + (CELL_W - nw) // 2
        dest_y = row * CELL_H + int(round(CELL_H * FOOT_BASELINE_RATIO)) - nh
        if dest_y < row * CELL_H + 4:
            dest_y = row * CELL_H + 4

        sheet.alpha_composite(resized, (dest_x, dest_y))
        alpha_bytes = resized.getchannel("A").tobytes()
        opaque = sum(1 for v in alpha_bytes if v > 128)
        coverage = round(opaque / (CELL_W * CELL_H), 4)
        frame_meta.append({
            "index": idx,
            "col": col,
            "row": row,
            "coverage": coverage,
            "baselineY": FOOT_BASELINE_RATIO,
        })

    sheet.save(out_path, "WEBP", quality=88, method=6)
    return {
        "cols": COLS,
        "rows": ROWS,
        "cellWidth": CELL_W,
        "cellHeight": CELL_H,
        "sheetWidth": CELL_W * COLS,
        "sheetHeight": CELL_H * ROWS,
        "footBaselinePct": FOOT_BASELINE_RATIO,
        "frames": frame_meta,
    }


def main():
    os.makedirs(OUT_SPRITES_DIR, exist_ok=True)
    os.makedirs(OUT_ART_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(OUT_ATLAS_JSON), exist_ok=True)

    hero_src = find_latest_artifact("hero_cover")
    hero = Image.open(hero_src).convert("RGB")
    hero.thumbnail((1280, 720), Image.Resampling.LANCZOS)
    hero.save(os.path.join(OUT_ART_DIR, "hero_cover.webp"), "WEBP", quality=86, method=6)

    specs = [
        ("aion", AION_SRC, None),
        ("student", find_latest_artifact("student_sheet"), "magenta"),
        ("sensei_bio", find_latest_artifact("sensei_bio_sheet"), "magenta"),
        ("sensei_phys", find_latest_artifact("sensei_phys_sheet"), "magenta"),
        ("sensei_chem", find_latest_artifact("sensei_chem_sheet"), "magenta"),
        ("sensei_math", find_latest_artifact("sensei_math_sheet"), "magenta"),
        ("sensei_turk", find_latest_artifact("sensei_turk_sheet"), "magenta"),
        ("sensei_soc", find_latest_artifact("sensei_soc_sheet"), "magenta"),
        ("boss_bossik", find_latest_artifact("boss_bossik_sheet"), "green"),
        ("boss_omega", find_latest_artifact("boss_omega_sheet"), "green"),
    ]

    atlas = {}
    for sprite_id, src_path, key in specs:
        out_path = os.path.join(OUT_SPRITES_DIR, f"{sprite_id}.webp")
        info = align_and_pack_sheet(src_path, out_path, key)
        info["src"] = f"./sprites/{sprite_id}.webp"
        atlas[sprite_id] = info
        size_kb = os.path.getsize(out_path) / 1024
        print(f"OK {sprite_id}: {size_kb:.1f} KB, coverages={[f['coverage'] for f in info['frames']]}")

    with open(OUT_ATLAS_JSON, "w", encoding="utf-8") as f:
        json.dump(atlas, f, indent=2, ensure_ascii=False)
    print(f"Wrote {OUT_ATLAS_JSON} ({len(atlas)} calibrated 4x2 sprite sheets)")


if __name__ == "__main__":
    main()
