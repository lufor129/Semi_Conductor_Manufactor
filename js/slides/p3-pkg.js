/* 第三部分 · 先進封裝 2.5D：怎麼組起來（asm）→ 中介層怎麼變大（intp）→ CoPoS 方形面板（copos）
   頁序在 index.html 用 Deck.move 調整：pkg2 → asm → intp → copos → cowcmp。材料一律用白話，不寫縮寫。 */
(function () {
  const A = Deck.add.bind(Deck);
  const EP = '第三部分 · ① 先進封裝';

  /* ---------- 共用顏色與小零件 ---------- */
  const K = {
    si: '#a9bcd0', cu: '#c9793b', uf: '#f1e3a8', mold: '#4b5563', gpu: '#9fb5e3', hbA: '#f2cf8f', hbB: '#e6bd70',
    sub: '#86a86e', core: '#c9b98a', pcb: '#4f7a3a', carrier: '#c8cdd4', glass: '#bfe3ec', resin: '#eadfc6', bump: '#8a8f96', laser: '#8e5bd6', lsi: '#7f97b0'
  };
  const fitCanvas = cv => U.canvas(cv);
  // 一疊 HBM（直條紋）
  const hbm = (c, x, y, w, h, n) => { const lh = h / (n || 8); for (let k = 0; k < (n || 8); k++) { c.fillStyle = k % 2 ? K.hbA : K.hbB; c.fillRect(x, y + k * lh, w, lh - 0.8); } };
  const bumps = (c, x0, x1, y, n, r, col) => { for (let k = 0; k < n; k++) U.dot(c, n === 1 ? (x0 + x1) / 2 : x0 + k * (x1 - x0) / (n - 1), y, r, col || K.bump); };
  // 右上角「這一步在哪裡做」
  const where = (c, w, s) => {
    c.save(); c.font = '700 15px "PingFang TC","Noto Sans TC",sans-serif';
    const tw = c.measureText(s).width + 26, x = w - tw - 8, y = 8;
    c.fillStyle = '#fdf3ea'; c.fillRect(x, y, tw, 30); c.strokeStyle = '#d6781a'; c.lineWidth = 1.5; c.strokeRect(x + .5, y + .5, tw - 1, 29);
    c.restore(); U.txt(c, s, x + 13, y + 21, { size: 15, w: 700, color: '#b3541e' });
  };
  // 圖例：items = [[顏色, 名稱], ...]
  const legend = (c, x, y, items) => {
    let xx = x;
    items.forEach(([col, n]) => { c.fillStyle = col; c.fillRect(xx, y - 11, 16, 12); c.strokeStyle = 'rgba(0,0,0,.25)'; c.strokeRect(xx + .5, y - 10.5, 15, 11); U.txt(c, n, xx + 21, y, { size: 13, color: '#3e4b5b' }); c.save(); c.font = '500 13px "PingFang TC","Noto Sans TC",sans-serif'; xx += 34 + c.measureText(n).width; c.restore(); });
  };

  /* 一組「晶片＋中介層」的位置：cx＝這一組的中心、sw＝這一組的寬度 */
  const site = (cx, sw) => {
    const gw = sw * 0.36, hw = sw * 0.13, gap = sw * 0.035;
    return { cx, sw, gw, hw, gpu: [cx - gw / 2, cx + gw / 2], hL: [cx - gw / 2 - gap - hw, cx - gw / 2 - gap], hR: [cx + gw / 2 + gap, cx + gw / 2 + gap + hw], tsv: [-0.4, -0.22, -0.06, 0.06, 0.22, 0.4].map(f => cx + f * sw) };
  };
  // 晶片層：底部的微凸塊、填膠、模封，以及晶片本身。yT＝中介層頂面、dy＝晶片還離多高、ch＝晶片高
  function chipLayer(c, S, yT, ch, o) {
    const gapH = 7, dy = o.dy || 0, top = yT - gapH - ch - dy;
    if (o.mold > 0) { c.globalAlpha = o.mold; c.fillStyle = K.mold; c.fillRect(S.cx - S.sw * 0.47, yT - gapH - ch, S.sw * 0.94, ch + gapH); c.globalAlpha = 1; }
    [S.hL, S.gpu, S.hR].forEach(([a, b]) => {
      if (o.uf > 0) { c.globalAlpha = o.uf; c.fillStyle = K.uf; c.beginPath(); c.moveTo(a - 6, yT); c.lineTo(a, yT - gapH); c.lineTo(b, yT - gapH); c.lineTo(b + 6, yT); c.fill(); c.globalAlpha = 1; }
      bumps(c, a + 5, b - 5, yT - gapH / 2 - dy, Math.max(3, Math.round((b - a) / 9)), 2.4);
    });
    c.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
    U.box(c, K.gpu, S.gpu[0], top, S.gw, ch); if (S.gw > 70) U.txt(c, '運算晶片', S.cx, top + ch / 2 + 5, { align: 'center', size: 14, w: 700, color: '#17202b' });
    [S.hL, S.hR].forEach(([a]) => hbm(c, a, top, S.hw, ch, 8));
    c.globalAlpha = 1;
    return top;
  }
  // 矽中介層（CoWoS-S）：x0–x1 是這塊矽的範圍、T＝厚度、sites＝上面有幾組
  function siInterposer(c, x0, x1, yT, T, sites, o) {
    U.box(c, K.si, x0, yT, x1 - x0, T);
    const wb = 9, tsvD = o.tsvDepth;
    sites.forEach(S => {
      // 矽穿孔：從細線路層底下往下挖
      S.tsv.forEach(x => { const d = tsvD * (o.tsv === undefined ? 1 : o.tsv); if (d > 0) { c.fillStyle = '#f1e3a8'; c.fillRect(x - 4, yT + wb, 8, d); U.box(c, 'cu', x - 2.5, yT + wb, 5, d, { stroke: false }); } });
      if (o.c4 > 0) { c.globalAlpha = o.c4; S.tsv.forEach(x => U.dot(c, x, yT + T + 5, 5, K.bump)); c.globalAlpha = 1; }
    });
    // 最上面的細線路層
    const wv = o.wire === undefined ? 1 : o.wire;
    if (wv > 0) {
      c.globalAlpha = wv; c.fillStyle = '#e3ebf2'; c.fillRect(x0, yT, x1 - x0, wb);
      sites.forEach(S => { c.fillStyle = K.cu; [2, 5].forEach(dy => { c.fillRect(S.hL[0] + S.hw / 2, yT + dy, S.gpu[0] - S.hL[0] - S.hw / 2 + S.gw * 0.25, 1.6); c.fillRect(S.gpu[1] - S.gw * 0.25, yT + dy, S.hR[0] + S.hw / 2 - S.gpu[1] + S.gw * 0.25, 1.6); }); });
      c.globalAlpha = 1;
    }
  }

  /* =========================================================
     asm：CoWoS 怎麼組起來（① 名字 ② 八步 ③ 分工）
     ========================================================= */
  const ASM = [
    { t: '中介層晶圓先做好', d: '在晶圓廠，一片 12 吋矽晶圓：正面用曝光、蝕刻、鍍銅做出上萬條細線（和晶片後段導線同一套做法），再挖深孔填銅做矽穿孔，孔這時還埋在矽裡、沒有穿透。', where: '在哪做：台積電・晶圓廠' },
    { t: '晶片先測、切開，只挑好的', d: '運算晶片在自己的晶圓上做好，針測（CP）標出好壞，切開後只挑好的；HBM 由記憶體廠疊好、測好送來。這就是 Known Good Die。', where: '在哪做：晶圓廠＋記憶體廠' },
    { t: '放上整片中介層：CoW', d: '機器把運算晶片和 HBM 一顆顆夾起來、翻面、對準，用微凸塊焊在「還沒切開的整片中介層晶圓」上，一片同時放好幾組。這就是 Chip on Wafer。', where: '在哪做：台積電・先進封裝廠' },
    { t: '填膠、灌模封住', d: '晶片和中介層之間的縫灌進液態的膠（底部填膠），固化後包住凸塊；再用模封樹脂（樹脂混細砂）把整片蓋住、撐住，磨平露出晶片頂面。', where: '在哪做：台積電・先進封裝廠' },
    { t: '翻面磨薄、露出矽穿孔、長凸塊', d: '整片翻過來，從背面把中介層的矽磨到約 0.1 mm，矽穿孔的銅就露出來，上下接通了；再長出比較大的凸塊，之後接封裝基板。這麼薄的矽自己拿不起來，靠上面的晶片和模封撐著。', where: '在哪做：台積電・先進封裝廠' },
    { t: '切成一塊塊', d: '沿著切割道切開，一塊就是一組「晶片＋中介層」。中介層越大，一片晶圓切得越少，下兩頁會再回來看這個問題。', where: '在哪做：台積電・先進封裝廠' },
    { t: '接到封裝基板上：oS', d: '每一組焊到封裝基板上（on Substrate），再填一次膠；外圍貼補強框，有的再蓋金屬散熱蓋；基板底下植上錫球。封裝基板由載板廠做好送來。', where: '在哪做：台積電或封測廠' },
    { t: '成品測試，出貨', d: '通電做成品測試（FT），必要時再做系統級測試；好的出貨給客戶，再由系統廠焊到主機板上、裝進伺服器。主機板不在 CoWoS 的名字裡。', where: '在哪做：封測廠 → 系統廠' }
  ];
  function asmDraw(c, w, h, i, p, t) {
    const e = U.ease(p), L = 40, R = w - 40, W = R - L;
    where(c, w, ASM[i].where);
    legend(c, 16, h - 10, [[K.si, '矽'], [K.cu, '銅'], [K.uf, '填膠'], [K.mold, '模封樹脂'], [K.sub, '封裝基板'], [K.pcb, '主機板']]);
    if (i <= 5) {
      // 晶圓層級：畫兩組的寬度
      const yT = h * 0.5, ch = h * 0.15, T0 = h * 0.2, Tthin = h * 0.075, tsvDepth = Tthin - 7;
      const sep = i === 5 ? 16 * e : 0;
      const S1 = site(L + W * 0.25 - sep, W * 0.5), S2 = site(L + W * 0.75 + sep, W * 0.5);
      const T = i < 4 ? T0 : i === 4 ? U.lerp(T0, Tthin, e) : Tthin;
      const c4 = i === 4 ? U.clamp((e - 0.75) * 4, 0, 1) : i > 4 ? 1 : 0;
      if (i === 5) { siInterposer(c, L - sep, L + W / 2 - sep, yT, T, [S1], { tsvDepth, c4 }); siInterposer(c, L + W / 2 + sep, R + sep, yT, T, [S2], { tsvDepth, c4 }); }
      else siInterposer(c, L, R, yT, T, [S1, S2], { tsvDepth, wire: i === 0 ? U.clamp(e * 2, 0, 1) : 1, tsv: i === 0 ? U.clamp(e * 2 - 0.6, 0, 1) : 1, c4 });
      if (i === 0) {
        U.tag(c, '整片 12 吋矽晶圓（這裡只畫兩組的寬度）', L + W / 2, yT + T0 + 30, { align: 'center', size: 14 });
        if (e > 0.4) { U.tag(c, '↑ 細線路層：曝光、蝕刻、鍍銅', S1.cx, yT - 14, { align: 'center', size: 14, color: '#1f4fb5' }); }
        if (e > 0.8) { U.tag(c, '矽穿孔：挖深孔填銅，還沒穿透 →', S2.tsv[0] - 10, yT + tsvDepth + 26, { align: 'right', size: 14, color: '#b3541e' }); }
      } else {
        const ub = i === 1 ? 1 : 1;
        if (i === 1) {
          // 晶片在上方：測過、挑好的
          [S1, S2].forEach(S => chipLayer(c, S, yT, ch, { dy: h * 0.16, alpha: e }));
          if (e > 0.5) {
            [S1, S2].forEach(S => { U.txt(c, '✓', S.gpu[1] - 14, yT - 7 - ch - h * 0.16 + 20, { size: 18, w: 700, color: '#1f7a4d' }); });
            const rx = U.lerp(R - 60, R + 10, U.clamp((e - 0.5) * 2, 0, 1)); c.globalAlpha = 1 - U.clamp((e - 0.5) * 2, 0, 1) * 0.7;
            U.box(c, K.gpu, rx - 40, 34, 60, 34); U.txt(c, '✗', rx - 10, 58, { align: 'center', size: 20, w: 700, color: '#b3261e' }); c.globalAlpha = 1;
          }
          U.tag(c, '運算晶片：針測過、切開，只挑好的', S1.cx, 30, { align: 'center', size: 14, color: '#1f4fb5' });
          U.tag(c, 'HBM：記憶體廠疊好、測好送來', S2.cx - 30, 30, { align: 'center', size: 14, color: '#8a6a2e' });
        } else {
          const dy = i === 2 ? (1 - e) * h * 0.16 : 0;
          const uf = i === 3 ? U.clamp(e * 2, 0, 1) : i > 3 ? 1 : 0, mold = i === 3 ? U.clamp(e * 2 - 1, 0, 1) : i > 3 ? 1 : 0;
          [S1, S2].forEach(S => chipLayer(c, S, yT, ch, { dy, uf, mold }));
          const topY = yT - 7 - ch;
          if (i === 2) { U.tag(c, 'Chip on Wafer：焊在還沒切開的整片中介層上', L + W / 2, topY - 26, { align: 'center', size: 15, color: '#1f4fb5' }); }
          if (i === 3) {
            if (e > 0.2) U.tag(c, '底部填膠：灌進縫裡、包住凸塊', S1.cx, topY - 26, { align: 'center', size: 14, color: '#8a6a2e' });
            if (e > 0.6) U.tag(c, '模封樹脂：把整片蓋住、撐住', S2.cx, topY - 26, { align: 'center', size: 14, color: '#3e4b5b' });
          }
          if (i === 4) {
            // 磨輪在底下
            const gy = yT + T + 10;
            c.fillStyle = '#9aa1a9'; c.fillRect(L - 10, gy, W + 20, 14);
            for (let k = 0; k < 22; k++) { const x = L - 10 + ((k * 31 + t * 140) % (W + 20)); c.fillStyle = '#6f7780'; c.fillRect(x, gy + 2, 6, 10); }
            U.tag(c, '翻過來從背面磨（這裡照原方向畫）', L + W / 2, topY - 26, { align: 'center', size: 15, color: '#3e4b5b' });
            if (e > 0.8) U.tag(c, '矽剩約 0.1 mm，矽穿孔的銅露出來 → 長出較大的凸塊', L + W / 2, gy + 44, { align: 'center', size: 14, color: '#1f7a4d' });
          }
          if (i === 5) {
            const sx = L + W / 2, by = U.lerp(topY - 40, yT + T + 20, e);
            c.strokeStyle = '#b3261e'; c.setLineDash([6, 5]); c.lineWidth = 2; c.beginPath(); c.moveTo(sx, topY - 40); c.lineTo(sx, by); c.stroke(); c.setLineDash([]);
            U.tag(c, '沿切割道切開：一塊＝一組「晶片＋中介層」', L + W / 2, topY - 52, { align: 'center', size: 15, color: '#b3261e' });
          }
        }
      }
    } else {
      // 單一組：接到封裝基板（oS）→ 測試、出貨
      const sw = Math.min(W * 0.62, 520), cx = w / 2, S = site(cx, sw), ch = h * 0.17, Tthin = h * 0.06;
      const subW = sw * 1.32, subH = h * 0.12, subY = h * 0.6;
      const drop = i === 6 ? (1 - U.clamp(e * 1.6, 0, 1)) * 60 : 0;
      const yT = subY - 12 - Tthin - drop;
      const pcbIn = i === 7 ? U.clamp(e * 1.5, 0, 1) : 0;
      // 主機板（第 8 步滑進來）
      if (i === 7) { c.globalAlpha = pcbIn; U.box(c, K.pcb, cx - subW * 0.7, subY + subH + 18, subW * 1.4, 24); U.txt(c, '主機板（系統廠焊上去）', cx + subW * 0.68, subY + subH + 35, { align: 'right', size: 13, w: 700, color: '#fff' }); c.globalAlpha = 1; }
      // 封裝基板：上下多層薄膜＋中間硬核心
      U.box(c, K.sub, cx - subW / 2, subY, subW, subH * 0.3); U.box(c, K.core, cx - subW / 2, subY + subH * 0.3, subW, subH * 0.4); U.box(c, K.sub, cx - subW / 2, subY + subH * 0.7, subW, subH * 0.3);
      U.txt(c, '封裝基板', cx - subW / 2 + 8, subY + subH * 0.55 + 5, { size: 13, w: 700, color: '#3e4b5b' });
      const ballA = i === 6 ? U.clamp(e * 3 - 2, 0, 1) : 1;
      if (ballA > 0) { c.globalAlpha = ballA; bumps(c, cx - subW / 2 + 14, cx + subW / 2 - 14, subY + subH + 7, 16, 6.5, '#8a8f96'); c.globalAlpha = 1; }
      // 中介層＋晶片
      siInterposer(c, cx - sw / 2, cx + sw / 2, yT, Tthin, [S], { tsvDepth: Tthin - 6, c4: 1 });
      if (i === 7 || e > 0.6) { c.fillStyle = 'rgba(241,227,168,.9)'; c.fillRect(cx - sw / 2 - 6, yT + Tthin, sw + 12, subY - yT - Tthin); S.tsv.forEach(x => U.dot(c, x, yT + Tthin + 5, 5, K.bump)); }
      chipLayer(c, S, yT, ch, { uf: 1, mold: 1 });
      // 補強框與散熱蓋
      const lidA = i === 6 ? U.clamp(e * 2.5 - 1.3, 0, 1) : 1;
      if (lidA > 0) {
        c.globalAlpha = lidA; c.fillStyle = '#b0b7bf'; c.fillRect(cx - subW / 2 + 6, subY - 26, 22, 26); c.fillRect(cx + subW / 2 - 28, subY - 26, 22, 26);
        c.setLineDash([6, 5]); c.strokeStyle = '#6a7888'; c.lineWidth = 1.5; c.strokeRect(cx - subW / 2 + 6, yT - 7 - ch - 16, subW - 12, 10); c.setLineDash([]); c.globalAlpha = 1;
      }
      const topY = yT - 7 - ch;
      if (i === 6) {
        U.tag(c, 'on Substrate：一組組焊到封裝基板上', cx, 30, { align: 'center', size: 15, color: '#1f4fb5' });
        if (lidA > 0.5) { U.tag(c, '補強框', cx - subW / 2 + 17, subY - 34, { align: 'center', size: 13 }); U.tag(c, '有的再蓋散熱蓋（虛線）', cx, topY - 30, { align: 'center', size: 13, color: '#3e4b5b' }); }
        if (ballA > 0.5) U.tag(c, '錫球：之後焊主機板用', cx + subW / 2 - 70, subY + subH + 36, { align: 'center', size: 13 });
        U.tag(c, '封裝基板：載板廠做好送來', cx - subW / 2 + 90, subY + subH + 36, { align: 'center', size: 13, color: '#4f6f45' });
      } else {
        const stamp = U.clamp(e * 2, 0, 1);
        c.globalAlpha = stamp; U.tag(c, '✓ 成品測試（FT）：通電跑一遍', cx, 30, { align: 'center', size: 16, color: '#1f7a4d' }); c.globalAlpha = 1;
        if (pcbIn > 0.8) U.tag(c, '出貨後：系統廠焊上主機板、裝進伺服器', cx, subY + subH + 70, { align: 'center', size: 14, color: '#3e4b5b' });
      }
    }
  }
  // ① 名字怎麼念：剖面（由上到下）＝名字（由左念到右）＝組裝（由先到後）
  function nameDraw(c, w, h, t, p) {
    const rowsY = [h * 0.27, h * 0.42, h * 0.55, h * 0.68], x0 = 24, sw = w * 0.36, cx = x0 + sw / 2;
    const k = Math.floor(t / 1.8) % 4, pulse = 0.5 + 0.5 * Math.sin(t * 4);
    // 上方大字 CoWoS
    const letters = [['C', '#1f4fb5', 0], ['o', '#9aa8b8', -1], ['W', '#5f7f9f', 1], ['o', '#9aa8b8', -1], ['S', '#4f7a3a', 2]];
    let lx = w * 0.42;
    U.txt(c, '名字：', lx - 70, 50, { size: 18, w: 700, color: '#3e4b5b' });
    letters.forEach(([s, col, row]) => { const on = row === k; U.txt(c, s, lx, 56, { size: s === 'o' ? 30 : 44, w: 700, color: on ? '#b3541e' : col }); c.save(); c.font = `700 ${s === 'o' ? 30 : 44}px sans-serif`; lx += c.measureText(s).width + 6; c.restore(); });
    U.txt(c, '（o＝on，放在…上面）', lx + 8, 50, { size: 14, color: '#6a7888' });
    // 欄標題
    U.txt(c, '剖面：由上到下', cx, rowsY[0] - 56, { align: 'center', size: 15, w: 700, color: '#6a7888' });
    U.txt(c, '名字：由左念到右', w * 0.56, rowsY[0] - 56, { align: 'center', size: 15, w: 700, color: '#6a7888' });
    U.txt(c, '組裝：由先到後', w * 0.84, rowsY[0] - 56, { align: 'center', size: 15, w: 700, color: '#6a7888' });
    // 剖面
    const S = site(cx, sw * 0.86);
    const iy = rowsY[1] - 13, ih = 26, sy = rowsY[2] - 22, sh = 44, py = rowsY[3] - 13;
    chipLayer(c, S, iy, h * 0.11, { uf: 1, mold: 0 });
    siInterposer(c, cx - sw * 0.45, cx + sw * 0.45, iy, ih, [S], { tsvDepth: ih - 6, c4: 1 });
    U.box(c, K.sub, x0 + sw * 0.02, sy, sw * 0.96, sh * 0.3); U.box(c, K.core, x0 + sw * 0.02, sy + sh * 0.3, sw * 0.96, sh * 0.4); U.box(c, K.sub, x0 + sw * 0.02, sy + sh * 0.7, sw * 0.96, sh * 0.3);
    bumps(c, x0 + 20, x0 + sw - 20, sy + sh + 6, 14, 5.5);
    U.box(c, K.pcb, x0 - 10, py + 6, sw + 20, 22);
    // 每一列：名字、組裝順序
    const R = [
      ['Chip', '#1f4fb5', '晶片：運算晶片＋HBM', '① 先把晶片放上中介層'],
      ['on Wafer', '#5f7f9f', '中介層：在一片晶圓上做', '　（這兩層先接＝CoW）'],
      ['on Substrate', '#4f7a3a', '封裝基板', '② 切開後才接上＝oS'],
      ['（主機板）', '#9aa8b8', '不在名字裡', '③ 出貨後由系統廠焊上']
    ];
    R.forEach(([n, col, d, ord], r) => {
      const y = rowsY[r], on = r === k;
      if (on) { c.fillStyle = `rgba(253,227,200,${0.35 + 0.35 * pulse})`; c.fillRect(8, y - 26, w - 16, 44); }
      U.txt(c, n, w * 0.45, y + 2, { size: r === 3 ? 20 : 26, w: 700, color: col });
      U.txt(c, d, w * 0.45, y + 20, { size: 13.5, color: '#3e4b5b' });
      U.txt(c, ord, w * 0.72, y + 6, { size: 16, w: r < 3 ? 700 : 500, color: r < 2 ? '#1f4fb5' : r === 2 ? '#1f7a4d' : '#6a7888' });
    });
    // 右邊的括號：前兩列一起＝CoW
    c.strokeStyle = '#1f4fb5'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * 0.70, rowsY[0] - 14); c.lineTo(w * 0.705 - 6, rowsY[0] - 14); c.lineTo(w * 0.705 - 6, rowsY[1] + 14); c.lineTo(w * 0.70, rowsY[1] + 14); c.stroke();
    U.txt(c, '注意：Wafer 是「做中介層的那片晶圓」，不是運算晶片原本的晶圓', 16, h - 44, { size: 15, w: 700, color: '#1f4fb5' });
    U.txt(c, '同一套念法：CoPoS＝Chip on Panel on Substrate（中介層改在方形面板上做）；CoWoP＝Chip on Wafer on PCB（拿掉封裝基板）', 16, h - 16, { size: 13.5, color: '#3e4b5b' });
  }
  // ③ 誰負責哪一段：分工圖
  const STAGES = ['設計', '做晶片', '做中介層', 'CoW', 'oS', '測試', '上主機板'];
  const LANES = [
    ['IC 設計公司', '例：NVIDIA、AMD', [[0, 1, '設計、下單', '#d8e2f5']]],
    ['台積電・晶圓廠', '', [[1, 2, '運算晶片', K.gpu], [2, 3, '中介層晶圓', K.si]]],
    ['記憶體廠', 'SK 海力士、三星、美光', [[1, 3, 'HBM：疊好、測好', K.hbA]]],
    ['載板廠', 'Ibiden、欣興等', [[2, 4, '封裝基板', K.sub]]],
    ['台積電・先進封裝廠', '', [[3, 4, 'CoW', '#f6c99a'], [4, 5, 'oS', '#f6c99a']]],
    ['封測廠', '', [[4, 5, 'oS（部分）', '#e2d4f0'], [5, 6, '成品測試', '#e2d4f0']]],
    ['系統廠', '伺服器代工', [[6, 7, '焊上主機板', '#cfe3c2']]]
  ];
  // 物流箭頭：[從哪一列、哪一欄結束] → [到哪一列、哪一欄開始]
  const FLOWS = [[0, 1, 1, 1], [1, 2, 4, 3], [1, 3, 4, 3], [2, 3, 4, 3], [3, 4, 4, 4], [3, 4, 5, 4], [4, 5, 5, 5], [5, 5, 5, 5], [5, 6, 6, 6]];
  function whoDraw(c, w, h, t, p) {
    const lx = 16, lw = 168, gx = lx + lw + 10, gw = w - gx - 16, cw = gw / STAGES.length, top = 46, rh = (h - top - 58) / LANES.length;
    STAGES.forEach((s, k) => { U.txt(c, s, gx + (k + 0.5) * cw, 30, { align: 'center', size: 14.5, w: 700, color: k === 3 || k === 4 ? '#b3541e' : '#3e4b5b' }); c.strokeStyle = '#eef2f6'; c.lineWidth = 1; c.beginPath(); c.moveTo(gx + k * cw, top - 6); c.lineTo(gx + k * cw, top + rh * LANES.length); c.stroke(); });
    const pos = {};
    LANES.forEach(([n, ex, bars], r) => {
      const y = top + r * rh;
      c.fillStyle = r % 2 ? '#fafbfc' : '#fff'; c.fillRect(lx, y, w - lx - 16, rh);
      U.txt(c, n, lx + 4, y + rh / 2 + (ex ? -2 : 5), { size: 15, w: 700, color: '#17202b' });
      if (ex) U.txt(c, ex, lx + 4, y + rh / 2 + 16, { size: 12.5, color: '#6a7888' });
      bars.forEach(([a, b, s, col]) => {
        const appear = U.clamp(p * 1.6 - a * 0.12, 0, 1); if (appear <= 0) return;
        const x = gx + a * cw + 4, bw = (b - a) * cw - 8;
        c.globalAlpha = appear; U.box(c, col, x, y + 6, bw, rh - 12); U.txt(c, s, x + bw / 2, y + rh / 2 + 5, { align: 'center', size: s.length > 4 ? 12.5 : 13.5, w: 700, color: '#17202b' }); c.globalAlpha = 1;
      });
      pos[r] = y + rh / 2;
    });
    if (p > 0.8) FLOWS.forEach(([r0, c0, r1, c1], q) => {
      if (r0 === r1 && c0 === c1) return;
      const x0 = gx + c0 * cw - 4, y0 = pos[r0], x1 = gx + c1 * cw + 4, y1 = pos[r1];
      c.strokeStyle = 'rgba(179,84,30,.45)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo((x0 + x1) / 2 + 10, y0, (x0 + x1) / 2 - 10, y1, x1, y1); c.stroke();
      const f = (t * 0.45 + q * 0.17) % 1, u = 1 - f;
      const bx = u * u * u * x0 + 3 * u * u * f * ((x0 + x1) / 2 + 10) + 3 * u * f * f * ((x0 + x1) / 2 - 10) + f * f * f * x1, by = u * u * u * y0 + 3 * u * u * f * y0 + 3 * u * f * f * y1 + f * f * f * y1;
      U.dot(c, bx, by, 3.5, '#d6781a');
    });
    U.txt(c, '台積電從運算晶片、中介層一路做到 CoW；oS 和測試自己做，也交一部分給封測廠', lx, h - 14, { size: 14.5, w: 700, color: '#b3541e' });
  }
  const ASM_SIDE = [
    { h: '記住一句話', b: '名字由左念到右＝剖面由上到下＝組裝由先到後', p: 'CoW：晶片先放上整片中介層晶圓；oS：切開後才接到封裝基板；主機板是客戶最後焊的，不在名字裡。' },
    { h: '為什麼是這個順序？', b: '中介層太薄、太脆，要先有人撐著', p: '中介層磨薄後只剩約 0.1 mm，又大又脆，自己拿不起來。先把晶片接上去、灌模撐住，再磨薄、切開，最後才接到基板，比較不會破、不會翹。' },
    { h: '一條龍，但不是全包', b: '材料從四面八方送來，在封裝廠會合', p: 'HBM 和封裝基板由別家做好送來；台積電做運算晶片、中介層到 CoW；oS 和測試自己做，也交一部分給封測廠；最後由系統廠焊上主機板。' }
  ];
  A({
    id: 'asm', part: 3, minutes: 5, short: 'CoWoS 怎麼組起來（順序、名字、分工）', eyebrow: EP,
    title: 'CoWoS 怎麼組起來？名字就是組裝順序', en: 'Chip on Wafer on Substrate',
    thesis: '前兩頁看了成品長什麼樣子，這一頁看<b>它是按什麼順序組起來的</b>。① 名字怎麼念 ② 一步一步組 ③ 誰負責哪一段。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('as-m', ['① 名字怎麼念', '② 一步一步組', '③ 誰負責哪一段'], 0)}</div>
        ${U.figHTML('as-cv', '', '')}
        <div id="as-stw" hidden>${U.stepperHTML('as-st')}</div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="as-h"></h4><div class="bigword" id="as-b" style="font-size:22px"></div><p id="as-p" style="font-size:16.5px;margin:4px 0 0"></p></div>`,
        points: ['CoW：晶片先放上整片中介層晶圓', 'oS：切開之後才接到封裝基板', '主機板：出貨後由系統廠焊'],
        analogy: { icon: 'bread', t: '比喻', p: '像烤一整盤夾心餅乾：先把餡料（晶片）擺上整片麵皮（中介層晶圓），一起烤好、切塊，再一塊塊裝進盒子（封裝基板）。' }
      })}</div>`,
    init(el, ctx) {
      const cv = U.$(el, '#as-cv');
      let G = fitCanvas(cv), m = 0, st = 0, sp = 1, tp = 0;
      const ft = cv.closest('.fig').querySelector('.fig-title span');
      U.stepper(el, 'as-st', ASM, i => { st = i; sp = U.reduced() ? 1 : 0; }, ctx, { interval: 3600 });
      U.onSeg(el, 'as-m', i => {
        m = i; tp = U.reduced() ? 1 : 0;
        U.$(el, '#as-stw').hidden = i !== 1; G = fitCanvas(cv);
        const s = ASM_SIDE[i]; U.$(el, '#as-h').textContent = s.h; U.$(el, '#as-b').textContent = s.b; U.$(el, '#as-p').textContent = s.p;
        if (ft) ft.textContent = ['名字、剖面、組裝順序對照（示意）', 'CoWoS-S 組裝（剖面示意，厚度放大很多倍畫）', '誰負責哪一段（公開資訊，示意）'][i];
      });
      ctx.raf((dt, t) => {
        sp = Math.min(1, sp + dt / 1.5); tp = Math.min(1, tp + dt / 2);
        const { c, w, h } = G; c.clearRect(0, 0, w, h);
        if (m === 0) nameDraw(c, w, h, t, tp);
        else if (m === 1) asmDraw(c, w, h, st, sp, t);
        else whoDraw(c, w, h, t, tp);
      });
    },
    notes: `前兩頁看的都是做好的成品：從上到下是晶片、中介層、封裝基板、主機板。很多人看到這張剖面，會以為封裝是從基板開始，一層一層往上蓋，就像蓋房子。其實不是。這一頁看它真正的組裝順序，有三個分頁。

第一個分頁，名字怎麼念。CoWoS 是 Chip on Wafer on Substrate，o 就是 on，放在什麼上面。念法有個規律：名字由左念到右，剛好就是剖面由上到下，也剛好是組裝由先到後。Chip 是最上面的運算晶片和 HBM；Wafer 是中介層，因為它是在一片晶圓上做的；Substrate 是封裝基板。組裝時，先把 Chip 接到 Wafer 上，這叫 CoW；切開之後才接到 Substrate 上，這叫 oS。最下面的主機板不在名字裡，是出貨之後由客戶的系統廠焊上去的。特別注意：這裡的 Wafer 指的是做中介層的那片晶圓，不是運算晶片原本的晶圓。後面兩頁會看到同一套念法：CoPoS 的 P 是方形面板，CoWoP 最後的 P 是主機板。

第二個分頁，一步一步組，按下一步。右上角會標這一步在哪裡做。
第一步，中介層晶圓先做好。這在晶圓廠做：一片 12 吋矽晶圓，正面用曝光、蝕刻、鍍銅做出上萬條細線，和第二部分晶片後段導線同一套做法；再挖深孔、填銅，做出矽穿孔。注意孔這時還埋在矽裡，沒有穿透。
第二步，晶片先測、切開，只挑好的。運算晶片在自己的晶圓上做好，針測標出好壞，切開後只挑好的；HBM 由記憶體廠疊好、測好送過來。這就是這一章第一頁講的 Known Good Die。
第三步，CoW。機器把運算晶片和 HBM 一顆一顆夾起來、翻面、對準，用微凸塊焊在還沒切開的整片中介層晶圓上，一片晶圓同時放好幾組。
第四步，填膠、灌模。晶片和中介層之間的縫，灌進液態的膠，叫底部填膠，固化後把凸塊包住；再用模封樹脂，就是樹脂裡混了細砂，把整片蓋住、撐住，然後磨平。
第五步，翻面磨薄。整片翻過來，從背面把中介層的矽磨到大約 0.1 毫米，第一步埋在裡面的矽穿孔就露出來了，上下接通；再長出比較大的凸塊，等一下接封裝基板用。這就是為什麼順序是先 CoW：0.1 毫米的矽又大又脆，自己拿不起來，要靠上面的晶片和模封撐著，才能磨、才能切。
第六步，切開。沿著切割道切，一塊就是一組晶片加中介層。中介層越大，一片晶圓能切的越少，這個問題下兩頁會再回來。
第七步，oS。每一組焊到封裝基板上，再填一次膠；外圍貼補強框，有的再蓋金屬散熱蓋；基板底下植錫球。封裝基板是載板廠做好送來的：中間是玻璃纖維布加樹脂的硬板，上下再疊十幾層樹脂薄膜和銅線。
第八步，成品測試、出貨。通電做成品測試，必要時再做系統級測試；好的出貨給客戶，系統廠再把它焊到主機板上、裝進伺服器。

第三個分頁，誰負責哪一段。橫的是時間順序，直的是公司類型。IC 設計公司設計、下單；台積電的晶圓廠做運算晶片，也做中介層晶圓；記憶體廠做 HBM，疊好、測好送來；載板廠做封裝基板。這些東西最後在台積電的先進封裝廠會合，做 CoW。oS 和測試台積電自己做，也有一部分交給封測廠。最後，系統廠焊上主機板、組成伺服器。

就像烤一整盤夾心餅乾：先把餡料擺上整片麵皮，一起烤好、切塊，再一塊塊裝進盒子。這一頁是 CoWoS-S 的做法，中介層是一整片矽。下一頁看：中介層要做得更大，該怎麼辦。`
  });

  /* =========================================================
     intp：中介層怎麼變大：CoWoS-S → CoWoS-L
     ========================================================= */
  // 為什麼中介層要用曝光機：線寬比一比＋晶圓廠做法（原在 cowcmp 頁）
  function whyLitho(c, w, h, e) {
    const L = 20, R = w - 20;
    U.txt(c, '線寬比一比（越往下越細，對數刻度）', L, 28, { size: 16, w: 700, color: '#17202b' });
    const rows = [['主機板（電路板）', 100, '電路板級乾膜曝光', '#4f7a3a'], ['封裝基板', 10, '載板級乾膜曝光＋電鍍', '#6f8f5a'], ['矽中介層', 0.5, '晶圓廠曝光機（在矽上）', '#7f97b0'], ['晶片最底層導線', 0.015, '最先進曝光機（EUV）', '#1f4fb5']];
    const bx = L + 150, bw = R - bx - 230;
    rows.forEach(([n, v, how, col], k) => {
      const y = 48 + k * 50, frac = (Math.log10(v) + 2.2) / 4.2 * e;
      U.txt(c, n, L, y + 22, { size: 15, w: 700, color: k === 2 ? '#b3541e' : '#17202b' });
      c.fillStyle = col; c.fillRect(bx, y + 6, Math.max(4, bw * frac), 24);
      U.txt(c, (v >= 1 ? v + ' µm' : v < 0.1 ? '約 15 nm' : '約 0.5–1 µm'), bx + Math.max(4, bw * frac) + 8, y + 24, { size: 14, w: 700, color: '#17202b' });
      U.txt(c, how, R, y + 24, { align: 'right', size: 14, color: k >= 2 ? '#b3541e' : '#3e4b5b' });
      if (k === 2) { c.strokeStyle = '#d6781a'; c.lineWidth = 2; c.strokeRect(L - 6, y + 2, R - L + 12, 34); }
    });
    const y0 = 270;
    U.txt(c, '大家都用曝光，但 1 µm 以下要在平整的矽上、用晶圓廠的曝光機（和晶片後段導線同一套）', L, y0, { size: 16, w: 700, color: '#17202b' });
    const steps = ['① 塗光阻', '② 曝光機照出線路', '③ 蝕刻挖溝', '④ 鍍銅、磨平'], sw = (R - L - 30) / 4;
    steps.forEach((s, k) => {
      const x = L + k * (sw + 10), y = y0 + 16, on = e * 4 > k;
      c.fillStyle = on ? (k === 1 ? '#fbe3c8' : '#eef2f6') : '#f7f8fa'; c.fillRect(x, y, sw, 120); c.strokeStyle = k === 1 ? '#d6781a' : '#c9d2dc'; c.lineWidth = k === 1 ? 2 : 1; c.strokeRect(x, y, sw, 120);
      U.txt(c, s, x + sw / 2, y + 22, { align: 'center', size: 15, w: 700, color: '#17202b' });
      const sx = x + 16, sy = y + 70, ww = sw - 32;
      U.box(c, 'si', sx, sy + 20, ww, 22, { stroke: false });
      if (k === 0) U.box(c, 'pr', sx, sy + 8, ww, 12, { stroke: false });
      if (k === 1) { U.box(c, 'pr', sx, sy + 8, ww, 12, { stroke: false }); c.fillStyle = 'rgba(160,110,230,.35)'; [0.2, 0.5, 0.8].forEach(f => c.fillRect(sx + ww * f - 6, sy - 26, 12, 34)); U.txt(c, '光', sx + ww / 2, sy - 30, { align: 'center', size: 13, color: '#6b3fb0' }); }
      if (k >= 2) { c.fillStyle = k === 3 ? U.MAT.cu : '#fbfcfd'; [0.2, 0.5, 0.8].forEach(f => c.fillRect(sx + ww * f - 6, sy + 20, 12, 12)); }
      if (k === 2) { U.box(c, 'pr', sx, sy + 8, ww, 12, { stroke: false }); c.fillStyle = '#fbfcfd'; [0.2, 0.5, 0.8].forEach(f => c.fillRect(sx + ww * f - 6, sy + 8, 12, 12)); }
      if (k < 3) U.arrow(c, x + sw + 1, y + 60, x + sw + 9, y + 60, '#9aa8b8', 2);
    });
    U.txt(c, '好消息：不用 EUV，較舊、較便宜的曝光機就夠', L, y0 + 170, { size: 15, w: 700, color: '#1f7a4d' });
    U.txt(c, '壞消息：曝光機一次只能照一格（約 26×33 mm）→ 中介層要做大就得拼接', L, y0 + 198, { size: 15, w: 700, color: '#b3261e' });
  }
  // ① CoWoS-S：中介層就是一整片矽
  function sDraw(c, w, h, t, p) {
    const e = U.ease(p), lw = w * 0.56, L = 24, R = lw - 10, W = R - L;
    const yT = h * 0.42, T = h * 0.11, S = site(L + W / 2, W * 0.96);
    chipLayer(c, S, yT, h * 0.14, { uf: 1, mold: 0, alpha: 0.55 });
    siInterposer(c, L, R, yT, T, [S], { tsvDepth: T - 6, c4: 1 });
    c.globalAlpha = 0.5; U.box(c, K.sub, L - 6, yT + T + 12, W + 12, 34); c.globalAlpha = 1;
    U.tag(c, '整片都是矽：中介層＝那片晶圓本身', L + W * 0.42, yT + T * 0.72, { align: 'center', size: 14, color: '#17202b' });
    U.tag(c, '細線路：0.5–1 µm，晶圓廠曝光機做', L + W / 2, yT - h * 0.14 - 30, { align: 'center', size: 14, color: '#1f4fb5' });
    U.tag(c, '矽穿孔：上下接通 →', S.tsv[5] - 10, yT + T * 0.38, { align: 'right', size: 13.5, color: '#b3541e' });
    // 右：上視，曝光一格一格拼接
    const gx = lw + 20, gw = w - gx - 20, cellW = gw / 3.4, cellH = cellW * 33 / 26, gy = 60;
    U.txt(c, '上視：一次曝光只能印一格', gx, 30, { size: 15, w: 700, color: '#17202b' });
    const n = Math.min(3.3, 0.6 + e * 2.7);
    c.fillStyle = '#d3deea'; c.fillRect(gx, gy, cellW * n, cellH);
    c.strokeStyle = '#1f4fb5'; c.lineWidth = 2; c.setLineDash([6, 4]);
    for (let q = 0; q < Math.ceil(n); q++) c.strokeRect(gx + q * cellW + 2, gy + 2, Math.min(cellW, cellW * (n - q)) - 4, cellH - 4);
    c.setLineDash([]);
    for (let q = 1; q < Math.ceil(n); q++) { c.strokeStyle = '#b3261e'; c.lineWidth = 3; c.beginPath(); c.moveTo(gx + q * cellW, gy); c.lineTo(gx + q * cellW, gy + cellH); c.stroke(); }
    U.txt(c, `約 ${n.toFixed(1)} 格光罩大小`, gx, gy + cellH + 28, { size: 17, w: 700, color: n > 3 ? '#b3261e' : '#17202b' });
    U.txt(c, '紅線：拼接的接縫', gx, gy + cellH + 52, { size: 14, color: '#b3261e' });
    ['做不大：上限約 3.3 格', '大片矽很貴', '越大越容易被缺陷打中', '加熱容易翹'].forEach((s, k) => { if (e > 0.6) U.txt(c, '✗ ' + s, gx, gy + cellH + 86 + k * 26, { size: 15, w: k ? 500 : 700, color: '#b3261e' }); });
  }
  // 拼出來的中介層：CoWoS-L（圓形托盤）／CoPoS（方形玻璃托盤）共用
  const LSTEPS = [
    { t: '暫時的托盤', d: '先準備一片圓形的承載晶圓，只當工作檯用，最後會拿掉。', dg: '一片 31 × 31 公分的方形玻璃托盤，表面塗一層「之後可以用雷射剝開」的薄膠。據報導用玻璃：很平、很硬，而且透光，雷射照得進去。' },
    { t: '長銅柱、放小矽橋', d: '在托盤上電鍍一根根銅柱，負責上下通電；再把事先做好、測過的小矽橋放在晶片交界的位置。小矽橋是一小塊矽，上面有超細的線路，L 就是 Local（局部）。', dg: '和 CoWoS-L 一樣：長銅柱、放小矽橋。差別是方形面板一次可以排很多組。' },
    { t: '灌模封樹脂、磨平', d: '用模封樹脂把銅柱和小矽橋包起來，再磨平、露出頂端。樹脂裡埋著銅柱和小矽橋，這就是新的中介層本體。', dg: '灌樹脂時，小矽橋會被擠得微微跑位（晶片偏移），下一步曝光要量出來、跟著修正。' },
    { t: '鍍上銅線層', d: '上面交替做幾層：塗感光樹脂、曝光、鍍銅，做出銅線層。線寬幾微米，比矽中介層粗，但不受一格光罩的限制。最細的線交給小矽橋。', dg: '面板這麼大，塗佈、曝光、電鍍都要用新設備，還要做到接近晶圓廠的精細，這是最大的挑戰之一。' },
    { t: '放上晶片和 HBM、灌模', d: '接著和 CoWoS-S 一樣：運算晶片和 HBM 焊上去、填膠、灌模。', dg: '晶片和 HBM 焊上去、填膠、灌模。這一步就是名字裡的 Chip on Panel。' },
    { t: '拿掉托盤、長凸塊、切開', d: '托盤拿掉，底下長出凸塊，切成一塊塊，再接到封裝基板（oS）。成品裡沒有那片圓形托盤：它只是工作檯。', dg: '雷射從玻璃背面照進去，薄膠失去黏性，玻璃托盤就剝下來；接著長凸塊、切開、接到封裝基板（oS）。成品裡沒有這片玻璃。' }
  ];
  function lDraw(c, w, h, i, p, t, glass) {
    const e = U.ease(p), L = 30, R = w - 30, W = R - L;
    const yC = h * 0.66, cH = 26, pillarH = h * 0.1, rdlH = 22, ch = h * 0.13;
    const S1 = site(L + W * 0.25, W * 0.5), S2 = site(L + W * 0.75, W * 0.5), sites = [S1, S2];
    const remove = i === 5 ? U.clamp(e * 1.6, 0, 1) : 0;
    // 右上：上視小圖（圓形晶圓或方形面板，上面排了幾組）
    const ix = w - 150, iy = 14, isz = 100;
    if (glass) { c.fillStyle = K.glass; c.fillRect(ix, iy, isz, isz); c.strokeStyle = '#5aa5b8'; c.strokeRect(ix + .5, iy + .5, isz - 1, isz - 1); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { c.fillStyle = '#d9c7a0'; c.fillRect(ix + 6 + a * 31, iy + 6 + b * 31, 27, 27); } U.txt(c, '方形面板（上視）', ix + isz / 2, iy + isz + 16, { align: 'center', size: 12.5, color: '#3e4b5b' }); }
    else { c.fillStyle = K.carrier; c.beginPath(); c.arc(ix + isz / 2, iy + isz / 2, isz / 2, 0, 7); c.fill(); [[-1, -1], [0, -1], [-1, 0], [0, 0]].forEach(([a, b]) => { c.fillStyle = '#d9c7a0'; c.fillRect(ix + isz / 2 + a * 33 + 2, iy + isz / 2 + b * 33 + 2, 29, 29); }); U.txt(c, '圓形托盤（上視）', ix + isz / 2, iy + isz + 16, { align: 'center', size: 12.5, color: '#3e4b5b' }); }
    // 托盤
    const cy = yC + remove * 50;
    c.globalAlpha = 1 - remove * 0.85;
    U.box(c, glass ? K.glass : K.carrier, L, cy, W, cH);
    if (glass) { c.fillStyle = 'rgba(142,91,214,.45)'; c.fillRect(L, cy - 3, W, 3); }
    U.txt(c, glass ? '方形玻璃托盤（暫時）' : '圓形承載晶圓：暫時的托盤', L + 8, cy + 18, { size: 13, w: 700, color: '#3e4b5b' });
    c.globalAlpha = 1;
    if (i === 5 && glass && e < 0.7) for (let k = 0; k < 14; k++) { const x = L + 20 + k * (W - 40) / 13; c.strokeStyle = `rgba(142,91,214,${0.5 + 0.4 * Math.sin(t * 8 + k)})`; c.lineWidth = 2; c.beginPath(); c.moveTo(x, h - 30); c.lineTo(x, yC + cH); c.stroke(); }
    if (i === 0) { U.tag(c, glass ? '玻璃托盤＋可以用雷射剝開的薄膠（紫線）' : '只當工作檯，最後會拿掉', L + W / 2, yC - 20, { align: 'center', size: 15, color: '#b3541e' }); return; }
    // 銅柱與小矽橋
    const base = yC, ph = i === 1 ? pillarH * U.clamp(e * 1.4, 0, 1) : pillarH;
    const lsiDrop = i === 1 ? (1 - U.clamp(e * 1.6 - 0.5, 0, 1)) * 60 : 0;
    const moldA = i === 2 ? U.clamp(e * 1.5, 0, 1) : i > 2 ? 1 : 0;
    if (moldA > 0) { c.globalAlpha = moldA; c.fillStyle = K.mold; c.fillRect(L, base - pillarH, W, pillarH); c.globalAlpha = 1; }
    sites.forEach(S => {
      const px = [S.cx - S.sw * 0.44, S.cx - S.sw * 0.34, S.cx, S.cx + S.sw * 0.34, S.cx + S.sw * 0.44];
      px.forEach(x => U.box(c, 'cu', x - 3.5, base - ph, 7, ph, { stroke: false }));
      // 小矽橋：放在 HBM 和運算晶片交界的正下方
      [(S.hL[1] + S.gpu[0]) / 2, (S.gpu[1] + S.hR[0]) / 2].forEach(jx => {
        const lw = S.sw * 0.17, lh = pillarH * 0.55, ly = base - lh - lsiDrop;
        if (i === 1 && e < 0.35) return;
        U.box(c, K.lsi, jx - lw / 2, ly, lw, lh); c.fillStyle = K.cu; c.fillRect(jx - lw / 2 + 3, ly + 3, lw - 6, 2); c.fillRect(jx - lw / 2 + 3, ly + 7, lw - 6, 2);
      });
    });
    if (i === 1 && e > 0.7) { U.tag(c, '銅柱：上下通電', S1.cx - S1.sw * 0.39, base - pillarH - 14, { align: 'center', size: 13.5 }); U.tag(c, '小矽橋：最細的線在這裡', (S1.gpu[1] + S1.hR[0]) / 2, base - pillarH - 40, { align: 'center', size: 13.5, color: '#1f4fb5' }); }
    if (i === 2) { U.tag(c, '模封樹脂包住、磨平 → 這就是新的中介層本體', L + W / 2, base - pillarH - 24, { align: 'center', size: 15, color: '#3e4b5b' }); if (glass && e > 0.5) U.tag(c, '小心：灌樹脂時小矽橋會微微跑位', L + W / 2, base - pillarH - 52, { align: 'center', size: 14, color: '#b3261e' }); }
    if (i < 3) return;
    // 銅線層
    const rdlTop = base - pillarH - rdlH, rdlA = i === 3 ? e : 1;
    for (let k = 0; k < 3; k++) {
      const f = U.clamp(rdlA * 3 - k, 0, 1); if (f <= 0) break;
      const y = base - pillarH - (k + 1) * rdlH / 3;
      c.globalAlpha = f; c.fillStyle = K.resin; c.fillRect(L, y, W, rdlH / 3); c.fillStyle = K.cu;
      sites.forEach(S => { c.fillRect(S.hL[0] + 4, y + 2, S.sw * 0.38, 2); c.fillRect(S.gpu[1] - S.gw * 0.4, y + 3, S.sw * 0.36, 2); });
      c.globalAlpha = 1;
    }
    if (i === 3) { U.tag(c, '交替塗感光樹脂、曝光、鍍銅：線寬幾微米', L + W / 2, rdlTop - 20, { align: 'center', size: 15, color: '#8a6a2e' }); if (glass && e > 0.5) U.tag(c, '面板這麼大：塗佈、曝光、電鍍設備都要重做', L + W / 2, rdlTop - 48, { align: 'center', size: 14, color: '#b3261e' }); return; }
    // 晶片、HBM
    const drop = i === 4 ? (1 - U.clamp(e * 1.5, 0, 1)) * 50 : 0;
    sites.forEach(S => chipLayer(c, S, rdlTop, ch, { dy: drop, uf: i === 4 ? U.clamp(e * 2 - 0.8, 0, 1) : 1, mold: i === 4 ? U.clamp(e * 2 - 1, 0, 1) : 1 }));
    if (i === 4) U.tag(c, glass ? 'Chip on Panel：放上晶片和 HBM、填膠、灌模' : '放上晶片和 HBM、填膠、灌模（和 CoWoS-S 一樣）', L + W / 2, rdlTop - ch - 30, { align: 'center', size: 15, color: '#1f4fb5' });
    if (i === 5) {
      if (remove > 0.6) { c.globalAlpha = (remove - 0.6) / 0.4; sites.forEach(S => bumps(c, S.cx - S.sw * 0.44, S.cx + S.sw * 0.44, base + 5, 9, 4.5)); c.globalAlpha = 1; }
      if (e > 0.8) { c.strokeStyle = '#b3261e'; c.setLineDash([6, 5]); c.lineWidth = 2; c.beginPath(); c.moveTo(L + W / 2, rdlTop - ch - 20); c.lineTo(L + W / 2, base + 16); c.stroke(); c.setLineDash([]); }
      U.tag(c, glass ? (e < 0.5 ? '雷射從玻璃背面照，薄膠失去黏性' : '玻璃托盤剝掉：成品裡沒有這片玻璃') : '托盤拿掉：成品裡沒有那片圓形晶圓', L + W / 2, rdlTop - ch - 30, { align: 'center', size: 15, color: '#b3541e' });
      if (e > 0.85) U.tag(c, '長凸塊、切開 → 接到封裝基板（oS）', L + W / 2, h - 18, { align: 'center', size: 14, color: '#1f7a4d' });
    }
  }
  const INTP_SIDE = [
    { h: 'CoWoS-S：中介層就是一片矽', p: '線最細、技術最成熟。但曝光機一次只印一格，要更大就得拼接；大片矽又貴、容易被缺陷打中、加熱會翹，上限約 3.3 倍光罩。' },
    { h: '為什麼要用晶圓廠的曝光機？', p: '運算晶片和 HBM 之間要接上萬條線，全擠在晶片邊緣幾毫米內，線寬只有約 0.5–1 µm，電路板的做法做不出來，只能在平整的矽上用晶圓廠的方法做。' },
    { h: 'CoWoS-L：中介層是「拼」出來的', p: '只在晶片交界埋小矽橋走最密的線，其他地方用樹脂和銅線。圓形的那片晶圓只是托盤，做完就拿掉。已量產約 5.5 倍光罩，2028 年目標 14 倍；NVIDIA Blackwell 用這種。' },
    { h: '關鍵差別：圓形的那片是什麼？', p: 'CoWoS-S 的圓形晶圓就是中介層本身；CoWoS-L 的只是托盤。既然只是托盤，換成方的也可以 → 下一頁 CoPoS。' }
  ];
  A({
    id: 'intp', part: 3, minutes: 4.5, short: '中介層怎麼變大：CoWoS-S → CoWoS-L', eyebrow: EP,
    title: '中介層怎麼做得更大？從一整片矽，到「拼」出來的中介層', en: 'CoWoS-S → CoWoS-L',
    thesis: 'CoWoS-S 的中介層就是<b>一整片矽</b>，做不大。CoWoS-L 改成在一片<b>暫時的托盤</b>上，用<b>小矽橋＋樹脂＋銅線</b>拼出中介層，托盤最後拿掉。想通這一步，下一頁的方形面板就接得上。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('ip-m', ['① CoWoS-S：一整片矽', '② 為何用曝光機', '③ CoWoS-L：拼出來的', '④ 比一比'], 0)}</div>
        ${U.figHTML('ip-cv', '', '')}
        <div class="fig grow" id="ip-tb" hidden><table class="t" style="font-size:17px"><thead><tr><th></th><th>CoWoS-S</th><th>CoWoS-L</th></tr></thead><tbody>
          <tr><td><b>中介層是什麼</b></td><td>一整片矽</td><td>樹脂＋銅線，交界埋小矽橋，用銅柱上下通電</td></tr>
          <tr><td><b>最細的線在哪</b></td><td>整片都是（約 0.5–1 µm）</td><td>只有小矽橋上；其他地方幾微米</td></tr>
          <tr><td><b>能做多大</b></td><td>約 3.3 倍光罩</td><td>已量產約 5.5 倍，2028 年目標 14 倍</td></tr>
          <tr><td><b>例子</b></td><td>NVIDIA H100 等前幾代</td><td>NVIDIA Blackwell</td></tr>
          <tr class="hl"><td><b>圓形的那片是什麼</b></td><td>就是中介層本身</td><td><b>只是托盤，做完拿掉</b> → 可以換成方的</td></tr>
        </tbody></table><p style="font-size:15px;color:var(--ink-3);margin:6px 0 0">另有 CoWoS-R：只有樹脂和銅線、沒有小矽橋，線較粗、較便宜。</p></div>
        <div id="ip-stw" hidden>${U.stepperHTML('ip-st')}</div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="ip-h"></h4><p id="ip-p" style="font-size:16.5px;margin:4px 0 0"></p></div>`,
        points: ['S：一整片矽，線最細但做不大', 'L：小矽橋＋樹脂＋銅線，拼在托盤上', '托盤最後拿掉 → 可以換成方的'],
        analogy: { icon: 'tile', t: '比喻', p: '一整塊大理石檯面又貴又做不大；改在模具裡灌水泥檯面，只在需要的地方嵌幾塊大理石。模具最後拆掉，所以是圓是方都可以。' }
      })}</div>`,
    init(el, ctx) {
      const cv = U.$(el, '#ip-cv'), fig = cv.closest('.fig'), ft = fig.querySelector('.fig-title span');
      let G = fitCanvas(cv), m = 0, st = 0, sp = 1, tp = 0;
      U.stepper(el, 'ip-st', LSTEPS, i => { st = i; sp = U.reduced() ? 1 : 0; }, ctx, { interval: 3400 });
      U.onSeg(el, 'ip-m', i => {
        m = i; tp = U.reduced() ? 1 : 0;
        U.$(el, '#ip-stw').hidden = i !== 2; fig.hidden = i === 3; U.$(el, '#ip-tb').hidden = i !== 3;
        if (i !== 3) G = fitCanvas(cv);
        U.$(el, '#ip-h').textContent = INTP_SIDE[i].h; U.$(el, '#ip-p').textContent = INTP_SIDE[i].p;
        if (ft) ft.textContent = ['CoWoS-S：左 剖面　右 上視（示意）', '各層的線有多細？為什麼中介層要用曝光機', 'CoWoS-L 的中介層怎麼做（剖面示意，只畫兩組的寬度）', ''][i];
      });
      ctx.raf((dt, t) => {
        sp = Math.min(1, sp + dt / 1.5); tp = Math.min(1, tp + dt / 1.6);
        if (m === 3) return;
        const { c, w, h } = G; c.clearRect(0, 0, w, h);
        if (m === 0) sDraw(c, w, h, t, tp);
        else if (m === 1) whyLitho(c, w, h, U.ease(tp));
        else lDraw(c, w, h, st, sp, t, false);
      });
    },
    notes: `上一頁的組裝流程，中介層是一整片矽，這叫 CoWoS-S。這一頁看：AI 晶片越做越大，中介層要怎麼跟著變大。四個分頁。

第一個分頁，CoWoS-S。左邊是剖面：中介層就是一整片矽，也就是那片晶圓本身；上面一層細線路，線只有 0.5 到 1 微米；矽穿孔把上下接通。右邊是從上面看：曝光機一次只能印一格，大約 26 乘 33 毫米，就是這一章第一頁第二個理由講的上限。中介層要比一格大，就得一格一格拼接，紅線就是接縫。實際上限大約 3.3 格；而且一大片矽很貴、越大越容易被缺陷打中、加熱時還會翹。AI 晶片快裝不下了。

第二個分頁，為什麼一定要用晶圓廠的曝光機？想看細節可以切這裡：主機板和封裝基板也用曝光，但只做得到十幾、幾十微米；中介層要 1 微米以下，只能在平整的矽上、用晶圓廠的方法做。好消息是不用 EUV，較舊的曝光機就夠；壞消息就是一次只照一格。

第三個分頁，CoWoS-L，按下一步。既然一整片矽做不大，就不要整片都用矽，改用「拼」的。
第一步，準備一片圓形的承載晶圓，它只是暫時的托盤，最後會拿掉。
第二步，在托盤上電鍍一根根銅柱，負責上下通電；再把事先做好、測過的小矽橋，放在運算晶片和 HBM 交界的位置。小矽橋是一小塊矽，上面有超細的線路，CoWoS-L 的 L 就是 Local，局部的意思：只在需要超密線路的地方放矽。
第三步，用模封樹脂把銅柱和小矽橋包起來、磨平。樹脂裡埋著銅柱和小矽橋，這就是新的中介層本體。
第四步，上面交替塗感光樹脂、曝光、鍍銅，做出幾層銅線。線寬幾微米，比矽中介層粗，但不受一格光罩的限制。
第五步，接著和上一頁一樣：放上運算晶片和 HBM、填膠、灌模。
第六步，托盤拿掉，底下長凸塊、切開，再接到封裝基板。成品裡沒有那片圓形晶圓。
這樣就能做得很大：目前量產大約 5.5 倍光罩，2028 年目標 14 倍。NVIDIA 的 Blackwell 就是用這種。另外還有 CoWoS-R，只有樹脂和銅線、沒有小矽橋，比較便宜。

第四個分頁，比一比。最重要的是最後一列：圓形的那片是什麼？CoWoS-S 的圓形晶圓就是中介層本身，所以中介層一定是從圓的上面切下來；CoWoS-L 的圓形晶圓只是托盤。既然只是托盤，換成方的也可以。這就是下一頁的 CoPoS。

就像檯面：一整塊大理石又貴又做不大；改在模具裡灌水泥檯面，只在需要的地方嵌幾塊大理石。模具最後拆掉，所以模具是圓的還是方的都可以。`
  });

  /* =========================================================
     copos：CoPoS，把中介層搬到方形面板上做（含翹曲、玻璃是托盤還是基板）
     ========================================================= */
  const countCircle = s => { let best = []; for (const ox of [0, 0.5]) for (const oy of [0, 0.5]) { const list = []; for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) { const x0 = (i + ox) * s - s / 2, y0 = (j + oy) * s - s / 2; if ([[x0, y0], [x0 + s, y0], [x0, y0 + s], [x0 + s, y0 + s]].every(([x, y]) => x * x + y * y <= 147 * 147)) list.push([x0, y0]); } if (list.length > best.length) best = list; } return best; };
  function panelDraw(c, w, h, S) {
    const R = Math.min(w / 4 - 20, (h - 130) / 2), k = R / 150, cy = 40 + R;
    const cx1 = w / 4; c.fillStyle = '#e8edf3'; c.beginPath(); c.arc(cx1, cy, R, 0, 7); c.fill(); c.strokeStyle = '#9aa8b8'; c.lineWidth = 1; c.stroke();
    const best = countCircle(S), n1 = best.length;
    best.forEach(([x0, y0]) => { c.fillStyle = '#d9c7a0'; c.fillRect(cx1 + x0 * k + 1, cy + y0 * k + 1, S * k - 2, S * k - 2); });
    const cx2 = w * 3 / 4, half = 155 * k;
    c.fillStyle = K.glass; c.fillRect(cx2 - half, cy - half, half * 2, half * 2); c.strokeStyle = '#5aa5b8'; c.strokeRect(cx2 - half, cy - half, half * 2, half * 2);
    const per = Math.floor(310 / S), n2 = per * per, off = (310 - per * S) / 2;
    for (let i = 0; i < per; i++) for (let j = 0; j < per; j++) { c.fillStyle = '#d9c7a0'; c.fillRect(cx2 - half + (off + i * S) * k + 1, cy - half + (off + j * S) * k + 1, S * k - 2, S * k - 2); }
    const u1 = n1 * S * S / (Math.PI * 150 * 150), u2 = n2 * S * S / (310 * 310);
    U.txt(c, `排得下 ${n1} 塊，用掉 ${Math.round(u1 * 100)}% 面積`, cx1, cy + R + 30, { align: 'center', size: 17, w: 700, color: u1 < 0.6 ? '#b3261e' : '#1f7a4d' });
    U.txt(c, `排得下 ${n2} 塊，用掉 ${Math.round(u2 * 100)}% 面積`, cx2, cy + R + 30, { align: 'center', size: 17, w: 700, color: u2 < 0.6 ? '#b3261e' : '#1f7a4d' });
    U.txt(c, '圓形托盤（12 吋）', cx1, cy + R + 54, { align: 'center', size: 14, color: '#3e4b5b' });
    U.txt(c, '方形玻璃托盤（31 × 31 cm，第一代）', cx2, cy + R + 54, { align: 'center', size: 14, color: '#3e4b5b' });
  }
  // 翹曲：上層矽脹縮少、下層有機基板脹縮多。填膠約 170°C 固化時是平的；降回室溫基板縮得多 → 拱起來；回焊時超過固化溫度 → 反向
  function warpDraw(c, w, h, T) {
    const T0 = 170, bow = (T0 - T) / 145, L = 70, R = w - 220, top = h * 0.34;
    [[top, '#a9bcd0', '矽晶片（熱脹冷縮很少）', 34], [top + 40, '#d9a35b', '凸塊與底部填膠', 22], [top + 70, '#8fae7a', '封裝基板（樹脂，熱脹冷縮是矽的 5 倍）', 40]].forEach(([y, col, n, th]) => {
      c.fillStyle = col; c.beginPath(); for (let q = 0; q <= 40; q++) { const x = L + (R - L) * q / 40, u = q / 20 - 1; c.lineTo(x, y - bow * 60 * (1 - u * u)); } for (let q = 40; q >= 0; q--) { const x = L + (R - L) * q / 40, u = q / 20 - 1; c.lineTo(x, y + th - bow * 60 * (1 - u * u)); } c.closePath(); c.fill();
      U.tag(c, n, (L + R) / 2, y + th / 2 + 5 - bow * 60, { align: 'center', size: 13.5 });
    });
    const st = Math.abs(bow);
    [L + 18, R - 18].forEach(x => { c.strokeStyle = st > 0.6 ? '#e03131' : st > 0.3 ? '#e8590c' : '#1f7a4d'; c.lineWidth = 3; c.beginPath(); c.arc(x, top + 52, 14 + st * 8, 0, 7); c.stroke(); });
    U.tag(c, '角落的接點受力最大', L + 18, top + 140, { size: 13.5, color: '#b3261e' });
    const rx = R + 24, warp = Math.round(Math.abs(T0 - T) * 0.6);
    U.txt(c, '整疊翹起來', rx, top - 30, { size: 15, w: 700, color: '#17202b' });
    U.txt(c, `約 ${warp} µm`, rx, top, { size: 26, w: 700, color: warp > 80 ? '#b3261e' : warp > 40 ? '#e8590c' : '#1f7a4d' });
    ['翹太多：', '・角落接點裂開', '・填膠、接合面剝離', '・焊到主機板焊不平', '・開關機反覆冷熱，', '  接點慢慢疲勞'].forEach((s, k) => U.txt(c, s, rx, top + 34 + k * 24, { size: 14, w: k ? 500 : 700, color: '#3e4b5b' }));
    U.txt(c, T > 200 ? '回焊（焊錫熔化）約 250°C：超過固化溫度，反向翹' : Math.abs(T - T0) < 25 ? '填膠約 170°C 固化：這時候是平的' : T > 90 ? '晶片運作時可到 100°C 上下' : '室溫：基板縮得比矽多，翹得最多', (L + R) / 2, h - 44, { align: 'center', size: 15, color: '#b3541e' });
    U.txt(c, '量測也要盯：封裝後量翹曲、量所有接點是否在同一平面（共平面度）。數字為示意', (L + R) / 2, h - 16, { align: 'center', size: 14, color: '#3e4b5b' });
  }
  // 玻璃的兩種身分：CoPoS 的暫時托盤 vs 玻璃基板（封裝基板的核心）。玻璃中介層還在研發，不放進來，免得和玻璃基板混在一起
  const GROLE = [
    { n: '暫時托盤', where: '製程中墊在中介層底下。中介層本身是樹脂＋銅線＋小矽橋，不是玻璃', stay: '不留：做完用雷射剝掉', why: '很平、很硬、透光（雷射照得進去）', who: '據報導，台積電 CoPoS 用這種', col: '#1f7a4d' },
    { n: '封裝基板的核心', where: '封裝基板中間那塊硬板（原本是玻璃纖維布＋樹脂）。新聞說的「玻璃基板」就是這個', stay: '留在成品裡', why: '熱脹冷縮接近矽、很平，大片也不易翹；可以打很密的小孔', who: 'Intel、SKC 等研發，約 2030 年前後導入，時程一再延後；台積電也在評估', col: '#b3541e' }
  ];
  function glassDraw(c, w, h, g, t) {
    const pulse = 0.55 + 0.45 * Math.sin(t * 4), x0 = 30, sw = w * 0.42, cx = x0 + sw / 2;
    U.txt(c, '成品（剖面）', x0, 26, { size: 15, w: 700, color: '#6a7888' });
    const S = site(cx, sw * 0.8), iy = h * 0.34, ih = 26, sy = iy + ih + 14, sh = 54, py = sy + sh + 16;
    chipLayer(c, S, iy, h * 0.12, { uf: 1, mold: 1 });
    U.box(c, K.resin, cx - sw * 0.42, iy, sw * 0.84, ih);
    [(S.hL[1] + S.gpu[0]) / 2, (S.gpu[1] + S.hR[0]) / 2].forEach(jx => U.box(c, K.lsi, jx - 16, iy + 8, 32, 12));
    U.box(c, K.sub, x0 + 4, sy, sw - 8, sh * 0.28); U.box(c, g === 1 ? K.glass : K.core, x0 + 4, sy + sh * 0.28, sw - 8, sh * 0.44); U.box(c, K.sub, x0 + 4, sy + sh * 0.72, sw - 8, sh * 0.28);
    if (g === 1) for (let k = 0; k < 12; k++) { const x = x0 + 24 + k * (sw - 48) / 11; U.box(c, 'cu', x - 2, sy + sh * 0.28, 4, sh * 0.44, { stroke: false }); }
    bumps(c, x0 + 20, x0 + sw - 20, sy + sh + 7, 14, 5.5);
    U.box(c, K.pcb, x0 - 6, py, sw + 12, 18);
    U.txt(c, '中介層', x0 + sw + 8, iy + 18, { size: 13, color: '#3e4b5b' }); U.txt(c, '封裝基板', x0 + sw + 8, sy + sh / 2 + 5, { size: 13, color: '#3e4b5b' });
    // 製程中：中介層墊在玻璃托盤上
    const my = py + 50;
    U.txt(c, '製程中（還沒拿掉托盤）', x0, my, { size: 15, w: 700, color: '#6a7888' });
    U.box(c, K.resin, cx - sw * 0.42, my + 12, sw * 0.84, 20); U.box(c, K.glass, cx - sw * 0.46, my + 34, sw * 0.92, 18);
    U.txt(c, '玻璃托盤', cx + sw * 0.46 + 8, my + 48, { size: 13, color: '#3e4b5b' });
    const hl = g === 0 ? [cx - sw * 0.46, my + 34, sw * 0.92, 18] : [x0 + 4, sy + sh * 0.28, sw - 8, sh * 0.44];
    c.strokeStyle = `rgba(214,120,20,${pulse})`; c.lineWidth = 4; c.setLineDash([8, 5]); c.strokeRect(hl[0] - 5, hl[1] - 5, hl[2] + 10, hl[3] + 10); c.setLineDash([]);
    if (g === 0) U.tag(c, '成品裡沒有這片', cx, my + 76, { align: 'center', size: 13.5, color: '#1f7a4d' });
    // 右：說明
    const G0 = GROLE[g], rx = x0 + sw + 90, rw = w - rx - 16;
    U.txt(c, '玻璃當「' + G0.n + '」', rx, 60, { size: 24, w: 700, color: G0.col });
    let y = 104;
    [['在哪裡', G0.where], ['留不留在成品', G0.stay], ['為什麼用玻璃', G0.why], ['誰在做', G0.who]].forEach(([a, b]) => {
      U.txt(c, a, rx, y, { size: 14, w: 700, color: '#6a7888' });
      // 長句換行，下一項接在後面
      c.save(); c.font = '500 16.5px "PingFang TC","Noto Sans TC",sans-serif'; let line = '', yy = y + 24; for (const ch of b) { if (c.measureText(line + ch).width > rw) { U.txt(c, line, rx, yy, { size: 16.5, color: '#17202b' }); line = ch; yy += 22; } else line += ch; } U.txt(c, line, rx, yy, { size: 16.5, color: '#17202b' }); c.restore();
      y = yy + 36;
    });
    U.tag(c, '聽到「玻璃」先問：它是托盤（做完拿掉），還是留在成品裡的基板？', w / 2, h - 16, { align: 'center', size: 15.5, color: '#b3541e' });
  }
  const COPOS_SIDE = [
    { h: '新技術：解決什麼問題？', p: '中介層越做越大，圓形晶圓邊緣切不出完整的方塊，浪費很多。CoWoS-L 的圓形晶圓只是托盤，換成方形面板就能排滿。<br><b>誰在做</b>：台積電 CoPoS 據報導 2026 年試產線啟動、約 2028–2029 年量產；第一代面板 31 × 31 公分。' },
    { h: '材料（白話）', p: '托盤：玻璃（做完拿掉）<br>上下通電：銅柱<br>包住、絕緣：樹脂<br>最細的線：小矽橋<br>其他的線：銅' },
    { h: '面板的三個難題', p: '① 越大越翹：材料熱脹冷縮不一樣<br>② 灌樹脂時小矽橋和晶片會跑位，曝光要跟著修正<br>③ 塗佈、曝光、電鍍、搬運設備都要為方形大片重做' },
    { h: '一句話', p: '聽到「玻璃」，先問它是<b>托盤</b>（做完拿掉，CoPoS），還是<b>留在成品裡的基板核心</b>（玻璃基板）。CoPoS 不等於玻璃基板。' }
  ];
  A({
    id: 'copos', part: 3, minutes: 5, short: 'CoPoS：方形面板（含翹曲、玻璃）', eyebrow: EP, badge: '新技術',
    title: 'CoPoS：把中介層搬到方形面板上做', en: 'Chip on Panel on Substrate',
    thesis: '上一頁的 CoWoS-L，圓形晶圓只是托盤。既然只是托盤，就換成<b>方形的大面板</b>：一次做更多、更大的中介層。名字裡的 <b>P＝Panel（面板）</b>。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('cp-m', ['① 為什麼要方形', '② 在面板上怎麼做', '③ 難題：越大越翹', '④ 玻璃：托盤還是基板'], 0)}</div>
        ${U.figHTML('cp-cv', '', '')}
        <div class="controls" id="cp-c1">${U.range('cp-s', '中介層大小（邊長）', 40, 110, 5, 40, ' mm')}</div>
        <div class="controls" id="cp-c2" hidden>${U.range('cp-t', '溫度', 25, 260, 5, 25, '°C')}</div>
        <div class="controls" id="cp-c3" hidden>${U.seg('cp-g', ['a 暫時托盤（CoPoS）', 'b 封裝基板的核心（玻璃基板）'], 0)}</div>
        <div id="cp-stw" hidden>${U.stepperHTML('cp-st')}</div></div>
      ${U.side({
        top: `<div class="card newcard"><h4 id="cp-h"></h4><p id="cp-p"></p></div>`,
        points: ['P＝Panel：中介層改在方形面板上做', '面板是暫時的托盤，做完就拿掉', '難題：越大越翹、會跑位、設備要重做'],
        analogy: { icon: 'tile', t: '比喻', p: '用圓形的披薩皮切方形餅乾，邊邊都浪費；改用方形的麵皮，幾乎整張都用得到。' }
      })}</div>`,
    init(el, ctx) {
      const cv = U.$(el, '#cp-cv'), ft = cv.closest('.fig').querySelector('.fig-title span');
      let G = fitCanvas(cv), m = 0, S = 40, T = 25, g = 0, st = 0, sp = 1;
      U.bind(el, 'cp-s', v => S = v, v => v + ' mm');
      U.bind(el, 'cp-t', v => T = v, v => v + '°C');
      U.onSeg(el, 'cp-g', i => g = i);
      U.stepper(el, 'cp-st', LSTEPS.map(x => ({ t: x.t, d: x.dg })), i => { st = i; sp = U.reduced() ? 1 : 0; }, ctx, { interval: 3400 });
      U.onSeg(el, 'cp-m', i => {
        m = i;
        ['#cp-c1', '#cp-stw', '#cp-c2', '#cp-c3'].forEach((id, k) => U.$(el, id).hidden = k !== i);
        G = fitCanvas(cv);
        U.$(el, '#cp-h').textContent = COPOS_SIDE[i].h; U.$(el, '#cp-p').innerHTML = COPOS_SIDE[i].p;
        if (ft) ft.textContent = ['中介層：左 圓形托盤　右 方形面板（上視）', 'CoPoS 的中介層怎麼做（剖面示意，只畫兩組的寬度）', '一整疊材料加熱時（剖面，翹曲放大很多倍畫）', '玻璃在哪裡：托盤（做完拿掉）還是基板（留在成品裡）'][i];
      });
      ctx.raf((dt, t) => {
        sp = Math.min(1, sp + dt / 1.5);
        const { c, w, h } = G; c.clearRect(0, 0, w, h);
        if (m === 0) panelDraw(c, w, h, S);
        else if (m === 1) lDraw(c, w, h, st, sp, t, true);
        else if (m === 2) warpDraw(c, w, h, T);
        else glassDraw(c, w, h, g, t);
      });
    },
    notes: `【可略】時間緊時只講第一、第四個分頁：為什麼要方形，以及 CoPoS 不等於玻璃基板。

上一頁的結論：CoWoS-L 的圓形晶圓只是托盤。這一頁就把托盤換成方的。名字照上上頁的念法：Chip on Panel on Substrate，P 就是 Panel，方形面板。四個分頁。

第一個分頁，為什麼要方形。左邊是 12 吋圓形托盤，右邊是 31 乘 31 公分的方形面板，據報導是台積電第一代的尺寸。拖動滑桿把中介層變大：方塊越大，圓形邊緣切不出完整的方塊，浪費越多；方形面板可以整齊排滿，用到的面積比例高很多。據報導台積電 2026 年試產線啟動，大約 2028 到 2029 年量產。

第二個分頁，在面板上怎麼做，按下一步。步驟和上一頁的 CoWoS-L 幾乎一樣，只是托盤換成方形玻璃。
第一步，方形玻璃托盤，表面塗一層之後可以用雷射剝開的薄膠。據報導用玻璃，因為玻璃很平、很硬，而且透光，雷射照得進去。
第二步，長銅柱、放小矽橋，方形面板一次可以排很多組。
第三步，灌模封樹脂、磨平。這裡有個難題：灌樹脂時，小矽橋會被擠得微微跑位，下一步曝光要先量出來、跟著修正。
第四步，鍍銅線層。面板這麼大，塗佈、曝光、電鍍都要用新設備，還要做到接近晶圓廠的精細，這是最大的挑戰之一。
第五步，放上晶片和 HBM、灌模，這就是名字裡的 Chip on Panel。
第六步，雷射從玻璃背面照進去，薄膠失去黏性，玻璃托盤就剝下來；接著長凸塊、切開，接到封裝基板，也就是 on Substrate。注意：成品裡沒有這片玻璃。
材料整理在右邊，用白話講：托盤是玻璃，上下通電靠銅柱，包住和絕緣靠樹脂，最細的線在小矽橋上，其他的線是銅。

第三個分頁，難題：越大越翹。整個封裝是好幾種材料疊在一起：上面的矽受熱幾乎不脹，下面的樹脂基板脹得是矽的五倍左右。整疊在填膠大約一百七十度固化時是平的。拖溫度滑桿：降回室溫，下面的基板縮得比上面的矽多，整疊就像雙金屬片一樣拱起來，室溫反而翹得最多；回焊大約兩百五十度，超過固化溫度，就往反方向翹。翹太多，角落的接點會裂開、填膠會剝離、焊到主機板時焊不平；每天開關機反覆冷熱，接點還會慢慢疲勞。所以封裝後要量翹曲、量所有接點是不是在同一平面，叫共平面度，這也是量測的工作。封裝越大，這個問題越嚴重；後面 3D 疊起來的晶片也一樣，熱最後都會變成這裡的應力。

第四個分頁，玻璃：托盤還是基板。很多人聽到 CoPoS，就以為是玻璃基板，其實玻璃在這兩件事裡的位置完全不一樣，切 a、b 看。
a，暫時托盤：就是剛剛第二個分頁那片，製程中墊在中介層底下，做完用雷射剝掉，成品裡沒有。據報導，台積電 CoPoS 用的是這種。注意 CoPoS 的中介層本身是樹脂、銅線加小矽橋，不是玻璃。
b，封裝基板的核心，也就是新聞說的「玻璃基板」：封裝基板中間那塊硬板，原本是玻璃纖維布加樹脂，換成一整片玻璃，上面用雷射打很密的小孔再填銅。玻璃的熱脹冷縮可以調到接近矽，大片也很平、不容易翹。這片會留在成品裡。Intel、SKC 等公司在研發，大約 2030 年前後導入，時程一再延後；台積電也在評估。
所以聽到「玻璃」，先問一句：它是托盤，做完就拿掉，還是留在成品裡的基板？CoPoS 不等於玻璃基板。
（若被問到「玻璃中介層」：把中介層本身換成玻璃，還在研發、還沒量產，今天不展開。）

就像用圓形的披薩皮切方形餅乾，邊邊都浪費；改用方形的麵皮，幾乎整張都用得到。下一頁把各家的方案放在一起比。`
  });
})();
