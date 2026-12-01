"""Casetta-calendario dell'Avvento in 3D (Ross 1/12: reference Pinterest con la casetta rossa; qui con i colori di Correre Naturale).
Una casetta di legno laccato con 24 sportellini di misure diverse (numeri in Blinker Black, pomelli lime), timpano con il logo, lucine sul
tavolo e luci sfocate sullo sfondo. Si rende UNA volta: l'animazione (avvicinamento, sportellino che si apre, luce) si fa in Remotion
sopra l'immagine, quindi i 24 video costano poco.
Uso: blender -b -P scripts/b3d/avvento_casa.py -- <uscita.png> [storia|post] [larghezza] [campioni] [--mask|--matte|--sfondo] [--bordo x0 y0 x1 y1] [--timpano TESTO] [--natale]
  storia = 9:16 (casetta al centro, zone sicure libere);  post = 4:5 (per il post fisso);  --mask = solo i numeri bianchi su nero.
Scrive anche <uscita>.json: rettangoli degli sportellini, dei numeri e posizioni delle lucine, in frazioni dell'immagine."""
import bpy, json, math, os, random, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import reset, mat, ROOT

A = sys.argv[sys.argv.index("--") + 1:]
out = A[0]; fmt = A[1] if len(A) > 1 else "storia"; RW = int(A[2]) if len(A) > 2 else 540; SMP = int(A[3]) if len(A) > 3 else 64
MASK = "--mask" in A; MATTE = "--matte" in A; NATALE = "--natale" in A
random.seed(7)
BR = os.path.join(os.path.dirname(ROOT), "video-editing", "brand")
lin = lambda h: tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (1, 3, 5))
GREEN, CREAM, LIME, AZZ, WARM = lin("#49762E"), lin("#F4F1E5"), lin("#95FF00"), lin("#B8D7EA"), lin("#FFD9A0")

sc = reset(res=RW, samples=SMP)
sc.render.resolution_x = RW; sc.render.resolution_y = round(RW * (16 / 9 if fmt == "storia" else 5 / 4))
sc.render.film_transparent = False; sc.render.image_settings.color_mode = "RGB"
sc.cycles.adaptive_threshold = 0.01; sc.cycles.max_bounces = 5; sc.cycles.sample_clamp_indirect = 4.0
sc.view_settings.view_transform = "Standard"; sc.view_settings.look = "None"
bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (0.004, 0.011, 0.004, 1); bg.inputs[1].default_value = 1.0

def box(name, x, y, z, m, bevel=0.04):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2))
    o = bpy.context.object; o.name = name; o.scale = (x[1] - x[0], y[1] - y[0], z[1] - z[0]); bpy.ops.object.transform_apply(scale=True)
    if bevel: b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 3
    o.data.materials.append(m); return o

M = {
    "frame": mat("cornice", CREAM, rough=0.42), "door": mat("sportello", GREEN, rough=0.32), "num": mat("numero", CREAM, rough=0.3, emit=CREAM, emit_strength=0.12),
    "knob": mat("pomello", LIME, rough=0.25, emit=LIME, emit_strength=0.5), "gable": mat("timpano", GREEN, rough=0.36), "table": mat("tavolo", (0.015, 0.026, 0.012), rough=0.3),
    "dark": mat("interno", (0.01, 0.02, 0.008), rough=0.8), "panel": mat("pannello", tuple(c * 1.12 for c in GREEN), rough=0.28),
    "snow": mat("neve", (0.86, 0.9, 0.93), rough=0.7),
}
for k in ("door", "gable", "frame", "panel"): M[k].node_tree.nodes["Principled BSDF"].inputs["Coat Weight"].default_value = 0.35

# ---------- sportellini: mosaico di misure diverse, numeri sparsi come nei calendari veri ----------
ROWS = [(1.5, [(2.3, 1), (1.5, 14), (2.3, 3), (1.5, 21), (1.6, 8)]), (1.8, [(1.6, 10), (2.5, 18), (1.5, 20), (2.3, 23), (1.3, 4)]),
        (1.5, [(1.5, 15), (1.4, 22), (2.4, 24), (2.4, 9), (1.5, 13)]), (1.7, [(2.4, 7), (1.5, 16), (1.5, 11), (1.5, 2), (2.3, 6)]),
        (1.6, [(2.4, 17), (3.0, 5), (2.3, 19), (1.5, 12)])]
