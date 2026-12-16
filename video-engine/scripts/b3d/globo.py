"""Palla di neve realistica con Daniele VERO dentro (Ross 16/12: «riesci a farlo realistico?»).
Vetro, legno, abeti e luce sono veri (Poly Haven CC0, in work/globo/assets: si riscaricano con scripts/b3d/globo_fetch.py);
Daniele è una ripresa o una foto scontornata (PNG/sequenza con trasparenza) messa su un piano dentro la sfera.
Uso:  blender -b -P scripts/b3d/globo.py -- out.png [--w 720] [--samples 300] [--img work/globo/assets/daniele_cut.png]
      [--shell] (vetro vuoto invece che pieno di liquido)  [--seed 3]"""
import bpy, bmesh, math, os, sys, random
from mathutils import Vector, Matrix, noise

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A = os.path.join(ROOT, "work", "globo", "assets")
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
def opt(k, d=None, f=str):
    return f(argv[argv.index(k) + 1]) if k in argv else d
OUT = argv[0] if argv and not argv[0].startswith("--") else os.path.join(ROOT, "out", "globo", "prova.png")
W = opt("--w", 720, int); SAMPLES = opt("--samples", 300, int); IMG = opt("--img", os.path.join(A, "daniele_cut.png"))
SHELL = "--shell" in argv; random.seed(opt("--seed", 3, int))
LOGO = os.path.join(ROOT, "public", "brand", "logo-cn-orizzontale-bianco.png")

R = 0.05                      # raggio del vetro (metri veri: la sfocatura dello sfondo dipende dalle misure)
ZC = 0.0847                   # centro della sfera sopra la mensola
FLOOR = ZC - 0.026            # piano della neve dentro la sfera
RI = R - 0.0016               # raggio interno

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = SAMPLES
sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.012
try:
    sc.cycles.use_denoising = bool(bpy.app.build_options.openimagedenoise)
except Exception:
    sc.cycles.use_denoising = False
sc.cycles.max_bounces = 14; sc.cycles.transmission_bounces = 14; sc.cycles.glossy_bounces = 8; sc.cycles.diffuse_bounces = 3
sc.cycles.transparent_max_bounces = 16; sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
sc.cycles.sample_clamp_indirect = 6.0
sc.render.resolution_x = W; sc.render.resolution_y = W * 16 // 9; sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = "PNG"; sc.render.film_transparent = False
sc.view_settings.view_transform = "Filmic"; sc.view_settings.look = "Medium High Contrast"
col = sc.collection

def new_obj(name, me):
    o = bpy.data.objects.new(name, me); col.objects.link(o); return o

def smooth(o, angle=40):
    for p in o.data.polygons: p.use_smooth = True
    o.data.use_auto_smooth = True; o.data.auto_smooth_angle = math.radians(angle)

def lathe(name, prof, seg=128, cap_bottom=True, cap_top=True):
    bm = bmesh.new(); rings = []
    for r, z in prof:
        rings.append([bm.verts.new((r * math.cos(2 * math.pi * i / seg), r * math.sin(2 * math.pi * i / seg), z)) for i in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg):
            bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
    if cap_bottom: bm.faces.new(list(reversed(rings[0])))
    if cap_top: bm.faces.new(rings[-1])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = new_obj(name, me); smooth(o); return o

def principled(name, color, rough=0.5, metal=0.0, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    for k, v in kw.items(): b.inputs[k].default_value = v
    return m

def emission(name, color, strength):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    e = nt.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (*color, 1); e.inputs[1].default_value = strength
    o = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(e.outputs[0], o.inputs[0]); return m

# ---------- luce d'ambiente vera (interno natalizio), non visibile alla camera ----------
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear()
tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(opt("--hdri-rot", 200.0, float)))
env = nt.nodes.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(os.path.join(A, opt("--hdri", "christmas_photo_studio_04") + "_2k.hdr"))
bg = nt.nodes.new("ShaderNodeBackground"); bg.inputs[1].default_value = opt("--hdri-str", 0.35, float)
bg2 = nt.nodes.new("ShaderNodeBackground"); bg2.inputs[0].default_value = (0.01, 0.014, 0.012, 1)
lp = nt.nodes.new("ShaderNodeLightPath"); mix = nt.nodes.new("ShaderNodeMixShader"); wo = nt.nodes.new("ShaderNodeOutputWorld")
nt.links.new(tc.outputs["Generated"], mp.inputs[0]); nt.links.new(mp.outputs[0], env.inputs[0]); nt.links.new(env.outputs[0], bg.inputs[0])
nt.links.new(lp.outputs["Is Camera Ray"], mix.inputs[0]); nt.links.new(bg.outputs[0], mix.inputs[1]); nt.links.new(bg2.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], wo.inputs[0])

