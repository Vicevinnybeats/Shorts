import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _lib import *  # noqa
import math
# Umbrella ACACIA tree (eclipse episode: crescent light spots under the trees, quiet birds). Trunk splits into three
# leaning branches holding a wide FLAT canopy (underside ~3.7, top ~5.0, ~7.5 across) made of squashed puffs; leaves
# in olive greens. Origin = trunk foot; the canopy is centred over the origin.
def build():
    bark, bark2 = mat("#7a5634"), mat("#5f4128")
    g1, g2, g3 = mat("#7da34a"), mat("#5f8a37"), mat("#93b85a")
    cyl("trunk", 0.26, 2.4, (0, 0, 1.2), bark, verts=10, r2=0.2)
    for i, a in enumerate((0.3, 2.4, 4.4)):
        dx, dy = math.cos(a), math.sin(a)
        cyl(f"branch{i}", 0.15, 1.9, (dx * 0.55, dy * 0.55, 3.05), bark2 if i % 2 else bark, verts=8, r2=0.09,
            rot=(-dy * 0.62, dx * 0.62, 0))
    puffs = [(0, 0, 4.35, 2.4), (2.1, 0.6, 4.2, 1.7), (-2.0, 0.9, 4.25, 1.8), (0.6, -1.9, 4.15, 1.6), (-0.9, -1.6, 4.3, 1.6),
             (1.2, 1.9, 4.3, 1.5), (-1.5, 2.0, 4.15, 1.35), (3.1, -0.8, 4.05, 1.2), (-3.0, -0.6, 4.05, 1.2)]
    for i, (x, y, z, r) in enumerate(puffs):
        ball(f"leaf{i}", r, (x, y, z), (g1, g2, g3)[i % 3], scale=(1.0, 1.0, 0.34), seg=14)
run(build)