G, WD = 0.15, 9.6                       # fuga tra gli sportelli, larghezza utile
HD = sum(r[0] for r in ROWS) + G * (len(ROWS) + 1)
font = bpy.data.fonts.load(os.path.join(BR, "fonts", "Blinker-Black.ttf"))
doors, nums = {}, {}
zt = HD
for h, cells in ROWS:
    tot = sum(w for w, _ in cells); k = (WD - G * (len(cells) + 1)) / tot; x = -WD / 2 + G; z1 = zt - G; z0 = z1 - h
    for w, n in cells:
        w *= k
        d = box(f"sportello{n}", (x, x + w), (-0.10, 0.02), (z0, z1), M["door"], 0.035); doors[n] = (x, x + w, z0, z1)
        box(f"pannello{n}", (x + 0.13, x + w - 0.13), (-0.135, -0.09), (z0 + 0.13, z1 - 0.13), M["panel"], 0.03)
        s = min(0.56 * h / 0.637, 0.52 * w / (0.5 * len(str(n))))
        cu = bpy.data.curves.new(f"n{n}", "FONT"); cu.body = str(n); cu.font = font; cu.size = s; cu.align_x = "CENTER"; cu.align_y = "CENTER"; cu.extrude = 0.022; cu.bevel_depth = 0.006
        t = bpy.data.objects.new(f"numero{n}", cu); sc.collection.objects.link(t); t.rotation_euler = (math.radians(90), 0, 0)
        t.location = (x + w / 2 - 0.12, -0.14, (z0 + z1) / 2 - 0.02 * s); t.data.materials.append(M["num"]); nums[n] = t
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.08, location=(x + w - 0.3, -0.2, (z0 + z1) / 2), segments=24, ring_count=12)
        bpy.context.object.data.materials.append(M["knob"]); bpy.ops.object.shade_smooth()
        x += w + G
    zt = z0

# ---------- casetta: corpo, zoccolo, timpano con il logo ----------
box("corpo", (-WD / 2 - 0.3, WD / 2 + 0.3), (0, 2.4), (-0.02, HD + 0.25), M["frame"], 0.05)
box("zoccolo", (-WD / 2 - 0.75, WD / 2 + 0.75), (-0.45, 2.8), (-0.42, 0), M["frame"], 0.06)
def prism(name, half, base, top, y0, y1, m):
    me = bpy.data.meshes.new(name); v = [(-half, y0, base), (half, y0, base), (0, y0, top), (-half, y1, base), (half, y1, base), (0, y1, top)]
    me.from_pydata(v, [], [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)]); me.update()
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); b = o.modifiers.new("b", "BEVEL"); b.width = 0.05; b.segments = 3; o.data.materials.append(m); return o
ZR = HD + 0.25
prism("tetto", WD / 2 + 1.05, ZR, ZR + 3.6, -0.2, 2.8, M["frame"])
prism("timpano", WD / 2 + 0.35, ZR + 0.22, ZR + 3.08, -0.3, -0.18, M["gable"])
HX, HT = WD / 2 + 1.05, 3.6; ang = math.atan2(HT, HX); L = math.hypot(HX, HT)
for sgn in (-1, 1):   # neve sulle due falde
    bpy.ops.mesh.primitive_cube_add(size=1, location=(sgn * (HX / 2 - 0.12 * math.sin(ang)) , 1.25, ZR + HT / 2 + 0.16)); o = bpy.context.object
    o.scale = (L + 0.5, 3.4, 0.46 if NATALE else 0.3); o.rotation_euler = (0, sgn * ang, 0); b = o.modifiers.new("b", "BEVEL"); b.width = 0.14; b.segments = 5; o.data.materials.append(M["snow"])
for bx, by, br, bc in ((-5.15, -1.0, 0.33, LIME), (-4.5, -1.5, 0.22, CREAM), (4.95, -1.1, 0.3, AZZ), (4.3, -1.6, 0.2, LIME), (5.5, -1.9, 0.18, CREAM)):   # palline lucide ai piedi
    bpy.ops.mesh.primitive_uv_sphere_add(radius=br, location=(bx, by, -0.42 + br), segments=48, ring_count=24); bpy.context.object.data.materials.append(mat("pallina", bc, rough=0.12, metal=0.6)); bpy.ops.object.shade_smooth()
