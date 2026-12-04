/* PKG3D：3DIC「拆開看」用的 3D 模型（AMD MI300X 這類設計，示意）
   運算晶片用混合鍵合疊在 I/O 晶片上（3D），旁邊 8 疊 HBM，整組放在矽中介層上（2.5D）
   座標：x、z 是水平（約 1 單位 ≈ 1 mm），y 往上；厚度方向放大很多倍（示意）
   零件：sub 封裝基板、ball 凸塊、intp 矽中介層、bump 微凸塊、iod I/O 晶片、hbm HBM、hb 混合鍵合層、xcd 運算晶片、lid 散熱蓋＋導熱介面
   用法：const m = PKG3D.mount(host, ctx, { explode, color: 'part'|'who'|'node', onPick });
         m.set({ explode: .6 })（平滑拆開）、m.set({ color: 'who' })（換顏色，會重建）、m.highlight('hb')、m.view({ th, ph, d }) */
(function () {
  const COL = {
    part: { sub: '#6f8f5a', ball: '#9aa1a9', intp: '#a9bcd0', bump: '#8c939b', iod: '#b7c3d6', hbm: '#f2cf8f', hbm2: '#e6bd70', hbmB: '#d9c48f', hb: '#c9793b', xcd: '#9fb5e3', lid: '#c3ccd6' },
    // 誰做的：台積電（藍）、記憶體廠（橘）、載板廠（綠）、組裝材料（灰）
    who: { sub: '#3f9a5a', ball: '#2f6fd6', intp: '#2f6fd6', bump: '#2f6fd6', iod: '#2f6fd6', hbm: '#e39b2f', hbm2: '#d68b1f', hbmB: '#e39b2f', hb: '#2f6fd6', xcd: '#2f6fd6', lid: '#9aa1a9' },
    // 哪個製程：5 奈米（深藍）、6 奈米（淺藍）、DRAM 製程（橘）、封裝等級的粗線（灰綠）
    node: { sub: '#8fae7a', ball: '#b6bcc4', intp: '#b9c7a8', bump: '#b6bcc4', iod: '#6f9be8', hbm: '#e39b2f', hbm2: '#d68b1f', hbmB: '#e39b2f', hb: '#c9793b', xcd: '#1f4fb5', lid: '#d5dbe2' }
  };
  const IOD = [[-12.6, -0.4, -16.6, -0.4], [0.4, 12.6, -16.6, -0.4], [-12.6, -0.4, 0.4, 16.6], [0.4, 12.6, 0.4, 16.6]]; // [x0, x1, z0, z1]
  const HBMX = [-21.5, 21.5], HBMZ = [-15.6, -5.2, 5.2, 15.6], HF = [5, 4.8]; // HBM 中心與半邊長（x、z）
  const Y = { sub: [0, 1.6], ball: [1.6, 2.0], intp: [2.0, 2.9], bump: [2.9, 3.1], iod: [3.1, 4.3], hb: [4.3, 4.6], xcd: [4.6, 6.0], hbm: [3.1, 6.0], tim: [6.05, 6.22], lid: [6.22, 6.9] };

  function mount(host, ctx, opts) {
    const S = Object.assign({ explode: 0, color: 'part' }, opts || {});
    if (!window.THREE) { host.innerHTML = '<p class="caption">Three.js 未載入</p>'; return null; }
    const T = THREE, w = host.clientWidth || 800, h = host.clientHeight || 500;
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1) * Math.max(1, Deck.scale || 1));
    renderer.setSize(w, h); host.appendChild(renderer.domElement);
    const cv = renderer.domElement; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none';
    const labelLayer = document.createElement('div'); labelLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none;font-size:14px;overflow:hidden;'; host.appendChild(labelLayer);
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, w / h, 0.1, 900);
    scene.add(new T.AmbientLight(0xffffff, 0.8));
    const d1 = new T.DirectionalLight(0xffffff, 1.2); d1.position.set(10, 16, 12); scene.add(d1);
    const d2 = new T.DirectionalLight(0xdfe8ff, 0.45); d2.position.set(-12, 6, -8); scene.add(d2);
    const edgeMat = new T.LineBasicMaterial({ color: 0x1b2430, transparent: true, opacity: .22 });
    let root = null, layers = [], labels = [], pickables = [], mats = [], geos = [], hiPart = null, paused = false, eCur = S.explode;
    const cam = { th: .62, ph: .98, d: 126, tx: 0, ty: 1, tz: 4 }, goal = Object.assign({}, cam);
    const lift = idx => idx * 3.2;

    function mat(part, key) {
      const col = COL[S.color][key || part], extra = part === 'lid' ? { transparent: true, opacity: key === 'tim' ? .5 : .28, depthWrite: false }
        : ['ball', 'bump'].includes(part) ? { metalness: .45, roughness: .35 } : {};
      const m = new T.MeshStandardMaterial(Object.assign({ color: col || '#cccccc', roughness: .6, metalness: .05 }, extra));
      m.userData.part = part; mats.push(m); return m;
    }
    function L(idx) { if (!layers[idx]) { const g = new T.Group(); root.add(g); layers[idx] = g; } return layers[idx]; }
    function box(idx, part, key, x0, x1, y0, y1, z0, z1, opt) {
      opt = opt || {};
      const geo = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); geos.push(geo);
      const m = new T.Mesh(geo, opt.m || mat(part, key)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.userData.part = part; L(idx).add(m);
      if (opt.edge !== false) { const eg = new T.EdgesGeometry(geo); geos.push(eg); const e = new T.LineSegments(eg, edgeMat); e.position.copy(m.position); L(idx).add(e); }
      if (opt.pick !== false) pickables.push(m);
      return m;
    }
    const tmpM = new T.Matrix4();
    function cyl(idx, part, pts, r, y0, y1, key) {
      if (!pts.length) return;
      const geo = new T.CylinderGeometry(r, r, y1 - y0, 8); geos.push(geo);
      const im = new T.InstancedMesh(geo, mat(part, key), pts.length);
      pts.forEach(([x, z], k) => { tmpM.makeTranslation(x, (y0 + y1) / 2, z); im.setMatrixAt(k, tmpM); });
      im.instanceMatrix.needsUpdate = true; im.userData.part = part; L(idx).add(im); pickables.push(im);
    }
    const grid = (x0, x1, z0, z1, s) => { const p = []; for (let x = x0 + s / 2; x < x1; x += s) for (let z = z0 + s / 2; z < z1; z += s) p.push([x, z]); return p; };
    function label(idx, text, x, y, z, o) { labels.push(Object.assign({ idx, text, v: new T.Vector3(x, y, z) }, o || {})); }

    function build() {
      if (root) scene.remove(root);
      geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); geos = []; mats = []; layers = []; labels = []; pickables = [];
      root = new T.Group(); scene.add(root);
      box(0, 'sub', 'sub', -36, 36, ...Y.sub, -27, 27);
      cyl(1, 'ball', grid(-29, 29, -20, 20, 2.6), .38, ...Y.ball);
      box(2, 'intp', 'intp', -30, 30, ...Y.intp, -21, 21);
      const b0 = []; IOD.forEach(([x0, x1, z0, z1]) => b0.push(...grid(x0, x1, z0, z1, 1.4)));
      HBMX.forEach(cx => HBMZ.forEach(cz => b0.push(...grid(cx - HF[0], cx + HF[0], cz - HF[1], cz + HF[1], 1.3))));
      cyl(3, 'bump', b0, .2, ...Y.bump);
      // I/O 晶片 ×4，每顆上面疊兩顆運算晶片；中間那一層是混合鍵合（銅墊，沒有微凸塊）
      const pads = [];
      IOD.forEach(([x0, x1, z0, z1]) => {
        box(4, 'iod', 'iod', x0, x1, ...Y.iod, z0, z1);
        [[x0 + .4, x0 + 5.8], [x0 + 6.4, x1 - .4]].forEach(([a, b]) => {
          box(5, 'hb', 'hb', a, b, ...Y.hb, z0 + 1, z1 - 1, { edge: false });
          pads.push(...grid(a, b, z0 + 1, z1 - 1, .9));
          box(6, 'xcd', 'xcd', a, b, ...Y.xcd, z0 + 1, z1 - 1);
        });
      });
      cyl(5, 'hb', pads, .16, Y.hb[1], Y.hb[1] + .06);
      // HBM ×8：底層晶片＋8 片 DRAM（示意）
      HBMX.forEach(cx => HBMZ.forEach(cz => {
        const [fx, fz] = HF, y0 = Y.hbm[0], base = .45, n = 8, dz = (Y.hbm[1] - y0 - base) / n;
        box(4, 'hbm', 'hbmB', cx - fx, cx + fx, y0, y0 + base, cz - fz, cz + fz);
        for (let k = 0; k < n; k++) box(4, 'hbm', k % 2 ? 'hbm2' : 'hbm', cx - fx, cx + fx, y0 + base + k * dz, y0 + base + (k + 1) * dz - .04, cz - fz, cz + fz, { edge: k === n - 1 });
      }));
      box(7, 'lid', 'tim', -29, 29, ...Y.tim, -20, 20, { edge: false });
      box(7, 'lid', 'lid', -30, 30, ...Y.lid, -21, 21);
      label(0, '封裝基板', 33, 1, 27, { part: 'sub' });
      label(1, '凸塊', 29, 1.8, 20, { part: 'ball', minE: .3 });
      label(2, '矽中介層（CoWoS-S）', 26, 2.45, 21, { part: 'intp' });
      label(3, '微凸塊', -21.5, 3, 15.6 + HF[1], { part: 'bump', minE: .3 });
      label(4, 'I/O 晶片 ×4', 12.6, 3.7, 0, { part: 'iod', minE: .2 });
      label(4, 'HBM ×8', 21.5, 6.4, -15.6, { part: 'hbm' });
      label(5, '混合鍵合：沒有微凸塊', -0.4, 4.45, 16.6, { part: 'hb', minE: .2, color: '#b3541e' });
      label(6, '運算晶片 ×8', -6.5, 6.5, 0, { part: 'xcd' });
      label(7, '散熱蓋＋導熱介面', -24, 6.9, -21, { part: 'lid', minE: .15 });
      labelLayer.innerHTML = labels.map(l => `<span data-part="${l.part}" style="position:absolute;white-space:nowrap;transform:translate(-50%,-50%);background:rgba(255,255,255,.9);padding:1px 6px;border-radius:2px;color:${l.color || '#17202b'};font-weight:600;border:1px solid rgba(0,0,0,.08)">${l.text}</span>`).join('');
      if (hiPart) highlight(hiPart);
    }

    const ray = new T.Raycaster(), ndc = new T.Vector2();
    function pickAt(e) {
      const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      // 散熱蓋是半透明的：拆開前點到它，改拿後面那個零件
      const hits = ray.intersectObjects(pickables, false).filter(x => x.object.visible);
      const solid = hits.find(x => x.object.userData.part !== 'lid');
      return (eCur < .3 && solid ? solid : hits[0] || {}).object?.userData.part || null;
    }
    function highlight(part) {
      hiPart = part || null;
      mats.forEach(m => { if (!m.emissive) return; m.emissive.setHex(hiPart && m.userData.part === hiPart ? 0xffc04d : 0x000000); m.emissiveIntensity = .35; });
      [...labelLayer.children].forEach(sp => { sp.style.outline = hiPart && sp.dataset.part === hiPart ? '2px solid #e8a33a' : ''; });
    }

    let down = null;
    cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: cam.th, p: cam.ph }; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', e => { if (!down) return; const s = .008 / (Deck.scale || 1); goal.th = cam.th = down.t - (e.clientX - down.x) * s; goal.ph = cam.ph = U.clamp(down.p - (e.clientY - down.y) * s, .15, 1.5); });
    cv.addEventListener('pointerup', e => {
      const moved = down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6; down = null; cv.style.cursor = 'grab';
      if (!moved && S.onPick) { const p = pickAt(e); if (p) { highlight(p); S.onPick(p); } }
    });
    cv.addEventListener('wheel', e => { e.preventDefault(); goal.d = cam.d = U.clamp(cam.d * (1 + e.deltaY * .001), 40, 220); }, { passive: false });

    const tmp = new T.Vector3();
    ctx.raf((dt, t) => {
      if (paused) return;
      const k = 1 - Math.exp(-dt * 6);
      eCur += (S.explode - eCur) * k;
      Object.keys(cam).forEach(key => { cam[key] += (goal[key] - cam[key]) * k; });
      layers.forEach((g, idx) => { if (g) g.position.y = eCur * lift(idx); });
      if (hiPart) mats.forEach(m => { if (m.emissive && m.userData.part === hiPart) m.emissiveIntensity = .3 + .2 * Math.sin(t * 4); });
      const dd = cam.d * (1 + eCur * .18), ty = cam.ty + eCur * 11; // 拆開時鏡頭往上、往後退，整組留在畫面內
      camera.position.set(cam.tx + dd * Math.sin(cam.ph) * Math.sin(cam.th), ty + dd * Math.cos(cam.ph), cam.tz + dd * Math.sin(cam.ph) * Math.cos(cam.th));
      camera.lookAt(cam.tx, ty, cam.tz);
      renderer.render(scene, camera);
      const spans = labelLayer.children;
      labels.forEach((l, i) => {
        const sp = spans[i]; if (!sp) return;
        const show = l.minE == null || eCur >= l.minE; sp.style.display = show ? '' : 'none'; if (!show) return;
        tmp.copy(l.v); tmp.y += eCur * lift(l.idx); tmp.project(camera);
        sp.style.left = ((tmp.x + 1) / 2 * w) + 'px'; sp.style.top = ((1 - tmp.y) / 2 * h) + 'px';
      });
    });
    ctx.onCleanup(() => { if (root) scene.remove(root); geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); edgeMat.dispose(); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); });

    build();
    return {
      set(p) { const rb = p.color && p.color !== S.color; Object.assign(S, p); if (rb) build(); },
      view(v, snap) { Object.assign(goal, v); if (snap) Object.assign(cam, v); },
      highlight, pause(v) { paused = v; }, get: () => S
    };
  }
  window.PKG3D = { mount, COL };
})();