# ---------- mensola di legno vero ----------
def wood_mat():
    m = bpy.data.materials.new("legno"); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1.6, 1.6, 1.6); mp.inputs["Rotation"].default_value = (0, 0, math.radians(90))
    nt.links.new(tc.outputs["UV"], mp.inputs[0])
    def tex(f, cs):
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(os.path.join(A, f)); t.image.colorspace_settings.name = cs; nt.links.new(mp.outputs[0], t.inputs[0]); return t
    d = tex("dark_wood_diff.jpg", "sRGB"); r = tex("dark_wood_rough.jpg", "Non-Color"); n = tex("dark_wood_nor.jpg", "Non-Color")
    hsv = nt.nodes.new("ShaderNodeHueSaturation"); hsv.inputs["Value"].default_value = 0.5; nt.links.new(d.outputs[0], hsv.inputs["Color"])
    nm = nt.nodes.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = 0.8; nt.links.new(n.outputs[0], nm.inputs["Color"])
    ramp = nt.nodes.new("ShaderNodeMapRange"); ramp.inputs["To Min"].default_value = 0.22; ramp.inputs["To Max"].default_value = 0.6; nt.links.new(r.outputs[0], ramp.inputs[0])
    nt.links.new(hsv.outputs[0], b.inputs["Base Color"]); nt.links.new(ramp.outputs[0], b.inputs["Roughness"]); nt.links.new(nm.outputs[0], b.inputs["Normal"])
    return m
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0.45, 0)); table = bpy.context.object; table.scale = (1.6, 1.6, 1); table.data.materials.append(wood_mat())

# ---------- parete scura, lucine e albero sfocati sullo sfondo ----------
bpy.ops.mesh.primitive_plane_add(size=4, location=(0, 1.25, 1.0), rotation=(math.radians(90), 0, 0)); wall = bpy.context.object
wall.data.materials.append(principled("parete", (0.006, 0.014, 0.012), 0.9))
warm = emission("lucina", (1.0, 0.66, 0.30), 7); warm2 = emission("lucina2", (1.0, 0.80, 0.52), 6)
bm = bmesh.new()
def bulb(p, r):
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r, matrix=Matrix.Translation(p))
for k, (x0, x1, zt, sag, y) in enumerate([(-0.26, 0.22, 0.50, 0.07, 1.12), (-0.24, 0.26, 0.37, 0.06, 1.05), (-0.26, 0.02, 0.25, 0.05, 0.98)]):
    n = 13
    for i in range(n):
        t = i / (n - 1); x = x0 + (x1 - x0) * t
        bulb((x + random.uniform(-0.008, 0.008), y, zt - sag * 4 * t * (1 - t) + random.uniform(-0.006, 0.006)), random.uniform(0.0035, 0.005))
me = bpy.data.meshes.new("lucine"); bm.to_mesh(me); bm.free(); o = new_obj("lucine", me); o.data.materials.append(warm)

# ---------- abete vero (Poly Haven) ----------
def load_fir():
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(A, "fir_sapling_medium", "fir_sapling_medium.gltf"))
    objs = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    fir = bpy.context.view_layer.objects.active
    fir.parent = None; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for o in list(bpy.data.objects):
        if o not in before and o is not fir: bpy.data.objects.remove(o)
    bb = [fir.matrix_world @ Vector(c) for c in fir.bound_box]
    zmin = min(v.z for v in bb); h = max(v.z for v in bb) - zmin; cx = sum(v.x for v in bb) / 8; cy = sum(v.y for v in bb) / 8
    fir.data.transform(Matrix.Translation((-cx, -cy, -zmin))); fir.data.transform(Matrix.Scale(1 / h, 4))   # alto 1, base nell'origine
    return fir