# logo bianco sul timpano (piano frontale: non ruotato né deformato)
lm = bpy.data.materials.new("logo"); lm.use_nodes = True; nt = lm.node_tree; bs = nt.nodes["Principled BSDF"]
tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(os.path.join(BR, "logo", "logo-bianco.png")); tex.extension = "CLIP"
nt.links.new(tex.outputs["Alpha"], bs.inputs["Alpha"]); bs.inputs["Base Color"].default_value = (1, 1, 1, 1); bs.inputs["Emission Color"].default_value = (1, 1, 1, 1); bs.inputs["Emission Strength"].default_value = 0.9
lm.blend_method = "BLEND"
if "--timpano" in A:   # post fisso (Ross 1/12: il logo va messo a parte, quello ufficiale): sul timpano una scritta in rilievo come i numeri
    cu = bpy.data.curves.new("timpano", "FONT"); cu.body = A[A.index("--timpano") + 1]; cu.font = font; cu.size = 0.74; cu.align_x = "CENTER"; cu.align_y = "CENTER"; cu.extrude = 0.022; cu.bevel_depth = 0.006; cu.space_character = 1.06
    t = bpy.data.objects.new("scritta_timpano", cu); sc.collection.objects.link(t); t.rotation_euler = (math.radians(90), 0, 0); t.location = (0, -0.325, ZR + 0.98); t.data.materials.append(M["num"])
else:
    LW = 3.9; bpy.ops.mesh.primitive_plane_add(size=1, location=(0, -0.31, ZR + 1.12), rotation=(math.radians(90), 0, 0)); lp = bpy.context.object; lp.scale = (LW, LW * 398 / 900, 1); lp.data.materials.append(lm)

# ---------- tavolo, lucine, luci sfocate dello sfondo ----------
bpy.ops.mesh.primitive_plane_add(size=400, location=(0, 60, -0.42)); bpy.context.object.name = "tavolo"; bpy.context.object.data.materials.append(M["table"])
def bulb(loc, r, col, strength):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=16, ring_count=8); o = bpy.context.object; o.name = "luce"
    m = mat("luce", col, emit=col, emit_strength=strength); m.cycles.emission_sampling = "NONE"   # si vedono e si riflettono, ma non fanno rumore
    o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
COLS = [WARM, LIME, AZZ, CREAM, WARM, LIME]
bulbs = []
for i in range(17):   # filo di lucine appoggiato sul tavolo, davanti alla casetta
    u = i / 16; bulbs.append(bulb((-6.6 + 13.2 * u, -2.2 - 1.4 * math.sin(u * 9.0) - 0.8 * u, -0.3), 0.1, COLS[i % 6], 30))
for i in range(190):  # sfondo: luci lontane, fuori fuoco
    bulb((random.uniform(-70, 70), random.uniform(60, 190), random.uniform(-4, 80)), random.uniform(0.25, 0.75), random.choice(COLS + [WARM, CREAM]), random.uniform(6, 30))
for i in range(11):   # primo piano: luci vicine alla camera, in basso, molto sfocate
    bulb((random.uniform(-6.5, 6.5), random.uniform(-30, -12), random.uniform(-0.35, 0.2)), 0.06, random.choice(COLS), random.uniform(20, 50))

def sun(rot, strength, col=(1, 1, 1), angle=25):
    d = bpy.data.lights.new("s", "SUN"); d.energy = strength; d.color = col; d.angle = math.radians(angle); o = bpy.data.objects.new("s", d); sc.collection.objects.link(o); o.rotation_euler = [math.radians(a) for a in rot]
sun((66, 0, -24), 2.9, (1.0, 0.94, 0.84)); sun((74, 0, 38), 0.9, (0.82, 0.95, 1.0)); sun((20, 0, 150), 1.6, (0.7, 1.0, 0.5), 10)
for i in range(5):   # bagliore caldo delle lucine su zoccolo e tavolo
    d = bpy.data.lights.new("p", "POINT"); d.energy = 22; d.color = (1.0, 0.8, 0.5); d.shadow_soft_size = 0.6; o = bpy.data.objects.new("p", d); sc.collection.objects.link(o); o.location = (-5.2 + 2.6 * i, -2.6, 0.25)

