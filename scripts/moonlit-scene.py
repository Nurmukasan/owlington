"""Generates the pixel-art moon and branch behind the owl mascot (MoonlitOwl).

Run `python3 scripts/moonlit-scene.py` to rewrite src/components/moonlitScene.data.ts.
Coordinates are in scene pixels, the same size as the owl's. The scene box is
112 x 116 of them, and the scene spills past it (x -14..162, y -20..118) for the moon glow and the branch.
"""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'src/components/moonlitScene.data.ts'


def runs_path(cells):
    """Merge a set of (x, y) cells into one SVG path of horizontal runs."""
    rows = {}
    for x, y in cells:
        rows.setdefault(y, []).append(x)
    parts = []
    for y in sorted(rows):
        xs = sorted(rows[y])
        start = prev = xs[0]
        for x in xs[1:] + [None]:
            if x is not None and x == prev + 1:
                prev = x
                continue
            parts.append(f'M{start} {y}h{prev - start + 1}v1h-{prev - start + 1}z')
            if x is not None:
                start = prev = x
    return ''.join(parts)


def by_color(cells, palette):
    groups = {}
    for p, k in cells.items():
        groups.setdefault(k, set()).add(p)
    return [(palette[k], runs_path(groups[k])) for k in palette if k in groups]


# ------------------------------------------------------------------ moon
CX, CY, R = 56, 47, 47
HALO = '#ffd98a'
halos = []
for rr, alpha in [(R + 3, 0.10), (R + 7, 0.07), (R + 12, 0.05), (R + 18, 0.035)]:
    ring = set()
    for y in range(CY - rr - 1, CY + rr + 2):
        for x in range(CX - rr - 1, CX + rr + 2):
            d2 = (x + 0.5 - CX) ** 2 + (y + 0.5 - CY) ** 2
            # a one-pixel checker dither softens each step of the glow
            if d2 <= (rr - 1) ** 2 or (d2 <= rr * rr and (x + y) % 2):
                ring.add((x, y))
    halos.append((alpha, runs_path(ring)))

MOON = {'L': '#fffaf0', 'M': '#fff1c9', 'S': '#f4e0ad', 'T': '#ead08f', 'c': '#ecd59c', 'C': '#dcc07f'}
moon = {}
for y in range(CY - R, CY + R):
    for x in range(CX - R, CX + R):
        dx, dy = x + 0.5 - CX, y + 0.5 - CY
        if dx * dx + dy * dy > R * R:
            continue
        nx, ny = dx / R, dy / R
        nz = max(0.0, 1 - nx * nx - ny * ny) ** 0.5
        light = -0.42 * nx - 0.5 * ny + 0.76 * nz  # lit from the upper left
        odd = (x + y) % 2
        if light > 0.80:
            k = 'L'
        elif light > 0.76:
            k = 'L' if odd else 'M'
        elif light > 0.45:
            k = 'M'
        elif light > 0.41:
            k = 'S' if odd else 'M'
        elif light > 0.18:
            k = 'S'
        elif light > 0.14:
            k = 'T' if odd else 'S'
        else:
            k = 'T'
        moon[(x, y)] = k
# craters: left/top/width as fractions of the moon's box
for fx, fy, fw in [(0.18, 0.28, 0.15), (0.60, 0.18, 0.09), (0.72, 0.54, 0.12), (0.30, 0.70, 0.06), (0.44, 0.44, 0.05)]:
    d = fw * 2 * R
    ccx, ccy, cr = CX - R + fx * 2 * R + d / 2, CY - R + fy * 2 * R + d / 2, d / 2
    for y in range(int(ccy - cr) - 1, int(ccy + cr) + 2):
        for x in range(int(ccx - cr) - 1, int(ccx + cr) + 2):
            dx, dy = x + 0.5 - ccx, y + 0.5 - ccy
            if (x, y) in moon and dx * dx + dy * dy <= cr * cr:
                moon[(x, y)] = 'C' if (dx + 1.2) ** 2 + (dy + 1.2) ** 2 > cr * cr else 'c'

# ---------------------------------------------------------------- branch
BRANCH = {'o': '#120d1c', 'H': '#6a5784', 'm': '#43335a', 'b': '#2e2139', 'D': '#1f1629',
          'q': '#0c1626', 'r': '#1a3550', 'g': '#24496a', 'G': '#3a729b'}


def top(x):
    return 92 + (162 - x) // 18


def thick(x):
    return 4 + (x + 10) // 44


wood = set()
for x in range(-6, 163):
    for y in range(top(x), top(x) + thick(x)):
        wood.add((x, y))