def snowy(mat_src, amount):
    """Copia del materiale con la neve posata sulle facce rivolte in alto."""
    m = mat_src.copy(); nt = m.node_tree; b = nt.nodes.get("Principled BSDF")
    if not b: return m
    geo = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(geo.outputs["Normal"], sep.inputs[0])
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 900
    add = nt.nodes.new("ShaderNodeMath"); add.operation = "ADD"; nt.links.new(sep.outputs["Z"], add.inputs[0]); nt.links.new(nz.outputs["Fac"], add.inputs[1])
    mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = 1.05 - amount; mr.inputs["From Max"].default_value = 1.35 - amount; nt.links.new(add.outputs[0], mr.inputs[0])
    mixc = nt.nodes.new("ShaderNodeMix"); mixc.data_type = "RGBA"; mixc.inputs["B"].default_value = (0.92, 0.95, 1.0, 1)
    src = b.inputs["Base Color"].links[0].from_socket if b.inputs["Base Color"].links else None
    if src: nt.links.new(src, mixc.inputs["A"])
    nt.links.new(mr.outputs[0], mixc.inputs["Factor"]); nt.links.new(mixc.outputs["Result"], b.inputs["Base Color"])
    return m

fir = load_fir()
plain = list(fir.data.materials)
fir_snow = fir.copy(); fir_snow.data = fir.data.copy(); col.objects.link(fir_snow)
for i, m in enumerate(plain): fir_snow.data.materials[i] = snowy(m, 0.75)
# albero di Natale sfocato dietro, a destra
fir.location = (0.105, 1.0, 0.0); fir.scale = (0.95, 0.95, 0.95); fir.rotation_euler = (0, 0, 1.0)
bm = bmesh.new()
for i in range(70):
    t = random.random(); z = 0.06 + 0.82 * t; rad = 0.13 * (1 - t) + 0.015; a = random.uniform(math.pi, 2 * math.pi)
    bulb((0.105 + rad * math.cos(a), 1.0 + rad * math.sin(a) * 0.6, z), random.uniform(0.003, 0.0045))
me = bpy.data.meshes.new("lucine_albero"); bm.to_mesh(me); bm.free(); o = new_obj("lucine_albero", me); o.data.materials.append(warm2)

# ---------- base tornita, laccata verde, con filetti d'ottone e logo ----------
lacca = principled("lacca", (0.018, 0.07, 0.022), 0.22, **{"Coat Weight": 1.0, "Coat Roughness": 0.08})
ottone = principled("ottone", (0.83, 0.62, 0.30), 0.28, 1.0)
base = lathe("base", [(0.0465, 0.0), (0.0485, 0.0012), (0.0485, 0.006), (0.0470, 0.0085), (0.0455, 0.0105), (0.0455, 0.0375), (0.0440, 0.0400), (0.0405, 0.0445), (0.0372, 0.0480), (0.0345, 0.0492)])
base.data.materials.append(lacca)
for z0, z1, r in [(0.0062, 0.0086, 0.0489), (0.0384, 0.0402, 0.0449), (0.0476, 0.0497, 0.0369)]:
    ring = lathe("filetto", [(r - 0.002, z0), (r, z0 + 0.0003), (r + 0.0003, (z0 + z1) / 2), (r, z1 - 0.0003), (r - 0.002, z1)], cap_bottom=False, cap_top=False); ring.data.materials.append(ottone)
