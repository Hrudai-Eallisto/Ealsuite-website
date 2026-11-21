# Builds the 3D EalSuite logo mark in the current Blender session.
# Shape: two rounded-quad loops fitted to the official logo (logo_shape.json, image px, y down;
# per loop: 4 centreline corners, stroke width, outer corner radius, inner corner radius).
# Colours: sampled from the logo artwork.
#   exec(open(r"<repo>/design/blender/build_logo.py").read())  -> returns build(scene)
import bpy, json, os, math
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)) if "__file__" in dir() else r"C:\Users\hrudai_04\OneDrive - EalSuite\GitHub Repositories\ealsuite-website\design\blender"
SHAPE = json.load(open(os.path.join(HERE, "logo_shape.json")))
CENTRE = (79.0, 105.0)   # mark centre in image px
PX = 0.01                # 100 px = 1 Blender unit (mark is ~1.9 units tall)

COLOURS = {"teal": "#48A09E", "olive": "#AE9732", "red": "#D24A4F", "orange": "#D77A29"}
# Base colours fed to the shader so the flat front faces RENDER as COLOURS under the studio
# lighting set up by setup_studio() (white surroundings add a slight veil; this cancels it).
RENDER_BASE = {"teal": "#42A3A1", "olive": "#B29A25", "red": "#D8444A", "orange": "#E68018"}
# Colour split lines (mark units): dot(p, n) > c  -> accent colour
SPLITS = {"top": ((0.6, 0.8), 0.798, "teal", "olive"), "bot": ((0.433, -0.901), 0.608, "red", "orange")}

