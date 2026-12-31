import { BufferGeometry, Color, Float32BufferAttribute, ShapeUtils, Vector2, type Curve, type Shape } from "three";

function flatten(curves: Curve<Vector2>[], tolerance: number) {
  const out = [curves[0].getPoint(0)];
  const split = (c: Curve<Vector2>, t0: number, t1: number, a: Vector2, b: Vector2, depth: number) => {
    const t = (t0 + t1) / 2,
      m = c.getPoint(t);
    if (depth < 5 && (depth < 1 || m.distanceTo(a.clone().lerp(b, 0.5)) > tolerance)) {
      split(c, t0, t, a, m, depth + 1);
      split(c, t, t1, m, b, depth + 1);
    } else out.push(b);
  };
  for (const c of curves) {
    const a = c.getPoint(0),
      b = c.getPoint(1);
    if ("isLineCurve" in c) out.push(b);
    else split(c, 0, 1, a, b, 0);
  }
  return out.filter((p, i) => p.distanceTo(out[(i + 1) % out.length]) > tolerance * 0.2);
}

// Keeps the SVG outline as the exact top face and flares the chamfer outwards, so thin strokes stay intact and gain a wider foot.
export function extrude(
  shapes: Shape[],
  o: {
    k: number;
    cx: number;
    cy: number;
    z0: number;
    z1: number;
    bevel: number;
    draft: number;
    tolerance: number;
    top: Color;
    edge: Color;
    wall: Color;
    foot: Color;
    floor: Color;
    floorDepth: number;
    keep: number;
  },
) {
  const pos: number[] = [],
    nor: number[] = [],
    col: number[] = [];
  const v = (x: number, y: number, z: number, nx: number, ny: number, nz: number, c: Color) => {
    const l = Math.hypot(nx, ny, nz);
    pos.push(x, y, z);
    nor.push(nx / l, ny / l, nz / l);
    col.push(c.r, c.g, c.b);
  };
  const all: Vector2[][][] = [];
  for (const shape of shapes) {
    const loops = [shape, ...shape.holes].map((path, i) => {
      const pts = flatten(path.curves as Curve<Vector2>[], o.tolerance).map(
        (p) => new Vector2((p.x - o.cx) * o.k, (o.cy - p.y) * o.k),
      );
      return ShapeUtils.isClockWise(pts) === i > 0 ? pts : pts.reverse();
    });
    all.push(loops);
  }
  const edges = all.flat().flatMap((l) => l.map((a, i) => [a, l[(i + 1) % l.length]] as const));
  // Width of the gap an edge opens into, so facing flares never close a letter or a slit.
  const gap = (a: Vector2, b: Vector2, n: Vector2) => {
    const x = (a.x + b.x) / 2,
      y = (a.y + b.y) / 2;
    let best = 1;
    for (const [p, q] of edges) {
      const ex = q.x - p.x,
        ey = q.y - p.y,
        det = n.x * ey - n.y * ex;
      if (Math.abs(det) < 1e-9) continue;
      const wx = p.x - x,
        wy = p.y - y,
        t = (wx * ey - wy * ex) / det,
        s = (wx * n.y - wy * n.x) / det;
      if (t > 1e-4 && t < best && s >= 0 && s <= 1) best = t;
    }
    return best;
  };
  for (const loops of all) {
    loops.forEach((loop, li) => {
      const n = loop.length;
      const out = loop.map((a, i) => {
        const d = loop[(i + 1) % n].clone().sub(a).normalize();
        return new Vector2(d.y, -d.x);
      });
      const flare = loop.map((_, i) => {
        const a = out[(i + n - 1) % n],
          b = out[i],
          m = a.clone().add(b);
        if (m.length() < 0.3) return b.clone();
        m.normalize();
        return m.multiplyScalar(Math.min(1.5, 1 / m.dot(b)));
      });
      const room = out.map((e, i) => Math.max(0, gap(loop[i], loop[(i + 1) % n], e) * 0.25 - o.keep));
      const lim = room.map((r, i) => Math.min(1, r / (o.bevel + o.draft), room[(i + n - 1) % n] / (o.bevel + o.draft)));
      const rows = [
        [0, o.z1, 2.2, o.edge],
        [o.bevel, o.z1 - o.bevel, 0.45, o.edge],
        [o.bevel, o.z1 - o.bevel, 0.1, o.wall],
        [o.bevel + o.draft, o.z0, 0.1, o.foot],
      ] as [number, number, number, Color][];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n,
          e = out[i],
          p = out[(i + n - 1) % n],
          q = out[j];
        const na = e.dot(p) > 0.8 ? e.clone().add(p).normalize() : e,
          nb = e.dot(q) > 0.8 ? e.clone().add(q).normalize() : e;
        for (const r of [0, 2]) {
          const [d0, z0, t0, c0] = rows[r],
            [d1, z1, t1, c1] = rows[r + 1],
            a = loop[i],
            b = loop[j],
            fa = flare[i].clone().multiplyScalar(lim[i]),
            fb = flare[j].clone().multiplyScalar(lim[j]);
          const A = () => v(a.x + fa.x * d1, a.y + fa.y * d1, z1, na.x, na.y, t1, c1),
            B = () => v(b.x + fb.x * d1, b.y + fb.y * d1, z1, nb.x, nb.y, t1, c1);
          const C = () => v(b.x + fb.x * d0, b.y + fb.y * d0, z0, nb.x, nb.y, t0, c0),
            D = () => v(a.x + fa.x * d0, a.y + fa.y * d0, z0, na.x, na.y, t0, c0);
          A();
          B();
          C();
          A();
          C();
          D();
        }
      }
      if (li > 0) {
        const area = Math.abs(ShapeUtils.area(loop)),
          per = loop.reduce((s, p, i) => s + p.distanceTo(loop[(i + 1) % n]), 0),
          w = (2 * area) / per;
        const z = o.z1 - w * o.floorDepth,
          r = loop.slice().reverse();
        if (z > o.z0)
          for (const f of ShapeUtils.triangulateShape(r, [])) for (const q of f) v(r[q].x, r[q].y, z, 0, 0, 1, o.floor);
      }
    });
    const flat = loops.flat();
    for (const f of ShapeUtils.triangulateShape(loops[0], loops.slice(1)))
      for (const q of f) v(flat[q].x, flat[q].y, o.z1, 0, 0, 1, o.top);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  g.setAttribute("color", new Float32BufferAttribute(col, 3));
  return g;
}