# logo bianco sulla fascia (pezza curva che segue la base)
if os.path.exists(LOGO):
    img = bpy.data.images.load(LOGO); ar = img.size[0] / img.size[1]; rr = 0.0457; hh = 0.0105; half = hh * ar / 2 / rr; n = 40; zc = 0.024
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); prev = None
    for i in range(n + 1):
        t = i / n; a = -half + 2 * half * t
        v0 = bm.verts.new((rr * math.sin(a), -rr * math.cos(a), zc - hh / 2)); v1 = bm.verts.new((rr * math.sin(a), -rr * math.cos(a), zc + hh / 2))
        if prev:
            f = bm.faces.new((prev[0], v0, v1, prev[1]))
            for l, (u, vv) in zip(f.loops, [(prev[2], 0), (t, 0), (t, 1), (prev[2], 1)]): l[uv].uv = (u, vv)
        prev = (v0, v1, t)
    me = bpy.data.meshes.new("logo"); bm.to_mesh(me); bm.free(); lo = new_obj("logo", me); smooth(lo)
    m = bpy.data.materials.new("logo"); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    t = nt.nodes.new("ShaderNodeTexImage"); t.image = img; t.extension = "CLIP"
    b.inputs["Base Color"].default_value = (0.86, 0.80, 0.66, 1); b.inputs["Roughness"].default_value = 0.35; b.inputs["Metallic"].default_value = 0.0
    nt.links.new(t.outputs["Alpha"], b.inputs["Alpha"]); m.blend_method = "BLEND"; lo.data.materials.append(m); lo.visible_shadow = False

# ---------- vetro ----------
def glass_mat(name, ior):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    g = nt.nodes.new("ShaderNodeBsdfGlass"); g.inputs["Roughness"].default_value = 0.0; g.inputs["IOR"].default_value = ior; g.inputs["Color"].default_value = (0.985, 0.995, 0.99, 1)
    tr = nt.nodes.new("ShaderNodeBsdfTransparent"); lp = nt.nodes.new("ShaderNodeLightPath"); mx = nt.nodes.new("ShaderNodeMixShader"); out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(lp.outputs["Is Shadow Ray"], mx.inputs[0]); nt.links.new(g.outputs[0], mx.inputs[1]); nt.links.new(tr.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], out.inputs[0])
    return m
bpy.ops.mesh.primitive_uv_sphere_add(segments=160, ring_count=80, radius=R, location=(0, 0, ZC)); glass = bpy.context.object; smooth(glass, 180)
glass.data.materials.append(glass_mat("vetro", 1.5 if SHELL else 1.36))
if SHELL:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=160, ring_count=80, radius=RI, location=(0, 0, ZC)); inner = bpy.context.object; smooth(inner, 180)
    inner.data.flip_normals(); inner.data.materials.append(glass.data.materials[0])

# ---------- neve dentro la sfera ----------
def snow_h(x, y):
    h = 0.0022 * noise.noise(Vector((x * 70, y * 70, 1.3))) + 0.0008 * noise.noise(Vector((x * 260, y * 260, 4.1)))
    h += 0.0045 * math.exp(-((x) ** 2 / (2 * 0.016 ** 2) + (y + 0.013) ** 2 / (2 * 0.008 ** 2)))     # cumulo davanti a Daniele
    h += 0.004 * math.exp(-((x + 0.02) ** 2 + (y - 0.018) ** 2) / (2 * 0.009 ** 2))
    return h
bm = bmesh.new(); NR, NS = 48, 128; rings = []
rf = math.sqrt(RI ** 2 - (FLOOR - ZC) ** 2) - 0.0002
for i in range(NR + 1):
    r = rf * i / NR; ring = []
    for s in range(NS):
        a = 2 * math.pi * s / NS; x, y = r * math.cos(a), r * math.sin(a)
        edge = (i / NR) ** 6 * 0.004
        ring.append(bm.verts.new((x, y, FLOOR + snow_h(x, y) * (1 - (i / NR) ** 4) - edge)))
    rings.append(ring)
for k in range(1, 14):          # il fondo segue il vetro fin dentro la base
    z = FLOOR - 0.004 - k * 0.0012; r = math.sqrt(max(1e-9, RI ** 2 - (z - ZC) ** 2)) - 0.0002
    rings.append([bm.verts.new((r * math.cos(2 * math.pi * s / NS), r * math.sin(2 * math.pi * s / NS), z)) for s in range(NS)])
