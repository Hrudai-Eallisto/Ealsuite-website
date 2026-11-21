# Builds the two logo animations in design/blender/ealsuite-logo.blend:
#   Logo_HeroLoop  6 s seamless loop for the home hero (1200x900, 24 fps)
#   Logo_Intro     1.8 s intro: mark pops up, swirls once and lands flat, ring + sparks (1080x1080, 30 fps)
# Run inside Blender:  exec(open(r"<repo>/design/blender/scenes_logo.py").read())
import bpy, math, os
from mathutils import Vector

HERE = r"C:\Users\hrudai_04\OneDrive - EalSuite\GitHub Repositories\ealsuite-website\design\blender"
G = {"__file__": os.path.join(HERE, "build_logo.py")}
exec(open(G["__file__"]).read(), G)
lin = G["lin"]

def clear_scene(name):
    sc = bpy.data.scenes.get(name)
    if sc:
        for o in list(sc.objects): bpy.data.objects.remove(o)
    else:
        sc = bpy.data.scenes.new(name)
    return sc

def setup_studio(sc, res, fps, frames, samples=64):
    sc.render.engine = "CYCLES"; sc.cycles.device = "GPU"; sc.cycles.samples = samples
    sc.cycles.use_denoising = True; sc.cycles.max_bounces = 6
    sc.view_settings.view_transform = "Standard"; sc.view_settings.look = "None"
    sc.render.resolution_x, sc.render.resolution_y = res; sc.render.resolution_percentage = 100
    sc.render.fps = fps; sc.frame_start, sc.frame_end = 1, frames
    sc.render.image_settings.file_format = "PNG"
    w = bpy.data.worlds.get("Studio") or bpy.data.worlds.new("Studio"); sc.world = w; w.use_nodes = True
    nt = w.node_tree; N, L = nt.nodes, nt.links
    for n in list(N):
        if n.type != "OUTPUT_WORLD": N.remove(n)
    out = [n for n in N if n.type == "OUTPUT_WORLD"][0]
    lp = N.new("ShaderNodeLightPath"); light = N.new("ShaderNodeBackground"); cam = N.new("ShaderNodeBackground"); mix = N.new("ShaderNodeMixShader")
    light.name = "LightBG"; light.inputs[0].default_value = (1, 1, 1, 1)
    light.inputs[1].default_value = 0.76   # calibrated: flat faces render as the logo colours
    cam.inputs[0].default_value = (1, 1, 1, 1); cam.inputs[1].default_value = 1.0         # pure white behind the logo, so the video multiplies cleanly onto the page
    L.new(lp.outputs["Is Camera Ray"], mix.inputs[0]); L.new(light.outputs[0], mix.inputs[1]); L.new(cam.outputs[0], mix.inputs[2]); L.new(mix.outputs[0], out.inputs[0])
    def area(name, energy, size, loc, rot):
        d = bpy.data.lights.new(name, "AREA"); d.energy = energy; d.size = size
        o = bpy.data.objects.new(name, d); sc.collection.objects.link(o); o.location = loc
        o.rotation_euler = [math.radians(a) for a in rot]; return o
    area(sc.name + "_Key", 86, 3, (-3, -4, 3), (55, 0, -40))
    area(sc.name + "_Rim", 220, 1.5, (3.5, 1.5, 1.5), (70, 0, 115))

def camera(sc, dist, lens=85):
    cd = bpy.data.cameras.new(sc.name + "_Cam"); cd.lens = lens
    cam = bpy.data.objects.new(sc.name + "_Cam", cd); sc.collection.objects.link(cam); sc.camera = cam
    cam.location = (0, -dist, 0); cam.rotation_euler = (math.radians(90), 0, 0)
    return cam

def key(ob, path, frame, value, index=-1):
    if index >= 0:
        getattr(ob, path)[index] = value
    else:
        setattr(ob, path, value)
    ob.keyframe_insert(path, index=index, frame=frame)

def fcurves(ob):
    ad = ob.animation_data
    if not ad or not ad.action: return []
    act = ad.action
    if hasattr(act, "fcurves") and len(act.fcurves): return list(act.fcurves)
    out = []
    for layer in getattr(act, "layers", []):
        for strip in layer.strips:
            for cb in strip.channelbags: out += list(cb.fcurves)
    return out

def set_interp(ob, interp="BEZIER", easing="AUTO", back=None):
    for fc in fcurves(ob):
        for k in fc.keyframe_points:
            k.interpolation = interp; k.easing = easing
            if back is not None: k.back = back

# ---------------------------------------------------------------- hero loop
def build_hero():
    sc = clear_scene("Logo_HeroLoop"); bpy.context.window.scene = sc
    F = 144
    setup_studio(sc, (1200, 900), 24, F)
    camera(sc, 9.5)
    root, loops = G["build"](sc, name_prefix="Hero")
    # Transparent background: the video carries alpha, so it sits on the page with no box or halo.
    sc.render.film_transparent = True
    sc.render.image_settings.color_mode = "RGBA"
    # Float: a slow figure-eight sway and a gentle bob; the mark stays in one piece.
    # Whole numbers of sine periods over F frames, so the loop is seamless.
    for f in range(1, F + 2, 2):
        t = (f - 1) / F
        s1 = math.sin(2 * math.pi * t)
        root.rotation_euler = (math.radians(90 - 8 + 6 * math.sin(4 * math.pi * t)), 0, math.radians(18 * s1))
        root.location = (0, 0, 0.06 * math.sin(4 * math.pi * t + 0.6))
        root.keyframe_insert("rotation_euler", frame=f); root.keyframe_insert("location", frame=f)
    set_interp(root, "BEZIER")
    return sc

