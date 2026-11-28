import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _temple import *  # noqa
import bpy
# Generic sandstone COLONNADE (eclipse episode, desert temple courtyard): a stone platform 17 x 4 (top 0.35), four
# columns along X at -6/-2/+2/+6 (top ~7.75 incl. platform) carrying a lintel beam + cornice (top ~8.7), one broken
# column stump at the +X end (off the platform) and two fallen drum blocks in front. Origin = ground centre, front = +Z
# in three. Our own generic design (no real monument).
def build():
    box("platform", (17.0, 4.0, 0.35), (0, 0, 0.175), mat(SAND2), 0.05)
    box("step", (17.6, 0.7, 0.18), (0, -2.3, 0.09), mat(SAND), 0.04)
    for i, x in enumerate((-6.0, -2.0, 2.0, 6.0)):
        column(x, 0, tag=f"c{i}")
    for o in bpy.context.scene.objects:  # columns were built from z 0: stand them on the platform top
        if o.name.startswith("c") and "_" in o.name:
            o.location.z += 0.35
    lintel(-7.2, 7.2, 0, 7.75, tag="lin")
    column(9.6, 0.4, tag="b0", broken=0.42)
    cyl("drum0", 0.6, 0.7, (3.6, -3.4, 0.6), mat(SAND), rot=(0, 1.5708, 0.4), verts=18)
    cyl("drum1", 0.55, 0.6, (-4.4, -3.1, 0.3), mat(SAND2), verts=18)
run(build)
