# Shared builder for the generic sandstone temple pieces (What If / Imagine Live Events #1 eclipse, Luxor desert).
# Our OWN generic design (no copy of a real monument, no carvings of real gods/texts): plinth, banded round shaft with a
# slight taper, flared capital, square abacus block. Blender Z-up; front = -Y (three.js +Z).
from _lib import *  # noqa

SAND, SAND2, SAND3, SHADE = "#e6bd84", "#d4a66b", "#c08f55", "#a9794a"

def column(px, py, h=7.4, r=0.62, tag="c", broken=0.0):
    """one column standing on the floor at (px, py); broken > 0 cuts the shaft at that fraction of its height"""
    s, s2, s3, sh = mat(SAND), mat(SAND2), mat(SAND3), mat(SHADE)
    box(f"{tag}_plinth", (r * 2.6, r * 2.6, 0.32), (px, py, 0.16), s2, 0.04)
    cyl(f"{tag}_base", r * 1.18, 0.3, (px, py, 0.47), s, verts=20, bevel=0.03)
    top = h - 1.25 if broken <= 0 else h * broken
    n = 5
    seg = (top - 0.62) / n
    for i in range(n):
        z0 = 0.62 + i * seg
        rr = r * (1.0 - 0.06 * i / n)
        cyl(f"{tag}_shaft{i}", rr, seg - 0.05, (px, py, z0 + seg / 2), s if i % 2 == 0 else s2, verts=20, r2=rr * 0.985)
        cyl(f"{tag}_band{i}", rr * 1.03, 0.07, (px, py, z0 + seg - 0.02), s3, verts=20)
    if broken > 0:
        box(f"{tag}_chunk", (r * 1.1, r * 0.9, 0.22), (px + 0.1, py, top + 0.08), s2, 0.06, rot=(0.25, 0.15, 0.4))
        return top
    cyl(f"{tag}_neck", r * 0.9, 0.18, (px, py, top + 0.09), s3, verts=20)
    cyl(f"{tag}_cap", r * 0.92, 0.75, (px, py, top + 0.18 + 0.375), s, verts=20, r2=r * 1.45)
    cyl(f"{tag}_caprim", r * 1.47, 0.1, (px, py, top + 0.98), s2, verts=20)
    box(f"{tag}_abacus", (r * 2.2, r * 2.2, 0.36), (px, py, h - 0.16), s, 0.03)
    for k in range(3):  # a few abstract grooves on the capital
        cyl(f"{tag}_groove{k}", r * (1.02 + k * 0.13), 0.035, (px, py, top + 0.32 + k * 0.2), sh, verts=20)
    return h

def lintel(x0, x1, py, z, tag="l", depth=1.4, hgt=0.75):
    s, s2 = mat(SAND), mat(SAND2)
    box(f"{tag}_beam", (x1 - x0, depth, hgt), ((x0 + x1) / 2, py, z + hgt / 2), s2, 0.04)
    box(f"{tag}_cornice", (x1 - x0 + 0.2, depth + 0.2, 0.16), ((x0 + x1) / 2, py, z + hgt + 0.08), s, 0.03)
