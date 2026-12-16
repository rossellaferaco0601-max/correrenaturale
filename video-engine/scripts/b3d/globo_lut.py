"""Curva di resa «Filmic, Medium High Contrast» di Blender campionata in una tabella (work/globo/filmic_lut.npy), per comporre
le lastre lineari della palla di neve fuori da Blender con la stessa resa del render. Uso: blender -b -P scripts/b3d/globo_lut.py"""
import bpy, os, numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
N = 4096; x = (np.arange(N) / (N - 1)) ** 3 * 16.0           # valori lineari 0-16, fitti nelle ombre
sc = bpy.context.scene; sc.view_settings.view_transform = "Filmic"; sc.view_settings.look = "Medium High Contrast"
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_depth = "16"; sc.render.image_settings.color_mode = "RGB"
im = bpy.data.images.new("ramp", N, 1, float_buffer=True, alpha=False)
im.pixels.foreach_set(np.stack([x, x, x, np.ones(N)], 1).astype(np.float32).ravel())
p = os.path.join(ROOT, "work", "globo", "_lut.png"); im.save_render(p, scene=sc)
out = bpy.data.images.load(p); out.colorspace_settings.name = "Non-Color"; buf = np.empty(N * 4, np.float32); out.pixels.foreach_get(buf)
np.save(os.path.join(ROOT, "work", "globo", "filmic_lut.npy"), np.stack([x, buf.reshape(N, 4)[:, 0]]).astype(np.float32)); os.remove(p)
print("LUT", buf.reshape(N, 4)[[0, 500, 1500, 2500, 4095], 0], x[[0, 500, 1500, 2500, 4095]])