def lin(h):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [(x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1.0]

def shrink(P, r):
    c = P.mean(0); L = []; n = len(P)
    for i in range(n):
        p, q = P[i], P[(i + 1) % n]; d = q - p
        nrm = np.array([-d[1], d[0]]) / np.hypot(*d)
        if np.dot(c - p, nrm) < 0: nrm = -nrm
        L.append((p + nrm * r, d))
    Q = []
    for i in range(n):
        (p1, d1), (p2, d2) = L[i - 1], L[i]
        t = np.linalg.solve(np.array([d1, -d2]).T, p2 - p1)
        Q.append(p1 + d1 * t[0])
    return np.array(Q)

def rounded_poly(P, r, seg=24):
    Q = shrink(P, r); c = Q.mean(0); pts = []; n = len(Q)
    def outn(p, q):
        d = q - p; nn = np.array([d[1], -d[0]]) / np.hypot(*d)
        return nn if np.dot(nn, (p + q) / 2 - c) > 0 else -nn
    for i in range(n):
        n1, n2 = outn(Q[i - 1], Q[i]), outn(Q[i], Q[(i + 1) % n])
        a1, a2 = math.atan2(n1[1], n1[0]), math.atan2(n2[1], n2[0])
        da = (a2 - a1 + math.pi) % (2 * math.pi) - math.pi
        for k in range(seg + 1):
            ang = a1 + da * k / seg
            pts.append(Q[i] + r * np.array([math.cos(ang), math.sin(ang)]))
    return np.array(pts)

# In the logo the loops meet along a flat horizontal seam (image y ~103.9) with a hairline gap.
# The loops overlap by ~1.5 px across the seam (and the bottom loop is a hair thicker so it sits in
# front there): this hides the bevel groove that otherwise reads as a gap between the two loops.
WAIST = {"top": ("below", 104.6), "bot": ("above", 103.1)}
SEAM_FRONT = {"top": 0.0, "bot": 0.004}
WAIST_R = 0.0

def clip_half(pts, keep, y0):
    """Sutherland-Hodgman clip of a closed polygon (image px) against a horizontal line."""
    ins = (lambda p: p[1] <= y0) if keep == "below" else (lambda p: p[1] >= y0)
    out = []; n = len(pts)
    for i in range(n):
        a, b = pts[i - 1], pts[i]
        if ins(b):
            if not ins(a):
                t = (y0 - a[1]) / (b[1] - a[1]); out.append(a + (b - a) * t)
            out.append(b)
        elif ins(a):
            t = (y0 - a[1]) / (b[1] - a[1]); out.append(a + (b - a) * t)
    return np.array(out)

def fillet_poly(P, radii, seg=24):
    """Convex polygon with each corner rounded by its own radius (0 = sharp)."""
    pts = []; n = len(P)
    for i in range(n):
        V, prev, nxt = P[i], P[i - 1], P[(i + 1) % n]
        r = radii[i]
        if r <= 0: pts.append(V); continue
        u1 = (prev - V) / np.hypot(*(prev - V)); u2 = (nxt - V) / np.hypot(*(nxt - V))
        th = math.acos(np.clip(np.dot(u1, u2), -1, 1))
        t = r / math.tan(th / 2); b = (u1 + u2) / np.hypot(*(u1 + u2))
        C = V + b * (r / math.sin(th / 2))
        T1, T2 = V + u1 * t, V + u2 * t
        a1 = math.atan2(*(T1 - C)[::-1]); a2 = math.atan2(*(T2 - C)[::-1])
        da = (a2 - a1 + math.pi) % (2 * math.pi) - math.pi
        for k in range(seg + 1):
            ang = a1 + da * k / seg
            pts.append(C + r * np.array([math.cos(ang), math.sin(ang)]))
    return np.array(pts)

def to_mark(pts):
    return [((x - CENTRE[0]) * PX, (CENTRE[1] - y) * PX) for x, y in pts]

def loop_material(name, split):
    (nx, ny), c, base, accent = split
    m = bpy.data.materials.new(name); m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    bsdf = N["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = 0.35
    bsdf.inputs["Specular IOR Level"].default_value = 0.12
    bsdf.inputs["Coat Weight"].default_value = 0.08
    bsdf.inputs["Coat Roughness"].default_value = 0.08
    tc = N.new("ShaderNodeTexCoord")
    dot = N.new("ShaderNodeVectorMath"); dot.operation = "DOT_PRODUCT"
    dot.inputs[1].default_value = (nx, ny, 0)
    mr = N.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = c - 0.012; mr.inputs["From Max"].default_value = c + 0.012
    mix = N.new("ShaderNodeMix"); mix.data_type = "RGBA"
    mix.inputs[6].default_value = lin(RENDER_BASE[base]); mix.inputs[7].default_value = lin(RENDER_BASE[accent])
    L.new(tc.outputs["Object"], dot.inputs[0]); L.new(dot.outputs["Value"], mr.inputs["Value"])
    L.new(mr.outputs["Result"], mix.inputs["Factor"]); L.new(mix.outputs[2], bsdf.inputs["Base Color"])
    return m

def build(scene, depth=0.09, bevel=0.022, name_prefix="Logo"):
    col = scene.collection
    root = bpy.data.objects.new(name_prefix + "_Mark", None); col.objects.link(root)
    loops = {}
    for key in ("top", "bot"):
        prm = SHAPE[key]; P = np.array(prm[:8]).reshape(4, 2); w, ro, ri = prm[8], prm[9], prm[10]
        # Image y grows downwards: the top loop keeps y <= seam, the bottom loop y >= seam.
        # Corner D (index 3) sits on the waist seam, so it stays sharp and is cut flat by the seam.
        outer = clip_half(fillet_poly(shrink(P, -w / 2), [ro, ro, ro, WAIST_R]), *WAIST[key])
        inner = rounded_poly(shrink(P, w / 2), ri)[::-1]   # hole runs the other way so bevel/offset go into the material
        def area(p): return 0.5 * np.sum(p[:, 0] * np.roll(p[:, 1], -1) - np.roll(p[:, 0], -1) * p[:, 1])
        if np.sign(area(outer)) == np.sign(area(inner)): inner = inner[::-1]
        cu = bpy.data.curves.new(f"{name_prefix}_{key}", "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"
        for pts in (outer, inner):
            sp = cu.splines.new("POLY"); mp = to_mark(pts); sp.points.add(len(mp) - 1)
            for i, (x, y) in enumerate(mp): sp.points[i].co = (x, y, 0, 1)
            sp.use_cyclic_u = True
        cu.extrude = depth + SEAM_FRONT[key]; cu.bevel_depth = bevel; cu.bevel_resolution = 5; cu.offset = -bevel
        cu.materials.append(loop_material(f"{name_prefix}_{key}_mat", SPLITS[key]))
        tmp = bpy.data.objects.new(f"{name_prefix}_{key}_curve", cu); col.objects.link(tmp)
        # Bake to a mesh with smooth-by-angle shading: round bevels, crisp faces.
        dg = bpy.context.evaluated_depsgraph_get(); dg.update()
        me = bpy.data.meshes.new_from_object(tmp.evaluated_get(dg)); me.name = f"{name_prefix}_{key}"
        bpy.data.objects.remove(tmp); bpy.data.curves.remove(cu)
        me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(35))
        ob = bpy.data.objects.new(f"{name_prefix}_{key}", me); col.objects.link(ob); ob.parent = root
        loops[key] = ob
    return root, loops