# ---------- Natale (post fisso, Ross 1/12: «mancano riferimenti natalizi»): abeti innevati con stella e palline, pacchi regalo, lucine sul tetto ----------
if NATALE:
    FIR, SNOW = mat("abete", (0.022, 0.085, 0.02), rough=0.75), M["snow"]
    def star(loc, r, m):
        pts = [(math.sin(i * math.pi / 5) * (r if i % 2 == 0 else r * 0.42), 0, math.cos(i * math.pi / 5) * (r if i % 2 == 0 else r * 0.42)) for i in range(10)]
        me = bpy.data.meshes.new("stella"); me.from_pydata(pts, [], [tuple(range(10))]); me.update(); o = bpy.data.objects.new("stella", me); sc.collection.objects.link(o)
        o.location = loc; so = o.modifiers.new("s", "SOLIDIFY"); so.thickness = r * 0.3; so.offset = 0; o.data.materials.append(m); return o
    def tree(x, y, h):
        tiers = 4
        for i in range(tiers):
            r = h * 0.2 * (1 - i * 0.19); d = h * 0.4; zc_ = -0.42 + h * (0.2 + i * 0.2)
            bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=r, radius2=0.02, depth=d, location=(x, y, zc_)); bpy.context.object.name = "abete"; bpy.context.object.data.materials.append(FIR); bpy.ops.object.shade_smooth()
            # neve sulla punta di ogni palco
            bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=r * 0.56, radius2=0.02, depth=d * 0.56, location=(x, y, zc_ + d * 0.225)); bpy.context.object.name = "abete_neve"; bpy.context.object.scale = (1.03, 1.03, 1.0); bpy.context.object.data.materials.append(SNOW); bpy.ops.object.shade_smooth()
            for k in range(5 - i):   # palline sul bordo del palco, verso la camera
                an = math.radians(-70 + 140 * (k + 0.5) / (5 - i) + (i % 2) * 12); bc = [LIME, CREAM, AZZ, WARM][(k + i) % 4]
                bpy.ops.mesh.primitive_uv_sphere_add(radius=h * 0.021, location=(x + math.sin(an) * r * 0.93, y - math.cos(an) * r * 0.93, zc_ - d * 0.47), segments=24, ring_count=12)
                bpy.context.object.name = "abete_pallina"; bpy.context.object.data.materials.append(mat("pallina", bc, rough=0.15, metal=0.5, emit=bc, emit_strength=1.6)); bpy.ops.object.shade_smooth()
        star((x, y - 0.05, -0.42 + h * 1.035), h * 0.06, mat("stella", CREAM, emit=WARM, emit_strength=3.0))
    tree(-7.25, 0.9, 7.6); tree(7.3, 1.1, 6.4)
    def gift(x, y, w, h, col, rib, rot=0.0):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, -0.42 + h / 2)); o = bpy.context.object; o.name = "pacco"; o.scale = (w, w, h); o.rotation_euler = (0, 0, rot); bpy.ops.object.transform_apply(scale=True)
        b = o.modifiers.new("b", "BEVEL"); b.width = 0.035; b.segments = 3; o.data.materials.append(mat("pacco", col, rough=0.45))
        rm = mat("nastro", rib, rough=0.3)
        for sx_, sy_ in ((0.2, 1.02), (1.02, 0.2)):
            bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, -0.42 + h / 2 + 0.006)); r_ = bpy.context.object; r_.name = "nastro"; r_.scale = (w * sx_, w * sy_, h * 1.012); r_.rotation_euler = (0, 0, rot); r_.data.materials.append(rm)
        for sgn in (-1, 1):   # fiocco: due anelli
            bpy.ops.mesh.primitive_torus_add(major_radius=w * 0.17, minor_radius=w * 0.055, location=(x + sgn * w * 0.17 * math.cos(rot), y + sgn * w * 0.17 * math.sin(rot), -0.42 + h + w * 0.13), rotation=(math.radians(90), 0, rot + sgn * 0.5))
            bpy.context.object.name = "fiocco"; bpy.context.object.data.materials.append(rm); bpy.ops.object.shade_smooth()
        bpy.ops.mesh.primitive_uv_sphere_add(radius=w * 0.08, location=(x, y, -0.42 + h + w * 0.07)); bpy.context.object.name = "fiocco"; bpy.context.object.data.materials.append(rm); bpy.ops.object.shade_smooth()
    gift(-6.75, -1.5, 1.25, 1.05, CREAM, LIME, 0.25); gift(-7.6, -0.6, 0.95, 1.35, AZZ, CREAM, -0.3); gift(6.8, -1.4, 1.1, 0.95, AZZ, CREAM, -0.2); gift(7.6, -0.5, 1.0, 1.4, CREAM, LIME, 0.35)
    # filo di lucine lungo le due falde del tetto
    HX_, HT_ = WD / 2 + 1.05, 3.6
    for sgn in (-1, 1):
        for i in range(12):
            u = (i + 0.6) / 12.4; col = COLS[(i + (0 if sgn < 0 else 2)) % 6]
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.105, location=(sgn * HX_ * (1 - u), -0.3, ZR + HT_ * u - 0.2 - 0.05 * math.sin(i * 2.1)), segments=20, ring_count=10); o = bpy.context.object; o.name = "lucina_tetto"
            m = mat("lucetta", col, emit=col, emit_strength=9.0); m.cycles.emission_sampling = "NONE"; o.data.materials.append(m); bpy.ops.object.shade_smooth()