# ---------------------------------------------------------------- intro
def emission_mat(name, hexcol, strength=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    for n in list(N):
        if n.type != "OUTPUT_MATERIAL": N.remove(n)
    out = [n for n in N if n.type == "OUTPUT_MATERIAL"][0]
    em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = lin(hexcol); em.inputs[1].default_value = strength
    tr = N.new("ShaderNodeBsdfTransparent")
    mx = N.new("ShaderNodeMixShader"); mx.name = "Fade"
    L.new(tr.outputs[0], mx.inputs[1]); L.new(em.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], out.inputs[0])
    return m

def fade_key(mat, frame, value):
    s = mat.node_tree.nodes["Fade"].inputs[0]; s.default_value = value
    s.keyframe_insert("default_value", frame=frame)

def build_intro():
    sc = clear_scene("Logo_Intro"); bpy.context.window.scene = sc
    F = 54
    setup_studio(sc, (1080, 1080), 30, F)
    sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = 0.5   # smears the fast part of the swirl
    camera(sc, 9.0)                      # mark is ~50% of frame height when flat
    root, loops = G["build"](sc, name_prefix="Intro")
    LAND = 34                             # frame the swirl comes to rest, flat to camera

    # 1) Pop: the whole mark scales up from nothing with a small overshoot.
    key(root, "scale", 1, (0.0, 0.0, 0.0)); key(root, "scale", 17, (1, 1, 1))
    for fc in fcurves(root):
        for k in fc.keyframe_points:
            k.interpolation = "BACK"; k.easing = "EASE_OUT"; k.back = 1.6
    # 2) Swirl: one full turn around the vertical axis, decelerating, with a slight tilt that
    #    levels out, ending exactly like the flat 2D logo.
    key(root, "rotation_euler", 1, (math.radians(90 - 22), 0, math.radians(-360)))
    key(root, "rotation_euler", LAND, (math.radians(90), 0, 0))
    for fc in fcurves(root):
        if fc.data_path == "rotation_euler":
            for k in fc.keyframe_points:
                k.interpolation = "CUBIC"; k.easing = "EASE_OUT"

    LOCK = LAND
    # 3) Landing accent: a thin ring expanding behind the mark, plus sparks in the logo colours.
    bpy.ops.mesh.primitive_torus_add(major_radius=1.0, minor_radius=0.012, major_segments=96, minor_segments=8)
    ring = bpy.context.active_object; ring.name = "Intro_Ring"
    for c in ring.users_collection: c.objects.unlink(ring)
    sc.collection.objects.link(ring)
    ring.rotation_euler = (math.radians(90), 0, 0); ring.location = (0, 0.3, 0)
    rm = emission_mat("Intro_RingMat", G["COLOURS"]["orange"], 1.0); ring.data.materials.append(rm)
    key(ring, "scale", LOCK - 1, (0.05, 0.05, 0.05)); key(ring, "scale", LOCK + 16, (1.7, 1.7, 1.7))
    set_interp(ring, "EXPO", "EASE_OUT")
    fade_key(rm, 1, 0); fade_key(rm, LOCK - 1, 0); fade_key(rm, LOCK, 1); fade_key(rm, LOCK + 16, 0)

    sparks = [("teal", (-1.35, 0.5)), ("olive", (1.1, 1.35)), ("red", (-1.3, -0.7)), ("orange", (1.35, -1.1)),
              ("teal", (0.2, 1.55)), ("olive", (1.6, 0.25)), ("red", (-0.4, -1.55)), ("orange", (-1.55, -0.1))]
    for i, (cname, (dx, dz)) in enumerate(sparks):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.075 if i < 4 else 0.05, segments=24, ring_count=12)
        sp = bpy.context.active_object; sp.name = f"Intro_Spark_{i}_{cname}"
        for c in sp.users_collection: c.objects.unlink(sp)
        sc.collection.objects.link(sp)
        m = bpy.data.materials.get(f"Intro_SparkMat_{cname}") or emission_mat(f"Intro_SparkMat_{cname}", G["COLOURS"][cname], 1.0)
        sp.data.materials.append(m)
        key(sp, "location", LOCK, (0, 0.2, 0)); key(sp, "location", LOCK + 20, (dx, 0.2, dz))
        key(sp, "scale", LOCK - 1, (0, 0, 0)); key(sp, "scale", LOCK + 2, (1, 1, 1)); key(sp, "scale", LOCK + 20, (0, 0, 0))
        set_interp(sp, "EXPO", "EASE_OUT")
    return sc

def build_all(save=True):
    h = build_hero(); i = build_intro()
    for s in list(bpy.data.scenes):
        if s.name not in ("Logo_HeroLoop", "Logo_Intro"):
            bpy.data.scenes.remove(s)
    if save:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "ealsuite-logo.blend"))
    return h, i