for a, b in zip(rings, rings[1:]):
    for s in range(NS):
        if a[s].co == a[(s + 1) % NS].co: bm.faces.new((a[s], b[s], b[(s + 1) % NS]))
        else: bm.faces.new((a[s], b[s], b[(s + 1) % NS], a[(s + 1) % NS]))
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-7)
me = bpy.data.meshes.new("neve"); bm.to_mesh(me); bm.free(); snow = new_obj("neve", me); smooth(snow, 180)
m = principled("neve", (0.86, 0.90, 0.96), 0.55, **{"Subsurface Weight": 0.6, "Subsurface Scale": 0.004})
nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Subsurface Radius"].default_value = (1.0, 1.0, 1.0)
nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 2600; nz.inputs["Detail"].default_value = 3
bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.25; bp.inputs["Distance"].default_value = 0.0004
nt.links.new(nz.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs[0], b.inputs["Normal"])
snow.data.materials.append(m)

# ---------- casetta in miniatura e due abeti veri con la neve ----------
def box(name, size, loc, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.scale = size; o.name = name; o.data.materials.append(mat); return o
muro = principled("muro", (0.80, 0.74, 0.62), 0.7); tetto = principled("tetto_neve", (0.88, 0.92, 0.98), 0.5, **{"Subsurface Weight": 0.5, "Subsurface Scale": 0.002})
legno_s = principled("porta", (0.05, 0.12, 0.05), 0.5); finestra = emission("finestra", (1.0, 0.70, 0.32), 14)
hx, hy, hz = -0.021, 0.020, FLOOR + 0.002
box("casa", (0.016, 0.012, 0.011), (hx, hy, hz + 0.0055), muro)
bm = bmesh.new(); wv, dv, hv = 0.0098, 0.0075, 0.0085
vs = [bm.verts.new(p) for p in [(-wv, -dv, 0), (wv, -dv, 0), (wv, dv, 0), (-wv, dv, 0), (-wv * 0.96, 0, hv), (wv * 0.96, 0, hv)]]
for f in [(0, 1, 5, 4), (2, 3, 4, 5), (3, 0, 4), (1, 2, 5), (0, 3, 2, 1)]: bm.faces.new([vs[i] for i in f])
me = bpy.data.meshes.new("tetto"); bm.to_mesh(me); bm.free(); roof = new_obj("tetto", me); roof.location = (hx, hy, hz + 0.011); roof.data.materials.append(tetto)
mod = roof.modifiers.new("b", "BEVEL"); mod.width = 0.0012; mod.segments = 4
for dx in (-0.0042, 0.0042):
    box("finestra", (0.0034, 0.0004, 0.0036), (hx + dx, hy - 0.0061, hz + 0.0062), finestra)
box("porta", (0.0026, 0.0004, 0.0058), (hx, hy - 0.0061, hz + 0.003), legno_s)
box("camino", (0.0022, 0.0022, 0.006), (hx + 0.004, hy + 0.002, hz + 0.0175), muro)
pl = bpy.data.lights.new("lume", "POINT"); pl.energy = 0.012; pl.color = (1.0, 0.7, 0.35); pl.shadow_soft_size = 0.002
po = bpy.data.objects.new("lume", pl); col.objects.link(po); po.location = (hx, hy - 0.010, hz + 0.006)
po.visible_camera = False; po.visible_glossy = False; po.visible_transmission = False   # in Blender 4 il punto luce si vede come una pallina
for (x, y, s, rot) in [(0.023, 0.016, 0.040, 0.4), (0.010, 0.027, 0.031, 2.1), (-0.008, 0.031, 0.026, 4.0)]:
    t = fir_snow.copy(); col.objects.link(t); t.location = (x, y, FLOOR - 0.001); t.scale = (s, s, s); t.rotation_euler = (0, 0, rot)
bpy.data.objects.remove(fir_snow)

# ---------- Daniele vero (foto o fotogramma scontornato) ----------
dimg = bpy.data.images.load(IMG); dimg.alpha_mode = "STRAIGHT"; dar = dimg.size[0] / dimg.size[1]
DW = opt("--dw", 0.062, float); DH = DW / dar; DY = 0.004; DZ = opt("--dz", FLOOR - 0.0085, float)
bm = bmesh.new(); uv = bm.loops.layers.uv.new()
vs = [bm.verts.new(p) for p in [(-DW / 2, DY, DZ), (DW / 2, DY, DZ), (DW / 2, DY, DZ + DH), (-DW / 2, DY, DZ + DH)]]
f = bm.faces.new(vs)
for l, c in zip(f.loops, [(0, 0), (1, 0), (1, 1), (0, 1)]): l[uv].uv = c
me = bpy.data.meshes.new("daniele"); bm.to_mesh(me); bm.free(); dan = new_obj("daniele", me)
m = bpy.data.materials.new("daniele"); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
t = nt.nodes.new("ShaderNodeTexImage"); t.image = dimg; t.extension = "CLIP"
em = nt.nodes.new("ShaderNodeEmission"); em.inputs[1].default_value = opt("--dem", 1.15, float); nt.links.new(t.outputs["Color"], em.inputs[0])
df = nt.nodes.new("ShaderNodeBsdfDiffuse"); nt.links.new(t.outputs["Color"], df.inputs[0])
mx = nt.nodes.new("ShaderNodeMixShader"); mx.inputs[0].default_value = 0.3; nt.links.new(em.outputs[0], mx.inputs[1]); nt.links.new(df.outputs[0], mx.inputs[2])
tr = nt.nodes.new("ShaderNodeBsdfTransparent"); mx2 = nt.nodes.new("ShaderNodeMixShader"); out = nt.nodes.new("ShaderNodeOutputMaterial")
nt.links.new(t.outputs["Alpha"], mx2.inputs[0]); nt.links.new(tr.outputs[0], mx2.inputs[1]); nt.links.new(mx.outputs[0], mx2.inputs[2]); nt.links.new(mx2.outputs[0], out.inputs[0])
m.blend_method = "HASHED"; dan.data.materials.append(m)

# ---------- fiocchi sospesi (mai davanti al volto) ----------
bm = bmesh.new(); n = 0
while n < opt("--flakes", 520, int):
    p = Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1))) * (RI - 0.002)
    if p.length > RI - 0.002 or p.z + ZC < FLOOR + 0.006: continue
    if p.y < DY + 0.002 and abs(p.x) < 0.021 and DZ + DH * 0.22 < p.z + ZC < DZ + DH * 1.05: continue     # volto libero
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=random.uniform(0.00028, 0.00075), matrix=Matrix.Translation(p + Vector((0, 0, ZC)))); n += 1
me = bpy.data.meshes.new("fiocchi"); bm.to_mesh(me); bm.free(); fl = new_obj("fiocchi", me); smooth(fl, 180)
fl.data.materials.append(principled("fiocco", (0.95, 0.97, 1.0), 0.4, **{"Emission Color": (0.9, 0.95, 1.0, 1), "Emission Strength": 0.35}))

