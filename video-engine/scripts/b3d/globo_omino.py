"""L'omino del logo in rilievo (bordo bianco, verde smaltato) con il cappellino di Natale, per la palla di neve (Ross 16/12:
«al posto di Daniele metti il logo, solo l'omino che rimbalza leggermente, con un cappellino di Natale sulla testa»).
Rende un ciclo di fotogrammi con trasparenza della «tela» che sta dentro la sfera (stesse luci della scena): l'omino è fermo
(il logo non si deforma e non si ruota), si muove solo la punta del cappello. Il rimbalzo lo fa scripts/globo_omino_frames.py.
Prima: python3 scripts/globo_omino_prep.py.  Uso: blender -b -P scripts/b3d/globo_omino.py -- out/globo/omino_ciclo [--frames 27] [--w 1000] [--samples 128]"""
import bpy, bmesh, math, os, sys
import numpy as np
from mathutils import Vector, Matrix

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A = os.path.join(ROOT, "work", "globo", "assets")
argv = sys.argv[sys.argv.index("--") + 1:]
def opt(k, d=None, f=str):
    return f(argv[argv.index(k) + 1]) if k in argv else d
OUT = argv[0]; NF = opt("--frames", 27, int); W = opt("--w", 1000, int); SAMPLES = opt("--samples", 128, int)
# stesse misure di scripts/b3d/globo.py
R = 0.05; ZC = 0.0847; FLOOR = ZC - 0.026; DY = 0.004
CW, CH = 0.050, 0.070; CZ0 = FLOOR - 0.004; GROUND = FLOOR + opt("--ground", 0.0012, float)      # tela dentro la sfera e linea della neve

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; col = sc.collection
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = SAMPLES; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.01
sc.cycles.use_denoising = False; sc.cycles.max_bounces = 6
sc.render.resolution_x = W; sc.render.resolution_y = int(round(W * CH / CW)); sc.render.resolution_percentage = 100
sc.render.film_transparent = True; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"; sc.render.image_settings.color_depth = "8"
sc.view_settings.view_transform = "Filmic"; sc.view_settings.look = "Medium High Contrast"; sc.render.use_persistent_data = True

w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear()
tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(200))
env = nt.nodes.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(os.path.join(A, "christmas_photo_studio_04_2k.hdr"))
bg = nt.nodes.new("ShaderNodeBackground"); bg.inputs[1].default_value = 0.35; wo = nt.nodes.new("ShaderNodeOutputWorld")
nt.links.new(tc.outputs["Generated"], mp.inputs[0]); nt.links.new(mp.outputs[0], env.inputs[0]); nt.links.new(env.outputs[0], bg.inputs[0]); nt.links.new(bg.outputs[0], wo.inputs[0])
def area(name, loc, target, energy, size, color):
    d = bpy.data.lights.new(name, "AREA"); d.energy = energy; d.size = size; d.color = color
    o = bpy.data.objects.new(name, d); col.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
area("lampada", (0.42, -0.30, 0.42), (0, 0, ZC), 9.0, 0.22, (1.0, 0.80, 0.58))
area("controluce", (-0.35, 0.40, 0.30), (0, 0, ZC), 3.0, 0.15, (0.62, 0.78, 1.0))
area("alto", (0.0, -0.05, 0.50), (0, 0, ZC), 2.0, 0.30, (0.85, 0.92, 1.0))

