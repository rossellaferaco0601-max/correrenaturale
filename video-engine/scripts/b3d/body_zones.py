"""Sagoma 3D del corpo con le zone muscolari che si accendono (N7, 16/12): un giro completo, un fotogramma ogni PASSO gradi.
Per ogni angolo: corpo_AAA.png (figura in creta scura, luce di taglio) + una png trasparente per zona (solo la zona, già nascosta dove il corpo la copre):
il movimento (giro, zona accesa) lo decide Remotion. Fotogrammi già presenti non vengono rifatti.
Uso: blender -b -P scripts/b3d/body_zones.py -- public/cn/props/corpo [passo=6] [--still gradi]"""
import bpy, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
import mh, runner, poses

A = args(); out = A[0]; step = int(A[1]) if len(A) > 1 and A[1].isdigit() else 6
still = int(A[A.index("--still") + 1]) if "--still" in A else None
sc = reset(res=900, samples=int(os.environ.get("B3D_SAMPLES", 48)))
sc.render.resolution_x, sc.render.resolution_y = 760, 1140
sc.world.node_tree.nodes["Background"].inputs[1].default_value = 0.2
r = runner.build(); arm = r["arm"]; suit = bpy.data.objects["tuta"]

# zone (coordinate a riposo: Z in alto, davanti = -Y; anca 0,11 · ginocchio -0,31 · caviglia -0,75 · vita 0,2 · collo 0,69)
ZONE = {
    "fianchi": lambda c: abs(c.x) > 0.1 and ((c.z - 0.085) / 0.12) ** 2 + (c.y / 0.15) ** 2 < 1,
    "polpacci": lambda c: -0.67 < c.z < -0.34 and c.y > -0.012,
    "glutei": lambda c: c.y > 0.005 and ((abs(c.x) - 0.08) / 0.105) ** 2 + ((c.z - 0.105) / 0.115) ** 2 < 1,
    "gambe": lambda c: -0.73 < c.z < 0.0,
    "addominali": lambda c: c.y < -0.06 and (c.x / 0.118) ** 2 + ((c.z - 0.3) / 0.15) ** 2 < 1,
    "schiena": lambda c: c.y > 0.02 and (c.x / 0.175) ** 2 + ((c.z - 0.41) / 0.245) ** 2 < 1,
    "alto": lambda c: (0.44 < c.z < 0.69) or (abs(c.x) > 0.2 and c.z > 0.2),
}
glow = bpy.data.materials.new("zona"); glow.use_nodes = True
nt = glow.node_tree; nt.nodes.clear()
# luce «da scanner»: più chiara sui bordi della forma che al centro, così il volume del muscolo si legge (non una macchia piatta)
em = nt.nodes.new("ShaderNodeEmission"); em.inputs[0].default_value = (0.30, 1.0, 0.0, 1)
lw = nt.nodes.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = 0.42
mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs[1].default_value = 0.0; mr.inputs[2].default_value = 1.0; mr.inputs[3].default_value = 0.42; mr.inputs[4].default_value = 1.5
nt.links.new(lw.outputs["Facing"], mr.inputs[0]); nt.links.new(mr.outputs[0], em.inputs[1])
o = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(em.outputs[0], o.inputs[0])
zones = {}
for n, keep in ZONE.items():
    z = mh.part(suit, "zona_" + n, keep); z.data.materials.clear(); z.data.materials.append(glow); mh.thicken(z, 0.009, sub=2)
    z.hide_render = True; zones[n] = z
for ob in bpy.data.objects:
    for m in ob.modifiers: m.show_viewport = False

# figura in creta scura, tutta dello stesso materiale: una sagoma, non una persona
clay = mat("creta", (0.03, 0.045, 0.035), rough=0.55)
figure = [ob for ob in bpy.data.objects if ob.type == "MESH" and not ob.hide_render and ob.name not in [z.name for z in zones.values()]]
for ob in figure:
    for i in range(len(ob.data.materials)): ob.data.materials[i] = clay

poses.run(arm, 0.2, 0.85, lean=5)

rig = bpy.data.objects.new("giro", None); sc.collection.objects.link(rig)
# figura scura: poca luce davanti, due luci di taglio da dietro che disegnano il contorno (una sagoma, non un manichino illuminato)
key = light("key", (-2.0, -3.2, 2.0), 130, 2.6, (0.9, 1.0, 0.9)); fill = light("fill", (2.6, -2.4, 0.6), 45, 3.0, (0.86, 1.0, 0.9))
rim = light("rim", (1.6, 2.6, 1.6), 1500, 1.2, (0.72, 1.0, 0.62)); rim2 = light("rim2", (-1.9, 2.3, 0.9), 1200, 1.2, (0.83, 1.0, 0.73))
for l in (key, fill, rim, rim2): look_at(l, (0, 0, 0.1))
cam = camera((0, -4.0, 0.3), (0, 0, 0.075), lens=70)
for ob in (key, fill, rim, rim2, cam): ob.parent = rig

os.makedirs(out, exist_ok=True)
angles = [still] if still is not None else list(range(0, 360, step))
full = sc.cycles.samples
for a in angles:
    rig.rotation_euler = (0, 0, math.radians(a)); bpy.context.view_layer.update()
    p = os.path.join(out, "corpo_%03d.png" % a)
    if not os.path.exists(p):
        for ob in figure: ob.is_holdout = False
        for z in zones.values(): z.hide_render = True
        sc.cycles.samples = full; render(p)
    for ob in figure: ob.is_holdout = True
    sc.cycles.samples = 12
    for n, z in zones.items():
        p = os.path.join(out, "%s_%03d.png" % (n, a))
        if os.path.exists(p): continue
        for q in zones.values(): q.hide_render = q is not z
        render(p)
    print("fatto", a, flush=True)
