# Encodes a rendered PNG frame sequence into web videos with Blender's built-in ffmpeg
# (no separate ffmpeg install needed).
#   blender -b --factory-startup -P design/blender/encode_loop.py -- <frames_dir> <out_dir> <name> [fps] [poster: first|last] [alpha|-] [percent] [quality]
# Writes <name>.webm (VP9), <name>.mp4 (H.264) and <name>.webp (poster still).
# With "alpha" (frames rendered with a transparent background): <name>.webm keeps the transparency
# (VP9 alpha: Chrome, Edge, Firefox), no .mp4 (H.264 has no alpha), and a transparent .webp poster
# that browsers without VP9 alpha (Safari) show instead.
import bpy, os, sys

args = sys.argv[sys.argv.index("--") + 1:]
frames_dir, out_dir, name = (os.path.abspath(args[0]), os.path.abspath(args[1]), args[2])
fps = int(args[3]) if len(args) > 3 else 24
poster = args[4] if len(args) > 4 else "first"
alpha = len(args) > 5 and args[5] == "alpha"
percent = int(args[6]) if len(args) > 6 else 100   # output size, % of the frames
quality = args[7] if len(args) > 7 else "HIGH"      # ffmpeg constant rate factor preset
files = sorted(f for f in os.listdir(frames_dir) if f.lower().endswith(".png"))
os.makedirs(out_dir, exist_ok=True)

first = bpy.data.images.load(os.path.join(frames_dir, files[0])); W, H = first.size

sc = bpy.context.scene
sc.render.fps = fps
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.resolution_percentage = percent
sc.view_settings.view_transform = "Standard"
sc.sequence_editor_create()
strip = sc.sequence_editor.strips.new_image("frames", os.path.join(frames_dir, files[0]), 1, 1)
for f in files[1:]:
    strip.elements.append(f)
sc.frame_start, sc.frame_end = 1, len(files)

r = sc.render
if hasattr(r.image_settings, "media_type"):  # Blender 5.x splits image vs video output
    r.image_settings.media_type = "VIDEO"
r.image_settings.file_format = "FFMPEG"
ff = r.ffmpeg
ff.audio_codec = "NONE"
ff.gopsize = fps

def encode(container, codec, ext, quality, rgba=False):
    ff.format = container
    ff.codec = codec
    ff.constant_rate_factor = quality
    ff.ffmpeg_preset = "BEST"
    r.image_settings.color_mode = "RGBA" if rgba else "RGB"
    r.filepath = os.path.join(out_dir, name + "." + ext)
    r.use_file_extension = False
    bpy.ops.render.render(animation=True)

if alpha:
    sc.render.film_transparent = True   # keep the strip's alpha all the way to the output
    encode("WEBM", "WEBM", "webm", quality, rgba=True)
else:
    encode("MPEG4", "H264", "mp4", quality)
    encode("WEBM", "WEBM", "webm", quality)

# Poster still as WebP: first frame for loops, last frame for one-shot animations.
img = bpy.data.images.load(os.path.join(frames_dir, files[0] if poster == "first" else files[-1]))
if hasattr(sc.render.image_settings, "media_type"):
    sc.render.image_settings.media_type = "IMAGE"
sc.render.image_settings.file_format = "WEBP"
sc.render.image_settings.color_mode = "RGBA" if alpha else "RGB"
sc.render.image_settings.quality = 85
img.save_render(os.path.join(out_dir, name + ".webp"), scene=sc)
print("ENCODED", sorted(f for f in os.listdir(out_dir) if f.startswith(name)))
