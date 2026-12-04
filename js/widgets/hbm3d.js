/* HBM3D：HBM 專題共用的 3D 模型（② 疊了為何快、④ 拆開看、⑥ 切一刀、⑩ HBM3E vs HBM4）
   座標：x、z 是水平（約 1 單位 ≈ 1 mm），y 往上；厚度方向放大很多倍（示意）
   mode：'cowos'（GPU＋HBM 放在矽中介層上）、'board'（一般顯示卡：GPU＋16 顆 GDDR 在電路板上）、'compare'（HBM3E vs HBM4）、
         'flat'（記憶體不疊、平放在中介層上；flatN＝每個位置幾片，放不下的畫紅色）
   用法：const m = HBM3D.mount(host, ctx, { mode, stacks, layers, explode, who, cut, flow, onPick });
         m.set({ layers: 16 })（會重建）、m.set({ explode: .6 })（平滑拆開）、m.view({ th, ph, d, ty })、m.highlight('core')、m.pause(true) */
(function () {
  const C = {
    sub: '#6f8f5a', ball: '#9aa1a9', intp: '#a9bcd0', bump: '#8c939b', gpu: '#9fb5e3', base: '#b7c3d6', baseD: '#d9c48f', baseL: '#5f8fe0',
    core: '#f2cf8f', core2: '#e6bd70', fill: '#f1e3a8', tsv: '#c9793b', mold: '#46505c', pcb: '#4f7a45', pkg: '#7f9a6e', gddr: '#3a414b', trace: '#c9793b', data: '#f2a93b',
    over: '#e0574b'
  };
  /* 誰做的：記憶體廠／台積電／載板廠 */
  const WHO = { mem: '#e39b2f', tsmc: '#2f6fd6', sub: '#3f9a5a' };
  const OWN = { sub: 'sub', ball: 'tsmc', intp: 'tsmc', bump0: 'tsmc', gpu: 'tsmc', base: 'tsmc', baseD: 'mem', core: 'mem', fill: 'mem', bump: 'mem', tsv: 'mem', mold: 'mem' };
  const HB = { fp: 11, base: .7, gap: .2, H: 8.2 }; // 一疊 HBM：邊長、底層晶片厚、層間縫、整疊總高（固定：層越多每片越薄）

  function mount(host, ctx, opts) {
    const S = Object.assign({ mode: 'cowos', stacks: 1, layers: 12, layersR: 12, explode: 0, who: false, cut: false, flow: false, base: 'logic' }, opts || {});
    if (!window.THREE) { host.innerHTML = '<p class="caption">Three.js 未載入</p>'; return null; }
    const T = THREE;
    const w = host.clientWidth || 800, h = host.clientHeight || 500;
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1) * Math.max(1, Deck.scale || 1));
    renderer.setSize(w, h);
    renderer.localClippingEnabled = true;
    host.appendChild(renderer.domElement);
    const cv = renderer.domElement;
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none';
    const labelLayer = document.createElement('div');
    labelLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none;font-size:14px;overflow:hidden;';
    host.appendChild(labelLayer);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(30, w / h, 0.1, 800);
    scene.add(new T.AmbientLight(0xffffff, 0.8));
    const d1 = new T.DirectionalLight(0xffffff, 1.25); d1.position.set(8, 14, 10); scene.add(d1);
    const d2 = new T.DirectionalLight(0xdfe8ff, 0.45); d2.position.set(-10, 6, -8); scene.add(d2);
    const clip = new T.Plane(new T.Vector3(0, 0, -1), 0); // 切半：留下 z ≤ 0 那一半，切口朝向鏡頭
    const edgeMat = new T.LineBasicMaterial({ color: 0x1b2430, transparent: true, opacity: .25 });

    let root = null, moldG = null, layers = [], labels = [], pickables = [], mats = [], geos = [], flows = null, flowData = [], matCache = {}, capCache = new Map();
    let eCur = S.explode, hiPart = null, paused = false, lift = () => 0;
    const cam = { th: .55, ph: 1.05, d: 62, tx: 0, ty: 4, tz: 0 }, goal = Object.assign({}, cam);

    /* ---------- 材質：依「零件」取；誰做的模式改成廠商顏色 ---------- */
    function pm(part, key) {
      key = key || part; const k = part + '|' + key;
      if (matCache[k]) return matCache[k];
      const own = OWN[part], col = S.who && own ? WHO[own] : C[key];
      const extra = part === 'fill' ? { transparent: true, opacity: S.who ? .8 : .62, depthWrite: false }
        : part === 'mold' ? { transparent: true, opacity: .2, depthWrite: false }
        : part === 'over' ? { transparent: true, opacity: .42, depthWrite: false }
          : (part === 'intp' && S.flow) ? { transparent: true, opacity: .5, depthWrite: false }
            : ['tsv', 'bump', 'bump0', 'ball'].includes(part) ? { metalness: .45, roughness: .35 } : {};
      const m = new T.MeshStandardMaterial(Object.assign({ color: col, roughness: .6, metalness: .05 }, extra));
      if (S.cut) { m.clippingPlanes = [clip]; m.side = T.DoubleSide; }
      m.userData.part = part; mats.push(m); matCache[k] = m; return m;
    }
    function capMat(mat) {
      if (capCache.has(mat)) return capCache.get(mat);
      const cm = mat.clone(); cm.clippingPlanes = []; cm.transparent = false; cm.opacity = 1; cm.depthWrite = true; cm.side = T.DoubleSide;
      cm.polygonOffset = true; cm.polygonOffsetFactor = -1; cm.polygonOffsetUnits = ['tsv', 'bump', 'bump0', 'ball'].includes(mat.userData.part) ? -8 : -2;
      cm.userData.part = mat.userData.part; mats.push(cm); capCache.set(mat, cm); return cm;
    }

    /* ---------- 積木：每一層放在自己的群組，拆開時整組往上抬 ---------- */
    function L(idx) { if (!layers[idx]) { const g = new T.Group(); g.userData.idx = idx; root.add(g); layers[idx] = g; } return layers[idx]; }
    function cap(g, mat, x0, x1, y0, y1) {
      const geo = new T.PlaneGeometry(x1 - x0, y1 - y0); geos.push(geo);
      const c = new T.Mesh(geo, capMat(mat)); c.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0.003); c.userData.part = mat.userData.part; g.add(c); pickables.push(c);
    }
    function box(idx, part, key, x0, x1, y0, y1, z0, z1, opt) {
      opt = opt || {};
      const geo = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); geos.push(geo);
      const mat = pm(part, key), m = new T.Mesh(geo, mat);
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.userData.part = part;
      const g = opt.g || L(idx); g.add(m);
      if (opt.edge !== false) { const eg = new T.EdgesGeometry(geo); geos.push(eg); const e = new T.LineSegments(eg, edgeMat); e.position.copy(m.position); g.add(e); }
      if (opt.pick !== false) pickables.push(m);
      if (S.cut && z0 < 0 && z1 > 0 && part !== 'mold') cap(g, mat, x0, x1, y0, y1);
      return m;
    }
    const tmpM = new T.Matrix4();
    function cyl(idx, part, key, pts, r, y0, y1, capIt) {
      if (!pts.length || y1 <= y0) return;
      const geo = new T.CylinderGeometry(r, r, y1 - y0, 10); geos.push(geo);
      const mat = pm(part, key), im = new T.InstancedMesh(geo, mat, pts.length);
      pts.forEach(([x, z], k) => { tmpM.makeTranslation(x, (y0 + y1) / 2, z); im.setMatrixAt(k, tmpM); });
      im.instanceMatrix.needsUpdate = true; im.userData.part = part; L(idx).add(im); pickables.push(im);
      if (S.cut && capIt) pts.forEach(([x, z]) => { if (Math.abs(z) < r) cap(L(idx), mat, x - r, x + r, y0, y1); });
    }
    function label(idx, text, x, y, z, o) { labels.push(Object.assign({ idx, text, v: new T.Vector3(x, y, z) }, o || {})); }

    /* ---------- 一疊 HBM：中心 (cx, 0)、底面 y0、n 層；回傳頂面高度 ---------- */
    const band = cx => { const p = []; for (let i = 0; i < 13; i++) for (const z of [-.6, 0, .6]) p.push([cx - 4.5 + i * .75, z]); return p; };   // 矽穿孔區：中間一條帶
    const dummies = cx => { const p = []; for (let i = 0; i < 7; i++) for (const z of [-4, -2.6, 2.6, 4]) p.push([cx - 4.5 + i * 1.5, z]); return p; }; // 散熱用的假凸塊
    function stack(cx, y0, n, kind) {
      const f = HB.fp / 2, dieT = (HB.H - HB.base) / n - HB.gap, sig = band(cx), dum = dummies(cx);
      const bp = kind === 'dram' ? 'baseD' : 'base', bk = kind === 'dram' ? 'baseD' : kind === 'logic' ? 'baseL' : 'base';
      box(4, bp, bk, cx - f, cx + f, y0, y0 + HB.base, -f, f);
      cyl(4, 'tsv', 'tsv', sig, .09, y0 + .02, y0 + HB.base - .02, true);
      let y = y0 + HB.base;
      for (let k = 0; k < n; k++) {
        const gi = 5 + 2 * k, di = gi + 1;
        box(gi, 'fill', 'fill', cx - f + .2, cx + f - .2, y, y + HB.gap, -f + .2, f - .2, { edge: false });
        cyl(gi, 'bump', 'bump', sig, .16, y + .01, y + HB.gap - .01, true);
        cyl(gi, 'bump', 'bump', dum, .16, y + .01, y + HB.gap - .01, false);
        y += HB.gap;
        box(di, 'core', k % 2 ? 'core2' : 'core', cx - f, cx + f, y, y + dieT, -f, f);
        if (k < n - 1) cyl(di, 'tsv', 'tsv', sig, .09, y + .01, y + dieT - .01, true);
        y += dieT;
      }
      return { top: y, f, dieT };
    }
    function moldWalls(cx, y0, y1) { // 封膠：包住整疊（拆開時淡出）
      const f = HB.fp / 2, t = .35;
      [[cx - f - t, cx - f, -f - t, f + t], [cx + f, cx + f + t, -f - t, f + t], [cx - f, cx + f, -f - t, -f], [cx - f, cx + f, f, f + t]]
        .forEach(([a, b, c, d]) => box(0, 'mold', 'mold', a, b, y0, y1, c, d, { g: moldG, edge: false }));
    }
    /* 中介層裡的細線＋流動的資料點（從 HBM 流向 GPU） */
    function wire(idx, x0, z0, x1, z1, y, speed, dotsPer, wd) { // 一條直線（沿 x 或沿 z），上面有資料點流動
      wd = wd || .05;
      box(idx, 'trace', 'trace', Math.min(x0, x1) - (x0 === x1 ? wd : 0), Math.max(x0, x1) + (x0 === x1 ? wd : 0), y - .04, y + .04, Math.min(z0, z1) - (z0 === z1 ? wd : 0), Math.max(z0, z1) + (z0 === z1 ? wd : 0), { edge: false, pick: false });
      for (let k = 0; k < dotsPer; k++) flowData.push({ idx, x0, x1, z0, z1, y, u: (k / dotsPer + Math.random() * .2) % 1, v: speed * (0.85 + Math.random() * .3) });
    }
    function traces(idx, from, to, zs, y, speed, dotsPer) { zs.forEach(z => wire(idx, from, z, to, z, y, speed, dotsPer)); }
    function makeFlows(r) {
      if (!flowData.length) return;
      const geo = new T.SphereGeometry(r || .17, 10, 8); geos.push(geo);
      const m = new T.MeshBasicMaterial({ color: C.data }); mats.push(m);
      const byIdx = {};
      flowData.forEach(d => { (byIdx[d.idx] = byIdx[d.idx] || []).push(d); });
      flows = Object.entries(byIdx).map(([idx, arr]) => { const im = new T.InstancedMesh(geo, m, arr.length); im.renderOrder = 5; L(+idx).add(im); return { im, arr }; });
    }

    /* ---------- 三種場景 ---------- */
    function buildCowos() {
      const n = S.stacks, gw = 18, gx = n === 1 ? -6.5 : 0, y0 = 3.1, zI = 11;
      const hx = n === 1 ? [gx + gw / 2 + 1.5 + HB.fp / 2] : [-(gw / 2 + 1.5 + HB.fp / 2), gw / 2 + 1.5 + HB.fp / 2];
      const xmin = Math.min(gx - gw / 2, ...hx.map(x => x - HB.fp / 2)) - 1.5, xmax = Math.max(gx + gw / 2, ...hx.map(x => x + HB.fp / 2)) + 1.5;
      box(0, 'sub', 'sub', xmin - 4, xmax + 4, 0, 1.6, -zI - 4, zI + 4);
      const balls = []; for (let x = xmin + 1.2; x <= xmax - 1.2; x += 2.4) for (let z = -zI + 1.2; z <= zI - 1.2; z += 2.4) balls.push([x, z]);
      cyl(1, 'ball', 'ball', balls, .34, 1.6, 2.0, true);
      box(2, 'intp', 'intp', xmin, xmax, 2.0, 2.9, -zI, zI);
      const b0 = []; for (let x = gx - gw / 2 + .8; x < gx + gw / 2; x += 1.4) for (let z = -gw / 2 + .8; z < gw / 2; z += 1.4) b0.push([x, z]);
      hx.forEach(cx => { for (let x = cx - 4.8; x <= cx + 4.8; x += 1.2) for (let z = -4.8; z <= 4.8; z += 1.2) b0.push([x, z]); });
      cyl(3, 'bump0', 'bump', b0, .2, 2.9, 3.1, true);
      box(4, 'gpu', 'gpu', gx - gw / 2, gx + gw / 2, y0, y0 + HB.H, -gw / 2, gw / 2);
      let info = null;
      hx.forEach(cx => { info = stack(cx, y0, S.layers, S.base); moldWalls(cx, y0, info.top); });
      if (S.flow) {
        const zs = []; for (let k = 0; k < 9; k++) zs.push(-3.6 + k * .9);
        hx.forEach(cx => { const d = cx > gx ? -1 : 1; traces(2, cx + d * 2.5, gx - d * (gw / 2 - 2.5), zs, 2.45, .55, 3); });
        makeFlows(.2);
      }
      const hr = hx[hx.length - 1], f = HB.fp / 2, n0 = S.layers;
      label(0, '封裝基板', xmax + 2, 1, zI + 4, { part: 'sub', who: '封裝基板（載板廠）', noCut: true });
      label(2, '矽中介層', xmax - 2, 2.5, zI, { part: 'intp', who: '矽中介層（台積電 CoWoS）', noCut: true });
      label(4, 'GPU', gx, y0 + HB.H + .9, 0, { part: 'gpu', who: 'GPU（台積電代工）' });
      label(4, `HBM（疊 ${n0} 層）`, hr, y0 + HB.H + .9, 0, { maxE: .25 });
      if (n === 1) {
        label(1, '凸塊', xmax - 1, 1.8, zI - 1, { minE: .3, part: 'ball' });
        label(3, '微凸塊', gx + gw / 2 - 1, 3, gw / 2 - 1, { minE: .3, part: 'bump0' });
        label(4, S.base === 'logic' ? '底層邏輯晶片' : '底層晶片', hr + f, y0 + .35, f, { minE: .3, part: 'base', who: '底層晶片（HBM4 起多由台積電等代工）' });
        label(7, '微凸塊＋底部填膠', hr + f, y0 + HB.base + HB.gap + info.dieT + .1, f, { minE: .3, part: 'bump' });
        label(4 + 2 * n0, `DRAM 核心晶片 × ${n0}`, hr + f, info.top - info.dieT / 2, f, { minE: .3, part: 'core', who: `DRAM 核心晶片 × ${n0}（記憶體廠）` });
        label(4 + n0, '矽穿孔', hr - 4.5, y0 + HB.base + (HB.H - HB.base) * .5, 0, { cut: true, part: 'tsv', color: '#b3541e' });
      } else {
        label(2, 'GPU 和 HBM 只隔 1–2 mm', (gx + gw / 2 + hr - f) / 2, 2.9, zI, { color: '#1f7a4d' });
      }
      return { y: y0 + HB.H / 2, xmin, xmax };
    }
    function buildBoard() { // 高階顯示卡：16 顆 GDDR7 圍在 GPU 四周（每顆 32 條線，共 512 條）
      box(0, 'pcb', 'pcb', -34, 34, 0, 1.2, -32, 32, { pick: false });
      box(0, 'pkg', 'pkg', -11, 11, 1.2, 2.4, -11, 11, { pick: false });
      box(0, 'gpu', 'gpu', -7, 7, 2.4, 3.6, -7, 7, { pick: false });
      const L4 = [-13.5, -4.5, 4.5, 13.5];
      [-1, 1].forEach(s => L4.forEach(z => { // 左右兩排：線沿 x 走
        const x = s * 27; box(0, 'gddr', 'gddr', x - 5, x + 5, 1.2, 2.2, z - 3.6, z + 3.6, { pick: false });
        [z - 1.2, z + 1.2].forEach(zz => wire(0, x - s * 5, zz, s * 11, zz, 1.26, .18, 1));
      }));
      [-1, 1].forEach(s => L4.forEach(x => { // 上下兩排：線沿 z 走
        const z = s * 24; box(0, 'gddr', 'gddr', x - 3.6, x + 3.6, 1.2, 2.2, z - 5, z + 5, { pick: false });
        [x - 1.2, x + 1.2].forEach(xx => wire(0, xx, z - s * 5, xx, s * 11, 1.26, .18, 1));
      }));
      makeFlows(.42);
      label(0, 'GPU', 0, 4.4, 0);
      label(0, '一般記憶體顆粒（GDDR7）× 16', 27, 3.4, -13.5);
      label(0, '電路板', 30, 1, 32);
      label(0, '距離幾公分', 18.5, 1.6, 4.5 + 1.2, { color: '#a8660a' });
      return { y: 1.5 };
    }
    /* 攤平：記憶體一片一片平放在中介層上（不疊）。flatN＝每個位置幾片；中介層放不下的畫成紅色半透明 */
    function buildFlat() {
      const N = S.flatN || 1, gw = 18, y0 = 3.1, zI = 11, f = HB.fp / 2, dieT = .9, near = gw / 2 + 1.5 + f;
      const xmax = near + f + 1.5, xmin = -xmax;
      box(0, 'sub', 'sub', xmin - 4, xmax + 4, 0, 1.6, -zI - 4, zI + 4);
      const balls = []; for (let x = xmin + 1.2; x <= xmax - 1.2; x += 2.4) for (let z = -zI + 1.2; z <= zI - 1.2; z += 2.4) balls.push([x, z]);
      cyl(1, 'ball', 'ball', balls, .34, 1.6, 2.0, true);
      box(2, 'intp', 'intp', xmin, xmax, 2.0, 2.9, -zI, zI);
      const b0 = []; for (let x = -gw / 2 + .8; x < gw / 2; x += 1.4) for (let z = -gw / 2 + .8; z < gw / 2; z += 1.4) b0.push([x, z]);
      box(4, 'gpu', 'gpu', -gw / 2, gw / 2, y0, y0 + HB.H, -gw / 2, gw / 2);
      const slots = N === 1 ? [[0, 0]] : [[0, -.5], [0, .5], [0, -1.5], [0, 1.5], [1, -.5], [1, .5], [1, -1.5], [1, 1.5]]; // [往外第幾排, 前後位置]
      const zsAll = [];
      [-1, 1].forEach(s => slots.forEach(([col, row]) => {
        const cx = s * (near + col * (HB.fp + .3)), cz = row * (HB.fp + .3);
        const fits = Math.abs(cx) + f <= xmax + .01 && Math.abs(cz) + f <= zI + .5;
        box(4, fits ? 'core' : 'over', fits ? 'core' : 'over', cx - f, cx + f, y0 + .2, y0 + .2 + dieT, cz - f, cz + f, { pick: false });
        if (!fits) return;
        for (let x = cx - 4.8; x <= cx + 4.8; x += 1.2) for (let z = cz - 4.8; z <= cz + 4.8; z += 1.2) b0.push([x, z]);
        if (S.flow) for (let k = 0; k < 6; k++) zsAll.push([s, cx, Math.max(-zI + .6, Math.min(zI - .6, cz - 2.5 + k))]);
      }));
      cyl(3, 'bump0', 'bump', b0, .2, 2.9, 3.1, true);
      if (S.flow) { zsAll.forEach(([s, cx, z]) => wire(2, cx - s * 2.5, z, s * (gw / 2 - 2.5), z, 2.45, .55, 3)); makeFlows(.2); }
      label(4, 'GPU', 0, y0 + HB.H + .9, 0);
      if (N === 1) {
        label(4, '一片 DRAM（約 3 GB）', near, y0 + 1.8, 0);
        label(2, 'GPU 和記憶體只隔 1–2 mm', (gw / 2 + near - f) / 2, 2.9, zI, { color: '#1f7a4d' });
        label(2, '矽中介層：線比電路板細約 100 倍', -near, 2.5, zI, { color: '#1f4fb5' });
      } else {
        label(4, `攤平：每個位置 ${N} 片`, near + (HB.fp + .3) / 2, y0 + 1.8, -(HB.fp + .3) * 1.5);
        label(4, '紅色：中介層放不下', near + HB.fp + .3, y0 + 1.8, (HB.fp + .3) * 1.5, { color: '#b3261e' });
        label(2, '矽中介層只放得下 2 片', -near, 2.5, zI, { color: '#1f4fb5' });
      }
      return { y: y0 };
    }
    function buildCompare() {
      const L0 = -15.5, R0 = 15.5, y0 = 3.1;
      box(0, 'sub', 'sub', -27, 27, 0, 1.6, -12, 12);
      box(2, 'intp', 'intp', -23, 23, 2.0, 2.9, -8.5, 8.5);
      box(4, 'gpu', 'gpu', -6.5, 6.5, y0, y0 + HB.H, -6.5, 6.5);
      const a = stack(L0, y0, S.layers, 'dram'), b = stack(R0, y0, S.layersR, 'logic');
      moldWalls(L0, y0, a.top); moldWalls(R0, y0, b.top);
      const zsA = [], zsB = []; for (let k = 0; k < 6; k++) zsA.push(-3 + k * 1.2); for (let k = 0; k < 12; k++) zsB.push(-3.3 + k * .6);
      traces(2, L0 + 2.5, -4, zsA, 2.45, .45, 2); traces(2, R0 - 2.5, 4, zsB, 2.45, .9, 3);
      makeFlows(.18);
      const f = HB.fp / 2;
      label(4, `HBM3E（${S.layers} 層）`, L0, y0 + HB.H + .9, 0);
      label(4, `HBM4（${S.layersR} 層，可到 16 層）`, R0, y0 + HB.H + .9, 0);
      label(4, 'GPU', 0, y0 + HB.H + .9, 0);
      label(4, '底層晶片：DRAM 製程（記憶體廠）', L0, y0 + .35, f + .5, { part: 'baseD', color: '#8a6a2e' });
      label(4, '底層晶片：邏輯製程（台積電等）', R0, y0 + .35, f + .5, { part: 'base', color: '#1f4fb5' });
      label(2, '1,024 條資料線', -10, 2.45, -8.5, { color: '#b3541e' });
      label(2, '2,048 條資料線', 10, 2.45, -8.5, { color: '#b3541e' });
      return { y: 6 };
    }

    function dispose() {
      if (root) scene.remove(root); if (moldG) scene.remove(moldG);
      geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose());
      geos = []; mats = []; matCache = {}; capCache = new Map(); layers = []; labels = []; pickables = []; flows = null; flowData = [];
    }
    function build() {
      dispose();
      root = new T.Group(); moldG = new T.Group(); scene.add(root); scene.add(moldG);
      edgeMat.clippingPlanes = S.cut ? [clip] : [];
      const maxN = S.mode === 'compare' ? Math.max(S.layers, S.layersR) : S.layers, sp = 24 / (2 * maxN);
      lift = idx => idx <= 4 ? idx * 3.2 : 12.8 + (idx - 4) * sp;
      ({ cowos: buildCowos, board: buildBoard, compare: buildCompare, flat: buildFlat })[S.mode]();
      labelLayer.innerHTML = labels.map(l => `<span style="position:absolute;white-space:nowrap;transform:translate(-50%,-50%);background:rgba(255,255,255,.88);padding:1px 6px;border-radius:2px;color:${l.color || '#17202b'};font-weight:600;border:1px solid rgba(0,0,0,.08)">${S.who && l.who ? l.who : l.text}</span>`).join('');
      if (hiPart) highlight(hiPart, hiCol);
    }

    /* ---------- 點選與醒目 ---------- */
    const ray = new T.Raycaster(), ndc = new T.Vector2();
    function pickAt(e) {
      const r = cv.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hits = ray.intersectObjects(pickables, false).filter(x => !(S.cut && x.point.z > 0.02) && x.object.visible);
      return hits.length ? hits[0].object.userData.part : null;
    }
    let hiCol = 0xffc04d;
    function highlight(part, col) { // part 可以是一個或一組零件名稱；null 取消；col 可換醒目色（預設黃色）
      hiPart = part ? [].concat(part) : null; if (col != null || !part) hiCol = col != null ? col : 0xffc04d;
      mats.forEach(m => { if (!m.emissive) return; m.emissive.setHex(hiPart && hiPart.includes(m.userData.part) ? hiCol : 0x000000); m.emissiveIntensity = .35; });
    }

    /* ---------- 拖曳旋轉、滾輪縮放、點一下選零件 ---------- */
    let down = null;
    cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: cam.th, p: cam.ph }; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', e => {
      if (!down) return;
      const s = .008 / (Deck.scale || 1);
      goal.th = cam.th = down.t - (e.clientX - down.x) * s; goal.ph = cam.ph = U.clamp(down.p - (e.clientY - down.y) * s, .15, 1.5);
    });
    cv.addEventListener('pointerup', e => {
      const moved = down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6; down = null; cv.style.cursor = 'grab';
      if (!moved && S.onPick) { const p = pickAt(e); if (p) { highlight(p); S.onPick(p); } }
    });
    cv.addEventListener('wheel', e => { e.preventDefault(); goal.d = cam.d = U.clamp(cam.d * (1 + e.deltaY * .001), 15, 160); }, { passive: false });

    /* ---------- 每一幀 ---------- */
    const tmp = new T.Vector3(), q = new T.Quaternion(), sc = new T.Vector3(1, 1, 1);
    ctx.raf((dt, t) => {
      if (paused) return;
      const k = 1 - Math.exp(-dt * 6);
      eCur += (S.explode - eCur) * k;
      Object.keys(cam).forEach(key => { cam[key] += (goal[key] - cam[key]) * k; });
      layers.forEach((g, idx) => { if (g) g.position.y = eCur * lift(idx); });
      if (moldG) { const a = U.clamp(1 - eCur / .15, 0, 1); moldG.visible = a > .02; moldG.children.forEach(m => { m.material.opacity = .2 * a; }); }
      if (flows) flows.forEach(({ im, arr }) => {
        arr.forEach((d, i) => { d.u += dt * d.v; if (d.u > 1) d.u -= 1; tmp.set(U.lerp(d.x0, d.x1, d.u), d.y, U.lerp(d.z0, d.z1, d.u)); tmpM.compose(tmp, q, sc); im.setMatrixAt(i, tmpM); });
        im.instanceMatrix.needsUpdate = true;
      });
      if (hiPart) mats.forEach(m => { if (m.emissive && hiPart.includes(m.userData.part)) m.emissiveIntensity = .3 + .2 * Math.sin(t * 4); });
      camera.position.set(cam.tx + cam.d * Math.sin(cam.ph) * Math.sin(cam.th), cam.ty + cam.d * Math.cos(cam.ph), cam.tz + cam.d * Math.sin(cam.ph) * Math.cos(cam.th));
      camera.lookAt(cam.tx, cam.ty, cam.tz);
      renderer.render(scene, camera);
      const spans = labelLayer.children;
      labels.forEach((l, i) => {
        const sp = spans[i]; if (!sp) return;
        const show = (l.minE == null || eCur >= l.minE) && (l.maxE == null || eCur <= l.maxE) && (!l.cut || S.cut) && !(l.noCut && S.cut);
        sp.style.display = show ? '' : 'none'; if (!show) return;
        tmp.copy(l.v); tmp.y += eCur * lift(l.idx); tmp.project(camera);
        sp.style.left = ((tmp.x + 1) / 2 * w) + 'px'; sp.style.top = ((1 - tmp.y) / 2 * h) + 'px';
      });
    });
    ctx.onCleanup(() => { dispose(); edgeMat.dispose(); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); });

    build();
    if (S.view) { Object.assign(goal, S.view); Object.assign(cam, S.view); }
    return {
      set(p) {
        const RB = ['mode', 'stacks', 'layers', 'layersR', 'who', 'cut', 'flow', 'base', 'flatN'];
        let rb = false; Object.keys(p).forEach(k => { if (RB.includes(k) && S[k] !== p[k]) rb = true; S[k] = p[k]; });
        if (rb) build();
      },
      view(v, snap) { Object.assign(goal, v); if (snap) Object.assign(cam, v); },
      highlight, pause(v) { paused = v; }, get: () => S, WHO
    };
  }
  window.HBM3D = { mount, WHO };
})();
