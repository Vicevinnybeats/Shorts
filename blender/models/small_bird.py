import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _lib import *  # noqa
# Small perching BIRD (sparrow-like, cute; eclipse episode: "many birds go quiet" - they sit still on branches).
# ~0.36 long along +X (beak at +X, tail to -X), origin = feet on the perch; brown back, cream belly, dark eye + glint.
def build():
    brown, brown2, cream, beak = mat("#9a6a3e"), mat("#6e4a2a"), mat("#f1e2c4"), mat("#f2b23e")
    ball("body", 0.13, (0, 0, 0.14), brown, scale=(1.25, 0.95, 0.9))
    ball("belly", 0.1, (0.03, 0, 0.11), cream, scale=(1.1, 0.95, 0.8))
    ball("head", 0.085, (0.13, 0, 0.25), brown)
    ball("cheek", 0.05, (0.16, 0, 0.23), cream, scale=(1, 1.4, 0.8))
    cyl("beak", 0.03, 0.07, (0.24, 0, 0.245), beak, rot=(0, 1.5708, 0), verts=6, r2=0.0)
    for s in (-1, 1):
        ball(f"eye{s}", 0.02, (0.18, s * 0.065, 0.27), mat("ink"))
        ball(f"glint{s}", 0.007, (0.19, s * 0.081, 0.278), mat("white"))
        ball(f"wing{s}", 0.09, (-0.03, s * 0.1, 0.16), brown2, scale=(1.4, 0.35, 0.75))
        cyl(f"leg{s}", 0.012, 0.06, (0.02, s * 0.04, 0.03), beak, verts=5)
    box("tail", (0.16, 0.08, 0.03), (-0.2, 0, 0.17), brown2, 0.01, rot=(0, -0.35, 0))
run(build)
