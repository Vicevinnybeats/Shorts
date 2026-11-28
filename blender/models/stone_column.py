import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _temple import *  # noqa
# ONE generic sandstone temple column (eclipse episode): plinth, banded shaft, flared capital, abacus; top ~7.4.
# Origin = floor centre. Shared builder blender/models/_temple.py (our own design, no real monument).
def build():
    column(0, 0)
run(build)