# ---------- luci e camera ----------
def area(name, loc, target, energy, size, color):
    d = bpy.data.lights.new(name, "AREA"); d.energy = energy; d.size = size; d.color = color
    o = bpy.data.objects.new(name, d); col.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return o
area("lampada", (0.42, -0.30, 0.42), (0, 0, ZC), 9.0, 0.22, (1.0, 0.80, 0.58))
area("controluce", (-0.35, 0.40, 0.30), (0, 0, ZC), 3.0, 0.15, (0.62, 0.78, 1.0))
area("alto", (0.0, -0.05, 0.50), (0, 0, ZC), 2.0, 0.30, (0.85, 0.92, 1.0))
cam_d = bpy.data.cameras.new("cam"); cam_d.lens = 85; cam_d.sensor_width = 36; cam_d.dof.use_dof = True; cam_d.dof.aperture_fstop = opt("--fstop", 5.6, float)
cam = bpy.data.objects.new("cam", cam_d); col.objects.link(cam); sc.camera = cam
cam.location = (0.0, opt("--camy", -0.54, float), 0.112); tgt = Vector((0, 0, 0.070))
cam.rotation_euler = (tgt - cam.location).to_track_quat("-Z", "Y").to_euler(); cam_d.dof.focus_distance = (Vector((0, DY, ZC)) - cam.location).length
cam_d.clip_start = 0.01

os.makedirs(os.path.dirname(OUT), exist_ok=True); sc.render.filepath = OUT
if "--save" in argv: bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, "work", "globo", "globo.blend"))
bpy.ops.render.render(write_still=True)
print("RESO", OUT, "denoise", sc.cycles.use_denoising)