def principled(name, color, rough=0.5, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough
    for k, v in kw.items(): b.inputs[k].default_value = v
    return m

# ---------- omino in rilievo ----------
d = np.load(os.path.join(ROOT, "work", "globo", "omino.npz")); hgt, colr, mask, px = d["hgt"], d["col"], d["mask"], float(d["px"])
hd = d["head"]; foot = d["foot"]; bb = d["bbox"]; XC = (bb[0] + bb[1]) / 2; XOFF = opt("--xoff", -0.0025, float)
def wx(j): return (j - XC) * px + XOFF
def wz(i): return GROUND + (foot[1] - i) * px
H, Wg = mask.shape; idx = -np.ones((H, Wg), np.int64); ii, jj = np.nonzero(mask); idx[ii, jj] = np.arange(len(ii))
verts = np.stack([wx(jj), DY - hgt[ii, jj], wz(ii)], 1)
q = mask[:-1, :-1] & mask[1:, :-1] & mask[1:, 1:] & mask[:-1, 1:]; qi, qj = np.nonzero(q)
faces = np.stack([idx[qi, qj], idx[qi + 1, qj], idx[qi + 1, qj + 1], idx[qi, qj + 1]], 1)
me = bpy.data.meshes.new("omino"); me.from_pydata(verts.tolist(), [], faces.tolist()); me.update()
ca = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT"); ca.data.foreach_set("color", np.concatenate([colr[ii, jj], np.ones((len(ii), 1), np.float32)], 1).ravel())
for p in me.polygons: p.use_smooth = True
om = bpy.data.objects.new("omino", me); col.objects.link(om)
m = principled("smalto", (0.3, 0.5, 0.2), 0.30, **{"Coat Weight": 0.6, "Coat Roughness": 0.06}); nt = m.node_tree
at = nt.nodes.new("ShaderNodeAttribute"); at.attribute_name = "Col"; nt.links.new(at.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"]); me.materials.append(m)

# ---------- cappellino di Natale sulla testa (l'alluce) ----------
hx, hz = wx(hd[0]), wz(hd[1]); a_m, b_m = hd[2] * px, hd[3] * px; ax = Vector((hd[4], 0, hd[5])).normalized(); th = math.atan2(ax.x, ax.z)
HY = DY - 0.0011                                                 # a metà spessore dell'omino
cb = Vector((hx, HY, hz)) + ax * (0.58 * b_m); rb = a_m * 0.88
feltro = principled("feltro", (0.36, 0.004, 0.008), 0.8, **{"Sheen Weight": 0.08, "Sheen Roughness": 0.5})
nz = feltro.node_tree.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 5000; bp = feltro.node_tree.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.35; bp.inputs["Distance"].default_value = 0.0001
feltro.node_tree.links.new(nz.outputs["Fac"], bp.inputs["Height"]); feltro.node_tree.links.new(bp.outputs[0], feltro.node_tree.nodes["Principled BSDF"].inputs["Normal"])
pelo = principled("pelo", (0.93, 0.93, 0.90), 1.0, **{"Sheen Weight": 1.0, "Subsurface Weight": 0.4, "Subsurface Scale": 0.0006})
pelo.node_tree.nodes["Principled BSDF"].inputs["Subsurface Radius"].default_value = (1, 1, 1)
ftex = bpy.data.textures.new("pelo", "CLOUDS"); ftex.noise_scale = 0.00035; ftex.noise_depth = 2
def fuzzy(o, strength):
    for p in o.data.polygons: p.use_smooth = True
    s = o.modifiers.new("s", "SUBSURF"); s.levels = 1; s.render_levels = 2
    dm = o.modifiers.new("d", "DISPLACE"); dm.texture = ftex; dm.strength = strength; dm.mid_level = 0.5; dm.texture_coords = "GLOBAL"
    o.data.materials.append(pelo)
bpy.ops.mesh.primitive_torus_add(major_radius=rb, minor_radius=0.00078, major_segments=72, minor_segments=20, location=cb)
brim = bpy.context.object; brim.rotation_euler = (Matrix.Rotation(th, 4, "Y") @ Matrix.Rotation(math.radians(16), 4, "X")).to_euler(); fuzzy(brim, 0.0007)

def hat(bend):
    """Cono del cappello piegato di lato (la punta ricade a destra) e pompon: `bend` è la piega totale in radianti."""
    L = 0.0128; NR, NS = 44, 36; bm = bmesh.new(); rings = []; p = Vector((cb.x, cb.z)); ds = L / NR
    for k in range(NR + 1):
        s = k / NR; ph = th + bend * s ** 1.35; r = rb * 0.97 * (1 - s) ** 0.8 + 0.00045
        n = Vector((math.cos(ph), -math.sin(ph)))
        rings.append([bm.verts.new((p.x + r * math.cos(2 * math.pi * q / NS) * n.x, HY + r * math.sin(2 * math.pi * q / NS), p.y + r * math.cos(2 * math.pi * q / NS) * n.y)) for q in range(NS)])
        p = p + Vector((math.sin(ph), math.cos(ph))) * ds
    for a, b in zip(rings, rings[1:]):
        for q in range(NS): bm.faces.new((a[q], a[(q + 1) % NS], b[(q + 1) % NS], b[q]))
    bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("cono"); bm.to_mesh(mesh); bm.free(); o = bpy.data.objects.new("cono", mesh); col.objects.link(o)
    for f in mesh.polygons: f.use_smooth = True
    mesh.materials.append(feltro)
    ph = th + bend; tip = Vector((p.x + math.sin(ph) * 0.0006, HY, p.y + math.cos(ph) * 0.0006))
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=0.00135, location=tip); pom = bpy.context.object; fuzzy(pom, 0.0008)
    return [o, pom]

cam_d = bpy.data.cameras.new("cam"); cam_d.type = "ORTHO"; cam_d.ortho_scale = CH
cam = bpy.data.objects.new("cam", cam_d); col.objects.link(cam); sc.camera = cam; cam.location = (0, -0.3, CZ0 + CH / 2); cam.rotation_euler = (math.radians(90), 0, 0)
os.makedirs(OUT, exist_ok=True)
for f in range(NF):
    objs = hat(math.radians(112 + 13 * math.sin(2 * math.pi * f / NF - 1.1)))
    sc.render.filepath = os.path.join(OUT, f"o{f:03d}.png"); bpy.ops.render.render(write_still=True)
    for o in objs:
        mesh = o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(mesh)
    print("OMINO", f + 1, NF, flush=True)