for x, y0, y1 in [(-7, top(-7) + 1, top(-7) + 3), (-8, top(-8) + 1, top(-8) + 2)]:
    wood.update((x, y) for y in range(y0, y1 + 1))
ty = top(14)
for x, dy in [(14, 0), (13, -1), (12, -2), (12, -3), (11, -4), (10, -5), (10, -6), (9, -7), (8, -8), (8, -9), (7, -10)]:
    wood.update({(x, ty + dy), (x + 1, ty + dy)})
for x, dy in [(122, 0), (123, 1), (124, 2), (125, 2), (126, 3)]:
    y = top(122) + thick(122) - 1 + dy
    wood.update({(x, y), (x, y - 1)})

branch = {}
for x, y in wood:
    if (x, y - 1) not in wood:
        branch[(x, y)] = 'H'  # moonlit top edge
    elif (x, y + 1) not in wood:
        branch[(x, y)] = 'D'
    elif (x, y - 2) not in wood:
        branch[(x, y)] = 'm'
    else:
        branch[(x, y)] = 'b'
rng = random.Random(7)
for x0 in range(-2, 160, 7):
    if thick(x0) < 5:
        continue
    y = top(x0) + 2 + rng.randrange(max(1, thick(x0) - 3))
    for x in range(x0, x0 + rng.choice((2, 3, 4))):
        if branch.get((x, y)) == 'b':
            branch[(x, y)] = 'D'
kx, ky = 96, top(96) + 2
for dx, dy, v in [(0, 0, 'D'), (1, 0, 'D'), (0, 1, 'D'), (1, 1, 'D'), (-1, 0, 'm'), (2, 1, 'm'), (0, -1, 'm'), (1, 2, 'H')]:
    if (kx + dx, ky + dy) in branch:
        branch[(kx + dx, ky + dy)] = v
for x, y in list(branch):
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        if (x + dx, y + dy) not in wood:
            branch.setdefault((x + dx, y + dy), 'o')


def leaf(cx, cy, length, width, angle):
    a = math.radians(angle)
    ca, sa = math.cos(a), math.sin(a)
    cells = {}
    for y in range(int(cy - length - 2), int(cy + length + 3)):
        for x in range(int(cx - length - 2), int(cx + length + 3)):
            dx, dy = x + 0.5 - cx, y + 0.5 - cy
            u, v = dx * ca + dy * sa, -dx * sa + dy * ca
            if abs(u) <= length and abs(v) <= width * (1 - (u / length) ** 2) ** 0.8:
                cells[(x, y)] = 'r' if abs(v) < 0.6 and abs(u) < length - 1.5 else ('G' if v < 0 else 'g')
    branch.update(cells)
    for x, y in cells:
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            branch.setdefault((x + dx, y + dy), 'q')


def leaf_on(bx, by, angle, length, width, stem):
    """Grow a leaf from a point on the wood: a short stalk, then the blade."""
    a = math.radians(angle)
    ca, sa = math.cos(a), math.sin(a)
    for t in range(stem + 1):
        branch[(round(bx + ca * t), round(by + sa * t))] = 'm'
    leaf(bx + ca * (stem + length), by + sa * (stem + length), length, width, angle)


# a terminal leaf on the twig tip and a pair along the twig
leaf_on(7, ty - 11, -105, 5.5, 2.6, 1)
leaf_on(13, ty - 5, -35, 5, 2.4, 1)
leaf_on(9, ty - 7, -160, 4.5, 2.2, 1)
# the end of the bough, and a few along it
leaf_on(-9, top(-8) + 2, 200, 4.5, 2.2, 1)
leaf_on(131, top(131) + thick(131), 75, 5.5, 2.5, 1)
leaf_on(150, top(150) - 1, -55, 5, 2.4, 1)
leaf_on(71, top(71) + thick(71), 105, 4, 2, 1)


def layer(items):
    return '\n'.join(f"  {{ fill: '{fill}', d: '{d}' }}," for fill, d in items)


OUT.write_text(f"""// Generated by scripts/moonlit-scene.py — edit the script, not this file.

export interface PixelLayer {{
  fill: string
  d: string
}}

export const MOON_HALOS: {{ opacity: number; d: string }}[] = [
{chr(10).join(f"  {{ opacity: {a}, d: '{d}' }}," for a, d in halos)}
]

export const MOON_DISC: PixelLayer[] = [
{layer(by_color(moon, MOON))}
]

export const BRANCH: PixelLayer[] = [
{layer(by_color(branch, BRANCH))}
]
""")
print('wrote', OUT, OUT.stat().st_size, 'bytes')