# ---------- camera frontale (niente inclinazione: nessuna fuga prospettica sulla facciata) ----------
cd = bpy.data.cameras.new("cam"); cd.lens = 85; cam = bpy.data.objects.new("cam", cd); sc.collection.objects.link(cam); sc.camera = cam
top = ZR + 3.6; mid = (top - 0.42) / 2
if fmt == "storia": D, zc = 60.0, mid + 0.05      # casetta un filo sopra il centro: titoli sopra, testi sotto, zone sicure libere
else: D, zc = 51.0, mid + 3.0                    # post 4:5: casetta in basso, spazio per il titolo in alto
cam.location = (0, -D, zc); cam.rotation_euler = (math.radians(90), 0, 0)
cd.dof.use_dof = True; cd.dof.focus_distance = D - 0.16; cd.dof.aperture_fstop = 0.036   # scena in «metri»: diaframma enorme per avere le luci a dischi

bpy.context.view_layer.update()
def pr(co):
    v = world_to_camera_view(sc, cam, Vector(co)); return [round(v.x, 5), round(1 - v.y, 5)]
info = {"size": [sc.render.resolution_x, sc.render.resolution_y], "doors": {}, "bulbs": [pr(b.location) for b in bulbs]}
for n, (x0, x1, z0, z1) in doors.items():
    a, b = pr((x0, -0.10, z1)), pr((x1, -0.10, z0)); info["doors"][n] = {"x0": a[0], "y0": a[1], "x1": b[0], "y1": b[1]}
a, b = pr((-WD / 2 - 1.05, -0.2, top)), pr((WD / 2 + 1.05, -0.2, -0.42)); info["house"] = {"x0": a[0], "y0": a[1], "x1": b[0], "y1": b[1]}
json.dump(info, open(os.path.splitext(out)[0] + ".json", "w"))

if MASK or MATTE:   # --mask: solo i numeri, bianchi su trasparente (per farli brillare in Remotion); --matte: la sagoma della casetta (per pulire il rumore solo fuori)
    white = mat("bianco", (1, 1, 1), emit=(1, 1, 1), emit_strength=1.0)
    for o in sc.objects:
        if o.type in ("MESH", "FONT"):
            if o.name.startswith("numero") if MASK else not o.name.startswith(("luce", "tavolo")): o.data.materials.clear(); o.data.materials.append(white)
            else: o.hide_render = True
        elif o.type == "LIGHT": o.hide_render = True
    bg.inputs[1].default_value = 0; cd.dof.use_dof = False; sc.cycles.samples = 16; sc.render.film_transparent = True; sc.render.image_settings.color_mode = "RGBA"
if "--bordo" in A:   # solo un riquadro del fotogramma (frazioni x0 y0 x1 y1, y dall'alto): per il pilota di una casella senza rendere tutto
    bx0, by0, bx1, by1 = [float(v) for v in A[A.index("--bordo") + 1:A.index("--bordo") + 5]]
    sc.render.use_border = True; sc.render.use_crop_to_border = True
    sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = bx0, bx1, 1 - by1, 1 - by0
if "--sfondo" in A:   # solo luci e tavolo, senza casetta: fondo della schermata del regalo
    for o in sc.objects:
        if o.type in ("MESH", "FONT") and not o.name.startswith(("luce", "tavolo")): o.hide_render = True
sc.render.filepath = out; bpy.ops.render.render(write_still=True); print("FATTO", out, sc.render.resolution_x, sc.render.resolution_y)
