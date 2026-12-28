/* NVKTOOL: mô hình 3D xoay được ở thẻ đầu trang. Dùng three.js r147 (giấy phép MIT, vendor/three.min.js).
   Ảnh tĩnh luôn hiện trước; 3D chỉ tải khi thẻ vào màn hình, máy không có WebGL thì giữ ảnh. */
(() => {
  'use strict';

  const V = '?v=20261229e';
  const RAD = Math.PI / 180;

  // Góc nhìn đầu tiên trùng góc của ảnh tĩnh. si / sky / exp: nắng, trời, phơi sáng
  const MODELS = {
    nmk: { build: buildNmk, yaw: -50, pitch: 20, fov: 24, dist: 15.8, tz: 0.7, r: 4.6, sun: [-105, 52], si: 2.0, sky: 1.5, exp: 0.86, min: 6, max: 60 },
    nad: { build: buildNad, yaw: -62, pitch: 42, fov: 24, dist: 44.8, tz: -3.7, r: 12, sun: [-115, 55], si: 2.0, sky: 1.35, exp: 0.86, min: 24, max: 72 },
    vkht: { build: buildVkht, yaw: -58, pitch: 36, fov: 24, dist: 24.7, tz: 0.4, r: 6.6, sun: [-118, 50], si: 2.0, sky: 1.5, exp: 0.86, min: 14, max: 72 }
  };

  // ---------- đồ nghề dựng hình ----------
  function kit(T, renderer) {
    const loader = new T.TextureLoader();
    const cache = {};
    const K = { T };
    K.tex = (name, color = true) => cache[name] || (cache[name] = new Promise((ok, bad) => loader.load('models/' + name + V, t => {
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      if (color) t.encoding = T.sRGBEncoding;
      ok(t);
    }, undefined, bad)));
    K.mat = o => new T.MeshStandardMaterial(Object.assign({ roughness: 1, metalness: 0 }, o));
    K.v2 = (x, y) => new T.Vector2(x, y);

    // Trời giả cho thép có ánh phản chiếu
    K.env = () => {
      if (K._env) return K._env;
      const g = new T.SphereGeometry(10, 24, 16), p = g.attributes.position, c = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        const z = p.getZ(i) / 10, a = z > 0 ? [0.55 + 0.75 * z, 0.62 + 0.75 * z, 0.74 + 0.75 * z] : [0.30 + 0.2 * z, 0.30 + 0.2 * z, 0.33 + 0.2 * z];
        c.set(a, i * 3);
      }
      g.setAttribute('color', new T.BufferAttribute(c, 3));
      const s = new T.Scene();
      s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
      const pm = new T.PMREMGenerator(renderer);
      K._env = pm.fromScene(s, 0.04).texture;
      pm.dispose();
      return K._env;
    };

    // UV theo kích thước thật (m); ku, kv: số lần lặp mỗi mét
    K.uv = (g, ku, kv = ku) => {
      if (g.index) g = g.toNonIndexed();
      g.computeVertexNormals();
      const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2);
      for (let i = 0; i < p.count; i++) {
        const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
        const a = az > ax && az > ay ? [p.getX(i), p.getY(i)] : ax > ay ? [p.getY(i), p.getZ(i)] : [p.getX(i), p.getZ(i)];
        u[2 * i] = a[0] * ku;
        u[2 * i + 1] = a[1] * kv;
      }
      g.setAttribute('uv', new T.BufferAttribute(u, 2));
      return g;
    };

    // Gom nhiều khối cùng vật liệu thành một lưới
    K.bag = () => {
      const P = [], N = [], U = [], C = [];
      const bag = {
        add(g, m4, color = [1, 1, 1]) {
          if (g.index) g = g.toNonIndexed();
          if (m4) g.applyMatrix4(m4);
          const a = g.attributes;
          for (let i = 0; i < a.position.array.length; i++) { P.push(a.position.array[i]); N.push(a.normal.array[i]); }
          for (let i = 0; i < a.position.count; i++) { U.push(a.uv ? a.uv.getX(i) : 0, a.uv ? a.uv.getY(i) : 0); C.push(color[0], color[1], color[2]); }
          return bag;
        },
        // hộp theo hai góc, vân bám theo tọa độ thật
        box(x0, y0, z0, x1, y1, z1, ku = 1, kv = ku, color) {
          const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
          g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
          return bag.add(K.uv(g, ku, kv), null, color);
        },
        mesh(material) {
          const g = new T.BufferGeometry(), f = (a, n) => new T.Float32BufferAttribute(a, n);
          g.setAttribute('position', f(P, 3)); g.setAttribute('normal', f(N, 3)); g.setAttribute('uv', f(U, 2)); g.setAttribute('color', f(C, 3));
          material.vertexColors = true;
          return K.solid(new T.Mesh(g, material));
        }
      };
      return bag;
    };
    K.solid = o => { o.castShadow = o.receiveShadow = true; return o; };
    K.rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return K;
  }

  // ---------- NMKTOOL: giáo Ringlock tách từ file 3D do tool xuất ----------
  async function buildNmk(K) {
    const { T } = K, G = new T.Group();
    const [d, bt] = await Promise.all([fetch('models/nmk.json' + V).then(r => { if (!r.ok) throw new Error('nmk.json ' + r.status); return r.json(); }), K.tex('be-tong.webp')]);
    const S = new T.Group(), M = new T.Matrix4(), env = K.env(), mats = {};
    S.scale.setScalar(0.001);
    d.g.forEach(o => {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(o.p.map(x => x / o.s), 3));
      if (o.n) g.setAttribute('normal', new T.Float32BufferAttribute(o.n.map(x => x / 50), 3));
      g.setIndex(o.i);
      if (!o.n) g.computeVertexNormals();
      const mat = mats[o.c] || (mats[o.c] = K.mat({ color: new T.Color(o.c).multiplyScalar(0.5), roughness: 0.38, metalness: 0.7, envMap: env, envMapIntensity: 0.8, side: T.DoubleSide }));
      const n = o.m.length / 12, im = new T.InstancedMesh(g, mat, n);
      for (let k = 0; k < n; k++) {
        const m = o.m.slice(k * 12, k * 12 + 12);
        M.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1);
        im.setMatrixAt(k, M);
      }
      im.frustumCulled = false;
      S.add(K.solid(im));
    });
    G.add(S);
    const x = d.size[0] / 2000 + 0.5, y = d.size[1] / 2000 + 0.5;
    G.add(K.bag().box(-x, -y, -0.2, x, y, 0, 0.42).mesh(K.mat({ map: bt, color: 0x3c4760, roughness: 0.95 })));
    return G;
  }

  // ---------- NADTOOL: hố đào cừ Larsen, dầm biên, chống ngang, chống góc H400 ----------
  async function buildNad(K) {
    const { T, bag, mat, v2 } = K, G = new T.Group(), vec = (x, y, z) => new T.Vector3(x, y, z);
    const P = 0.4, NX = 25, NY = 17, LX = NX * P, LY = NY * P, DEP = 2.9, TOP = 0.5, HT = 3.5, GX = 17.8, GY = 14;
    const ox = (GX - LX) / 2, oy = (GY - LY) / 2, D = 0.185, th = 0.0165, rnd = K.rnd(11);
    const [dat, datN, lop, lopN, thep, thepH, bt] = await Promise.all([K.tex('dat.webp'), K.tex('dat-n.webp', false), K.tex('lop-dat.webp'), K.tex('lop-dat-n.webp', false), K.tex('thep-cu.webp'), K.tex('thep-h.webp'), K.tex('be-tong.webp')]);
    const inner = new T.Group();
    inner.position.set(-GX / 2, -GY / 2, 0);
    G.add(inner);

    // Tuyến cừ: bốn phía, cây đầu và cuối quay ra ngoài
    const prof = [[0.022, 0], [0.085, 1], [0.315, 1], [0.378, 0]];
    const sides = [[[ox, oy], [1, 0], [0, 1], NX], [[ox + LX, oy], [0, 1], [-1, 0], NY], [[ox + LX, oy + LY], [-1, 0], [0, -1], NX], [[ox, oy + LY], [0, -1], [1, 0], NY]];
    const line = [], piles = [];
    for (const [o, d, n, N] of sides) for (let i = 0; i < N; i++) {
      const s = i % 2 ? 1 : -1, q = (a, b) => vec(o[0] + d[0] * (i * P + a) + n[0] * b * D * s, o[1] + d[1] * (i * P + a) + n[1] * b * D * s, 0);
      const c = [q(0, 0), ...prof.map(([a, b]) => q(a, b)), q(P, 0)];
      piles.push(c);
      line.push(...c.slice(0, -1));
    }
    const hole = line.map(p => v2(p.x, p.y));

    // Mặt đất: phẳng sát cừ (khe cừ phía hố để trống), gồ ghề ở ngoài
    const soil = mat({ map: dat, normalMap: datN, color: 0x9e9c98 });
    soil.normalScale.set(1.1, 1.1);
    const flat = (g, k) => { const p = g.attributes.position, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[2 * i] = p.getX(i) * k; u[2 * i + 1] = p.getY(i) * k; } g.setAttribute('uv', new T.BufferAttribute(u, 2)); return g; };
    const R = [ox - 0.6, oy - 0.6, ox + LX + 0.6, oy + LY + 0.6];
    const nz = (x, y) => { let s = 0, a = 1; for (let k = 0; k < 5; k++) { const f = 0.55 * 1.93 ** k; s += a * Math.sin(x * f * 1.7 + 1.3 * k + 1.9 * Math.sin(y * f * 0.9 + k)) * Math.cos(y * f * 1.5 - 0.7 * k + 1.6 * Math.sin(x * f * 0.8 + 2 * k)); a *= 0.56; } return s; };
    const sm = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
    const zg = (x, y) => { const d = Math.hypot(Math.max(R[0] - x, x - R[2], 0), Math.max(R[1] - y, y - R[3], 0)), e = Math.min(x, y, GX - x, GY - y); return (nz(x, y) * 0.085 + 0.06 * sm(d / 1.2)) * sm(d / 0.9) * (0.35 + 0.65 * sm(e / 0.8)); };
    const ring = new T.Shape([v2(R[0], R[1]), v2(R[2], R[1]), v2(R[2], R[3]), v2(R[0], R[3])]);
    ring.holes.push(new T.Path(hole));
    inner.add(K.solid(new T.Mesh(flat(new T.ShapeGeometry(ring), 1 / 3.4), soil)));
    const xs = [], ys = [], seg = (a, b, n, o) => { for (let i = 0; i < n; i++) o.push(a + (b - a) * i / n); };
    seg(0, R[0], 26, xs); seg(R[0], R[2], 64, xs); seg(R[2], GX, 26, xs); xs.push(GX);
    seg(0, R[1], 24, ys); seg(R[1], R[3], 46, ys); seg(R[3], GY, 24, ys); ys.push(GY);
    const pos = [], idx = [], W = xs.length;
    ys.forEach(y => xs.forEach(x => pos.push(x, y, zg(x, y))));
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < W - 1; i++) {
      const cx = (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2;
      if (cx > R[0] && cx < R[2] && cy > R[1] && cy < R[3]) continue;
      const a = j * W + i;
      idx.push(a, a + 1, a + W + 1, a, a + W + 1, a + W);
    }
    const gg = new T.BufferGeometry();
    gg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); gg.setIndex(idx); gg.computeVertexNormals();
    inner.add(K.solid(new T.Mesh(flat(gg, 1 / 3.4), soil)));

    // Mặt bên khối đất: các lớp đất
    const lm = mat({ map: lop, normalMap: lopN, color: 0xaeaca8, side: T.DoubleSide });
    let u0 = 0;
    for (const [a, b] of [[[0, 0], [GX, 0]], [[GX, 0], [GX, GY]], [[GX, GY], [0, GY]], [[0, GY], [0, 0]]]) {
      const n = 90, q = [], uv = [], ix = [], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let i = 0; i <= n; i++) {
        const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n, u = (u0 + L * i / n) / 14;
        q.push(x, y, zg(x, y), x, y, -HT); uv.push(u, 1, u, 0);
        if (i < n) ix.push(2 * i, 2 * i + 1, 2 * i + 3, 2 * i, 2 * i + 3, 2 * i + 2);
      }
      u0 += L;
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
      inner.add(K.solid(new T.Mesh(g, lm)));
    }
    const day = K.solid(new T.Mesh(flat(new T.ShapeGeometry(new T.Shape(hole)), 1 / 3), mat({ map: dat, normalMap: datN, color: 0x6f6862 })));
    day.position.z = -DEP;
    inner.add(day);

    // Cừ Larsen: từng cây có bề dày và khóa nối
    const pb = bag();
    piles.forEach(c => {
      const off = s => c.map((p, k) => {
        const u = p.clone().sub(c[Math.max(0, k - 1)]), v = c[Math.min(c.length - 1, k + 1)].clone().sub(p);
        if (!k) u.copy(v);
        if (k === c.length - 1) v.copy(u);
        u.normalize(); v.normalize();
        const n1 = vec(-u.y, u.x, 0), n = n1.clone().add(vec(-v.y, v.x, 0)).normalize();
        return p.clone().addScaledVector(n, s * th / 2 / Math.max(0.5, n.dot(n1)));
      });
      const sh = new T.Shape([...off(1), ...off(-1).reverse()].map(p => v2(p.x, p.y))), h = DEP + 0.08 + TOP + (rnd() - 0.5) * 0.05;
      const g = K.uv(new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }), 1), u = g.attributes.uv, r = rnd() * 9;
      for (let k = 0; k < u.count; k++) u.setXY(k, u.getX(k) * 0.55 + r, u.getY(k) * 0.27 + r * 0.37);
      const f = 0.84 + rnd() * 0.3, col = [f, f * (0.97 + rnd() * 0.04), f * (0.94 + rnd() * 0.07)], down = new T.Matrix4().makeTranslation(0, 0, -DEP - 0.08);
      pb.add(g, down, col);
      const k = new T.CylinderGeometry(0.03, 0.03, h - 0.004, 8);
      k.rotateX(Math.PI / 2);
      pb.add(k, new T.Matrix4().makeTranslation(c[0].x, c[0].y, -DEP - 0.08 + h / 2), col);
    });
    inner.add(pb.mesh(mat({ map: thep, roughness: 0.72, metalness: 0.22, side: T.DoubleSide })));

    // Thép hình H400x400x13x21; nam = bản bụng nằm ngang (dầm biên)
    const hb = bag(), DARK = [0.5, 0.53, 0.58];
    const place = (x, y, z, r) => new T.Matrix4().makeRotationZ(r).setPosition(x, y, z);
    const H = (a, b, nam, goc) => {
      const d = b.clone().sub(a), L = d.length(), B = 0.4, at = place((a.x + b.x) / 2, (a.y + b.y) / 2, a.z, Math.atan2(d.y, d.x));
      const c = goc ? Math.sign((goc.x - a.x) * -d.y + (goc.y - a.y) * d.x) : 0;
      const put = (l, w, h, x, y, z) => {
        const g = new T.BoxGeometry(l, w, h);
        g.translate(x, y, z);
        if (c) { const p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setX(k, p.getX(k) - Math.sign(p.getX(k)) * c * p.getY(k)); }
        hb.add(K.uv(g, 0.8), at);
      };
      if (nam) {
        put(L, 0.021, B, 0, B / 2 - 0.0105, 0); put(L, 0.021, B, 0, -B / 2 + 0.0105, 0); put(L, B - 0.042, 0.013, 0, 0, 0);
        for (let x = -L / 2 + 0.5; x < L / 2 - 0.3; x += 1.2) for (const s of [1, -1]) put(0.012, B - 0.045, 0.17, x, 0, s * 0.092);
      } else { put(L, B, 0.021, 0, 0, B / 2 - 0.0105); put(L, B, 0.021, 0, 0, -B / 2 + 0.0105); put(L, 0.013, B - 0.042, 0, 0, 0); }
    };
    const zw = -0.62, e = D + th / 2 + 0.2, x0 = ox + e, x1 = ox + LX - e, y0 = oy + e, y1 = oy + LY - e;
    H(vec(x0 - 0.2, y0, zw), vec(x1 + 0.2, y0, zw), true); H(vec(x0 - 0.2, y1, zw), vec(x1 + 0.2, y1, zw), true);
    H(vec(x0, y0 + 0.2, zw), vec(x0, y1 - 0.2, zw), true); H(vec(x1, y0 + 0.2, zw), vec(x1, y1 - 0.2, zw), true);
    const ke = (x, y, r) => { const g = new T.ExtrudeGeometry(new T.Shape([v2(0, 0), v2(0.42, 0), v2(0, -0.4)]), { depth: 0.02, bevelEnabled: false }); g.rotateX(Math.PI / 2); g.translate(0, 0.01, 0); hb.add(K.uv(g, 0.8), place(x, y, zw - 0.2, r), DARK); };
    for (let i = 1; i < NX; i += 4) { ke(ox + (i + 0.5) * P, oy + D, Math.PI / 2); ke(ox + (i + 0.5) * P, oy + LY - D, -Math.PI / 2); }
    for (let i = 1; i < NY; i += 4) { ke(ox + D, oy + (i + 0.5) * P, 0); ke(ox + LX - D, oy + (i + 0.5) * P, Math.PI); }
    const jack = bag();
    for (const x of [ox + LX * 0.345, ox + LX * 0.655]) {
      const ya = y0 + 0.2, yb = y1 - 0.2, j = ya + 0.75;
      H(vec(x, j + 0.42, zw), vec(x, yb, zw), false); H(vec(x, ya, zw), vec(x, j, zw), false);
      jack.add(new T.CylinderGeometry(0.13, 0.13, 0.42, 24), new T.Matrix4().makeTranslation(x, j + 0.21, zw));
      for (const y of [ya + 0.015, j, j + 0.42, yb - 0.015]) hb.box(x - 0.23, y - 0.015, zw - 0.23, x + 0.23, y + 0.015, zw + 0.23, 0.8, 0.8, DARK);
    }
    const cb = 1.5;
    for (const [x, y, sx, sy] of [[x0 + 0.2, y0 + 0.2, 1, 1], [x1 - 0.2, y0 + 0.2, -1, 1], [x1 - 0.2, y1 - 0.2, -1, -1], [x0 + 0.2, y1 - 0.2, 1, -1]]) H(vec(x + sx * cb, y, zw), vec(x, y + sy * cb, zw), false, vec(x, y, zw));
    inner.add(hb.mesh(mat({ map: thepH, roughness: 0.55, metalness: 0.35, envMap: K.env(), envMapIntensity: 0.45 })));
    inner.add(jack.mesh(mat({ color: 0x0b2f7a, roughness: 0.45, metalness: 0.2 })));

    // Bê tông lót, đài, cổ cột, thép chờ
    const cx = ox + LX / 2, cy = oy + LY / 2, cb1 = bag();
    const blk = (l, w, z, h, col) => cb1.box(cx - l / 2, cy - w / 2, z, cx + l / 2, cy + w / 2, z + h, 0.5, 0.5, col);
    blk(3.7, 2.5, -DEP, 0.1, [0.72, 0.72, 0.7]); blk(3.4, 2.2, -DEP + 0.1, 0.85); blk(0.7, 0.7, -DEP + 0.95, 0.55);
    inner.add(cb1.mesh(mat({ map: bt, color: 0x9c9c98, roughness: 0.92 })));
    const rb = bag();
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      if (i % 3 && j % 3) continue;
      const g = new T.CylinderGeometry(0.014, 0.014, 0.75, 6);
      g.rotateX(Math.PI / 2);
      rb.add(g, new T.Matrix4().makeTranslation(cx - 0.27 + i * 0.18, cy - 0.27 + j * 0.18, -DEP + 1.87));
    }
    for (let k = 0; k < 3; k++) { const z = -DEP + 1.65 + k * 0.17, a = 0.29, t = 0.006; for (const s of [-0.285, 0.285]) { rb.box(cx - a, cy + s - t, z - t, cx + a, cy + s + t, z + t); rb.box(cx + s - t, cy - a, z - t, cx + s + t, cy + a, z + t); } }
    inner.add(rb.mesh(mat({ color: 0x4a2a1a, roughness: 0.7, metalness: 0.3 })));

    // Đá, cục đất rơi vãi
    const sb = bag(), hsl = new T.Color();
    for (let i = 0; i < 240; i++) {
      const x = rnd() * GX, y = rnd() * GY, s = 0.02 + rnd() ** 3 * 0.075, a = rnd(), b = rnd(), c = rnd();
      if (x > R[0] + 0.2 && x < R[2] - 0.2 && y > R[1] + 0.2 && y < R[3] - 0.2) continue;
      const g = new T.IcosahedronGeometry(s, 1), p = g.attributes.position;
      for (let k = 0; k < p.count; k++) { const f = 0.78 + 0.44 * Math.abs(Math.sin(p.getX(k) * 97 + p.getY(k) * 71 + p.getZ(k) * 53 + i)); p.setXYZ(k, p.getX(k) * f, p.getY(k) * f, p.getZ(k) * f * 0.7); }
      g.computeVertexNormals();
      hsl.setHSL(0.075 + a * 0.02, 0.16 + b * 0.08, 0.07 + c * 0.1);
      sb.add(g, new T.Matrix4().makeTranslation(x, y, zg(x, y) + s * 0.25), [hsl.r, hsl.g, hsl.b]);
    }
    inner.add(sb.mesh(mat({})));
    return G;
  }

  // ---------- VKHT TOOL: tường gạch, cửa, bổ trụ, lanh tô, lớp trát (mặt bằng mẫu 9 x 6 m) ----------
  async function buildVkht(K) {
    const { T, bag, mat } = K, G = new T.Group(), H = 3, t = 0.2, tr = 0.018;
    const [gach, gachN, bt] = await Promise.all([K.tex('gach.webp'), K.tex('gach-n.webp', false), K.tex('be-tong.webp')]);
    const A = new T.Group();
    A.position.set(-4.5, -3, 0);
    G.add(A);
    const br = bag(), co = bag(), pl = bag(), wood = bag(), alu = bag(), glass = bag(), KU = 1 / 0.92, KV = 1 / 0.6;
    const CO = [0.78, 0.79, 0.8];

    // Một bức tường: ax 'x' | 'y', tim f, từ a đến b; op: [tim cửa, rộng, bậu, cao, loại]; p0/p1: trát mặt phía âm / dương
    const wall = (ax, f, a, b, op, p0, p1) => {
      const bx = (bg, u0, u1, z0, z1, d0, d1, ku, kv, c) => { if (u1 - u0 < 0.002 || z1 - z0 < 0.002) return; ax === 'x' ? bg.box(u0, f + d0, z0, u1, f + d1, z1, ku, kv, c) : bg.box(f + d0, u0, z0, f + d1, u1, z1, ku, kv, c); };
      const brick = (u0, u1, z0, z1) => bx(br, u0, u1, z0, z1, -t / 2, t / 2, KU, KV);
      const skin = (u0, u1, z0, z1) => { if (p0) bx(pl, u0, u1, z0, z1, -t / 2 - tr, -t / 2, 0.5); if (p1) bx(pl, u0, u1, z0, z1, t / 2, t / 2 + tr, 0.5); };
      let u = a, s = a;
      for (const [c, w, sill, h, kind] of op.slice().sort((m, n) => m[0] - n[0])) {
        const l = c - w / 2, r = c + w / 2, top = sill + h;
        brick(u, l - t, 0, H); skin(s, l, 0, H);
        for (const q of [l - t, r]) bx(co, q, q + t, 0, H, -t / 2 - 0.001, t / 2 + 0.001, 0.5, 0.5, CO);
        bx(co, l - t - 0.05, r + t + 0.05, top, top + 0.2, -t / 2 - 0.006, t / 2 + 0.006, 0.5, 0.5, CO);
        brick(l, r, top + 0.2, H); skin(l, r, top, H);
        if (sill) { brick(l, r, 0, sill - 0.06); bx(co, l, r, sill - 0.06, sill, -t / 2 - 0.03, t / 2 + 0.03, 0.5, 0.5, CO); skin(l, r, 0, sill - 0.06); }
        const fr = kind === 'd' ? wood : alu, k = kind === 'd' ? 0.055 : 0.05, d = kind === 'd' ? t / 2 + 0.024 : 0.045;
        bx(fr, l, l + k, sill, top, -d, d, 1); bx(fr, r - k, r, sill, top, -d, d, 1); bx(fr, l, r, top - k, top, -d, d, 1);
        if (kind === 'd') {
          const g = new T.BoxGeometry(w - 2 * k, 0.042, h - k - 0.01), pan = new T.Matrix4();
          g.translate((w - 2 * k) / 2, 0, (h - k) / 2);
          const lay = (g2, bag2, col) => bag2.add(K.uv(g2, 1), pan, col);
          const turn = (ax === 'x' ? 0 : Math.PI / 2) + 58 * RAD;
          if (ax === 'x') pan.makeRotationZ(turn).setPosition(l + k, f + 0.03, sill + 0.005); else pan.makeRotationZ(turn).setPosition(f - 0.03, l + k, sill + 0.005);
          lay(g, wood, [1.12, 1.08, 1.02]);
          for (const [z0, z1] of [[0.18, 0.92], [1.06, h - 0.24]]) for (const sd of [-1, 1]) { const q = new T.BoxGeometry(w - 2 * k - 0.26, 0.012, z1 - z0); q.translate((w - 2 * k) / 2, sd * 0.025, (z0 + z1) / 2); lay(q, wood, [0.8, 0.76, 0.7]); }
          for (const sd of [-1, 1]) { const q = new T.BoxGeometry(0.13, 0.03, 0.022); q.translate(w - 2 * k - 0.11, sd * 0.05, 1.0); lay(q, alu, [2.6, 2.6, 2.6]); }
        } else {
          bx(alu, l, r, sill, sill + k, -d, d, 1); bx(alu, c - 0.03, c + 0.03, sill, top, -d * 0.8, d * 0.8, 1);
          bx(glass, l + k, c - 0.03, sill + k, top - k, -0.006, 0.006, 1); bx(glass, c + 0.03, r - k, sill + k, top - k, -0.006, 0.006, 1);
        }
        u = r + t; s = r;
      }
      brick(u, b, 0, H); skin(s, b, 0, H);
    };
    const c = 0.15, W = 1.5, S = 0.9, D = 0.9;
    const win = p => [p, W, S, 1.3, 'w'], door = p => [p, D, 0, 2.2, 'd'];
    wall('x', 0, c, 4.5 - c, [door(1.2), win(3.0)], 0, 1); wall('x', 0, 4.5 + c, 9 - c, [win(6.8)], 0, 1);
    wall('x', 6, c, 4.5 - c, [win(2.2)], 1, 0); wall('x', 6, 4.5 + c, 9 - c, [win(6.8)], 1, 0);
    wall('y', 0, c, 6 - c, [], 0, 1); wall('y', 9, c, 6 - c, [win(1.8), win(4.8)], 1, 0);
    wall('y', 4.5, c, 6 - c, [door(2.6)], 1, 1);
    wall('x', 3.5, 4.5 + t / 2 + tr, 9 - t / 2 - tr, [door(5.6)], 1, 1); wall('x', 3.8, t / 2 + tr, 4.5 - t / 2 - tr, [door(3.5)], 1, 1);
    // cột bê tông và bổ trụ giữa tường dài
    for (const [x, y] of [[0, 0], [4.5, 0], [9, 0], [0, 6], [4.5, 6], [9, 6]]) co.box(x - c, y - c, 0, x + c, y + c, H + 0.02, 0.5, 0.5, [0.9, 0.9, 0.9]);
    for (const y of [2.0, 4.0]) co.box(-t / 2 - 0.002, y - t / 2, 0, t / 2 + 0.002, y + t / 2, H + 0.001, 0.5, 0.5, CO);
    // nền
    co.box(-0.55, -0.55, -0.2, 9.55, 6.55, -0.02, 0.42, 0.42, [0.62, 0.67, 0.76]); co.box(-0.2, -0.2, -0.02, 9.2, 6.2, 0, 0.42, 0.42, [0.74, 0.76, 0.8]);

    const brm = mat({ map: gach, normalMap: gachN, color: 0xd6d2ce, roughness: 0.95 });
    brm.normalScale.set(0.9, 0.9);
    A.add(br.mesh(brm), co.mesh(mat({ map: bt, color: 0xb4b4b2, roughness: 0.94 })), pl.mesh(mat({ map: bt, color: 0xd9cfbd, roughness: 0.98 })));
    A.add(wood.mesh(mat({ color: 0x4d2310, roughness: 0.62 })), alu.mesh(mat({ color: 0x2b3038, roughness: 0.42, metalness: 0.5, envMap: K.env(), envMapIntensity: 0.7 })));
    const gl = glass.mesh(mat({ color: 0x5f93b8, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.38, envMap: K.env(), envMapIntensity: 1.3 }));
    gl.castShadow = false;
    A.add(gl);
    return G;
  }

  // ---------- đèn, máy ảnh ----------
  function makeStage(T, model, group, map, skies) {
    const sc = new T.Scene(), m = model, lights = [];
    sc.add(group);
    const add = (size, bias) => {
      const l = new T.DirectionalLight(0xffffff, 1), c = l.shadow.camera, r = m.r * 1.12;
      l.castShadow = true;
      l.shadow.mapSize.set(size, size);
      c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = m.r * 6;
      l.shadow.bias = -0.0006; l.shadow.normalBias = m.r * bias;
      l.target.position.set(0, 0, m.tz * 0.3);
      sc.add(l, l.target);
      lights.push(l);
      return l;
    };
    const place = (l, x, y, z) => l.position.set(x, y, z).multiplyScalar(m.r * 3).add(l.target.position);
    const sun = add(map, 0.0011), a = m.sun[0] * RAD, e = m.sun[1] * RAD;
    sun.color.set(0xfff0d8);
    sun.intensity = m.si;
    place(sun, Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e));
    for (let i = 0; i < skies; i++) {
      const l = add(map / 2, 0.003), t = a + Math.PI * (0.55 + 2 * i / skies), z = [0.86, 0.62, 0.8, 0.55][i % 4], r = Math.sqrt(1 - z * z);
      l.color.set(0xdde8fa);
      l.intensity = m.sky / skies;
      place(l, r * Math.cos(t), r * Math.sin(t), z);
    }
    sc.add(new T.AmbientLight(0xcfd8e6, 0.12));
    const cam = new T.PerspectiveCamera(m.fov, 14 / 9, m.dist * 0.2, m.dist * 3);
    cam.up.set(0, 0, 1);
    return { sc, cam, lights, place, model: m };
  }

  function aim(st, yaw, pitch) {
    const m = st.model, a = yaw * RAD, p = pitch * RAD;
    st.cam.position.set(m.dist * Math.cos(p) * Math.cos(a), m.dist * Math.cos(p) * Math.sin(a), m.dist * Math.sin(p) + m.tz);
    st.cam.lookAt(0, 0, m.tz);
  }

  window.NVK3D = { MODELS, kit, makeStage, aim };

  // ---------- trình xem trên trang ----------
  const card = document.querySelector('.hero-card');
  if (!card || !card.querySelector('.tool-view')) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saver = navigator.connection && navigator.connection.saveData;
  const phone = matchMedia('(pointer: coarse)').matches;

  let T, R, K, canvas, cur = null, busy = null, seen = false, raf = 0, last = 0, spin = !calm, drag = null, vel = 0, dead = false;
  let slow = 0, bad = 0, frames = 0, scale = Math.min(window.devicePixelRatio || 1, phone ? 1.75 : 2);
  const stages = {};
  const view = tool => card.querySelector(`.tool-view[data-model="${tool}"]`);
  const active = () => card.querySelector('.tool-panel.active').dataset.tool;

  const loadThree = () => new Promise((ok, bad) => {
    if (window.THREE) return ok(window.THREE);
    const s = document.createElement('script');
    s.src = 'vendor/three.min.js?r147';
    s.onload = () => ok(window.THREE);
    s.onerror = bad;
    document.head.appendChild(s);
  });

  async function start() {
    T = await loadThree();
    canvas = document.createElement('canvas');
    canvas.className = 'view-canvas';
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    R.outputEncoding = T.sRGBEncoding;
    R.toneMapping = T.ACESFilmicToneMapping;
    R.shadowMap.enabled = true;
    R.shadowMap.type = T.PCFSoftShadowMap;
    R.shadowMap.autoUpdate = false;
    K = kit(T, R);
    canvas.addEventListener('webglcontextlost', quit);
    canvas.addEventListener('pointerdown', e => {
      if (e.button) return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
      vel = 0;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* con trỏ đã nhả */ }
      canvas.classList.add('grab');
    });
    canvas.addEventListener('pointermove', e => {
      if (!drag || !cur) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) used();
      drag.x = e.clientX; drag.y = e.clientY;
      vel = Math.max(-3, Math.min(3, -dx * 0.35));
      cur.yaw -= dx * 0.35;
      if (e.pointerType === 'mouse') cur.pitch = Math.max(cur.model.min, Math.min(cur.model.max, cur.pitch + dy * 0.25));
      wake();
    });
    const up = () => { drag = null; canvas.classList.remove('grab'); wake(); };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('keydown', e => {
      const k = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key];
      if (!k || !cur) return;
      e.preventDefault();
      used();
      cur.yaw += k[0];
      cur.pitch = Math.max(cur.model.min, Math.min(cur.model.max, cur.pitch + k[1]));
      wake();
    });
    new ResizeObserver(() => { fit(); wake(); }).observe(card);
  }

  // Người xem đã tự xoay: dừng quay tự động và báo cho nút đổi tool
  function used() {
    if (!spin && card.classList.contains('used')) return;
    spin = false;
    card.classList.add('used');
    document.dispatchEvent(new CustomEvent('nvk:used'));
  }

  function quit() {
    dead = true;
    cancelAnimationFrame(raf);
    card.querySelectorAll('.tool-view').forEach(v => v.classList.remove('live'));
    if (canvas) canvas.remove();
  }

  function fit() {
    if (!cur || !canvas.parentNode) return;
    const w = canvas.parentNode.clientWidth, h = canvas.parentNode.clientHeight;
    if (!w || !h) return;
    R.setPixelRatio(scale);
    R.setSize(w, h, false);
    cur.cam.aspect = w / h;
    cur.cam.updateProjectionMatrix();
  }

  async function show(tool) {
    if (dead) return;
    if (busy) { await busy; return active() === tool && (!cur || cur.tool !== tool) ? show(tool) : undefined; }
    busy = (async () => {
      if (!R) await start();
      if (!stages[tool]) {
        const m = MODELS[tool], g = await m.build(K);
        stages[tool] = Object.assign(makeStage(T, m, g, phone ? 1024 : 2048, 2), { tool });
      }
      if (active() !== tool) return;
      const st = stages[tool], v = view(tool);
      card.querySelectorAll('.tool-view').forEach(x => x.classList.remove('live'));
      cur = st;
      cur.yaw = cur.model.yaw; cur.pitch = cur.model.pitch; vel = 0;
      canvas.setAttribute('aria-label', v.querySelector('img').alt);
      v.appendChild(canvas);
      fit();
      R.toneMappingExposure = cur.model.exp;
      R.shadowMap.needsUpdate = true;
      aim(cur, cur.yaw, cur.pitch);
      R.render(cur.sc, cur.cam);
      requestAnimationFrame(() => { v.classList.add('live'); cur.t0 = performance.now(); last = 0; wake(); });
    })();
    try { await busy; } catch (err) { console.warn('3D:', err && err.message); quit(); } finally { busy = null; }
    if (!dead && active() !== tool) show(active());
  }

  const wake = () => { if (!raf && cur && seen && !document.hidden && !dead) raf = requestAnimationFrame(tick); };
  function tick(now) {
    raf = 0;
    if (!cur || !seen || document.hidden || dead) return;
    const dt = last ? Math.min(100, now - last) : 16;
    last = now;
    if (!drag) {
      const go = spin && now - cur.t0 > 500 ? Math.min(1, (now - cur.t0 - 500) / 900) : 0;
      cur.yaw += go * 9 * dt / 1000 + vel;
      vel = Math.abs(vel) > 0.03 ? vel * 0.88 : 0;
    }
    aim(cur, cur.yaw, cur.pitch);
    R.render(cur.sc, cur.cam);
    // Máy yếu: đa số khung hình chậm thì giảm độ nét, vẫn chậm hai đợt liền thì thôi tự quay. Bỏ qua lúc mới tải
    if (spin && now - cur.t0 > 1500 && ++frames <= 300) {
      if (dt > 45) slow++;
      if (frames % 60 === 0) {
        if (slow < 40) bad = 0; else if (scale > 1) { scale = 1; fit(); } else if (++bad > 1) spin = false;
        slow = 0;
      }
    }
    if (spin || drag || vel) wake(); else last = 0;
  }

  document.addEventListener('visibilitychange', () => { last = 0; wake(); });
  document.addEventListener('nvk:tool', e => { if (seen && (R || !saver)) show(e.detail); });
  const boot = () => new IntersectionObserver(es => {
    seen = es[es.length - 1].isIntersecting;
    last = 0;
    if (seen && !cur && !busy && !saver) (window.requestIdleCallback || (f => setTimeout(f, 300)))(() => show(active()), { timeout: 1500 });
    else wake();
  }, { threshold: 0.15 }).observe(card);
  if (document.readyState === 'complete') boot(); else window.addEventListener('load', boot);
})();
