"""Uovo 3D «in bilico» (M6 v2, 15/12): oggetto vero che dondola e non cade mai, come il bicchiere che non si riempie della reference di Ross.
Un fotogramma per ogni inclinazione (da -AMAX a +AMAX gradi): il movimento lo decide Remotion (`eprop` in src/cn/Elements58.tsx),
la luce resta ferma mentre l'uovo ruota. Uso:
   blender -b -P scripts/b3d/prop_egg.py -- public/cn/props/egg 61 [solo_indice]
"""
import bpy, sys, math
args = sys.argv[sys.argv.index("--") + 1:]
out, N = args[0], int(args[1]) if len(args) > 1 else 61
only = int(args[2]) if len(args) > 2 else None
AMAX = 45.0
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = 160; sc.cycles.use_denoising = False  # questa build non ha il denoiser
sc.render.film_transparent = True; sc.render.resolution_x = 570; sc.render.resolution_y = 450; sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "Standard"

# guscio: mezza sfera sotto (raggio 1, il centro è il perno del dondolio), sopra allungato e un po' più stretto
bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=64, radius=1, location=(0, 0, 1))
egg = bpy.context.object
for v in egg.data.vertices:
    if v.co.z > 0:
        k = v.co.z
        v.co.z = k * 1.55
        s = 1 - 0.07 * k * k
        v.co.x *= s; v.co.y *= s
bpy.ops.object.shade_smooth()
egg.rotation_mode = "ZYX"

m = bpy.data.materials.new("guscio"); m.use_nodes = True
nt = m.node_tree; b = nt.nodes["Principled BSDF"]
tc = nt.nodes.new("ShaderNodeTexCoord")
n1 = nt.nodes.new("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = 38; n1.inputs["Detail"].default_value = 6
r1 = nt.nodes.new("ShaderNodeValToRGB"); r1.color_ramp.elements[0].position = 0.60; r1.color_ramp.elements[1].position = 0.72
r1.color_ramp.elements[0].color = (0.66, 0.37, 0.19, 1); r1.color_ramp.elements[1].color = (0.36, 0.17, 0.075, 1)
n2 = nt.nodes.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 3.2
mix = nt.nodes.new("ShaderNodeMixRGB"); mix.blend_type = "MULTIPLY"; mix.inputs[0].default_value = 0.35
r2 = nt.nodes.new("ShaderNodeValToRGB"); r2.color_ramp.elements[0].color = (0.78, 0.78, 0.78, 1); r2.color_ramp.elements[1].color = (1, 1, 1, 1)
nt.links.new(tc.outputs["Object"], n1.inputs["Vector"]); nt.links.new(tc.outputs["Object"], n2.inputs["Vector"])
nt.links.new(n1.outputs["Fac"], r1.inputs["Fac"]); nt.links.new(n2.outputs["Fac"], r2.inputs["Fac"])
nt.links.new(r1.outputs["Color"], mix.inputs[1]); nt.links.new(r2.outputs["Color"], mix.inputs[2])
nt.links.new(mix.outputs["Color"], b.inputs["Base Color"])
b.inputs["Roughness"].default_value = 0.46
for name, val in (("Subsurface Weight", 0.12), ("Subsurface Radius", (0.9, 0.5, 0.3)), ("Coat Weight", 0.05)):
    if name in b.inputs:
        b.inputs[name].default_value = val
n3 = nt.nodes.new("ShaderNodeTexNoise"); n3.inputs["Scale"].default_value = 420
bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.045
nt.links.new(tc.outputs["Object"], n3.inputs["Vector"]); nt.links.new(n3.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
egg.data.materials.append(m)

def area(loc, energy, size, color=(1, 1, 1)):
    bpy.ops.object.light_add(type="AREA", location=loc)
    l = bpy.context.object; l.data.energy = energy; l.data.size = size; l.data.color = color
    d = [-(c - t) for c, t in zip(loc, (0, 0, 1.2))]
    import mathutils
    l.rotation_euler = mathutils.Vector(d).to_track_quat("-Z", "Y").to_euler()
area((-3.6, -5.2, 5.6), 900, 4.5, (1, 0.96, 0.9))     # luce calda del tramonto, da sinistra in alto
area((4.6, -3.6, 1.6), 160, 5, (0.85, 0.92, 1))        # schiarita fredda da destra
area((2.4, 4.6, 4.2), 520, 3, (1, 0.9, 0.75))          # controluce
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (0.5, 0.5, 0.5, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.22

bpy.ops.object.camera_add(location=(0, -10, 1.25), rotation=(math.radians(90), 0, 0))
cam = bpy.context.object; cam.data.type = "ORTHO"; cam.data.ortho_scale = 3.8; sc.camera = cam

for i in range(N):
    if only is not None and i != only:
        continue
    th = math.radians(-AMAX + i * 2 * AMAX / (N - 1))
    egg.rotation_euler = (0, th, 0.9 * th + 0.6)
    sc.render.filepath = f"{out}/egg_{i:03d}.png"
    bpy.ops.render.render(write_still=True)
