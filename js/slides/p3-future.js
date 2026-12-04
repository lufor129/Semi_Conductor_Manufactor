/* 第三部分：未來突破摩爾定律的關鍵：系統性解決 */
(function () {
  const A = Deck.add.bind(Deck);

  A({
    id: 'p3', part: 3, raw: true, cls: 'divider-slide', minutes: 1, short: '第三部分',
    title: '未來突破摩爾定律的關鍵：系統性解決',
    render: () => `<div class="divider-grid"><div class="divider-num"><div class="l">Part</div><div class="n">03</div></div>
      <div class="divider-body"><div class="s-eyebrow">PART 3 · 約 125 分鐘</div><h2>未來突破摩爾定律的關鍵<br><span style="color:var(--accent-2)">系統性解決</span></h2>
      <p class="q">電晶體還在縮，但光靠縮已經不夠。接下來的進步不只靠單一顆電晶體，而是<b style="color:var(--accent-2)">從整個系統下手：把晶片組起來、換個地方送電</b>。</p>
      <div class="cards c2" style="max-width:800px">
        <button type="button" class="card go-card" data-go="pkg0"><h4>① 先進封裝 →</h4><p>把小晶片像積木一樣組起來</p></button>
        <button type="button" class="card go-card" data-go="bsx"><h4>② 背面供電 →</h4><p>把電線搬到晶片背面</p></button>
      </div><p class="gloss">加碼：上下疊的電晶體 CFET、總路線圖</p></div></div>`,
    init(el) { U.$$(el, '[data-go]').forEach(c => c.onclick = () => Deck.goId(c.dataset.go)); },
    notes: `上一頁留的問題：AI 晶片大八倍，良率怎麼辦？答案是：不要硬做一整顆，拆成幾顆小的，再用封裝把它們組回來。晶圓做完，WAT 放行、CP 把每一顆晶片的好壞標出來，切割後只封裝好的晶片，這就是第十章那張旅程圖的第七站。以前封裝只是幫晶片穿衣服、接上腳；今天 AI 晶片的封裝本身就是另一套晶圓廠製程，台積電自己做。

第三部分大約一百二十五分鐘，其中 HBM 專題約半小時；HBM 的 DRAM 原理頁、3DIC 的散熱、設計與測試兩頁和光通訊的「銅與光」「光學引擎」兩頁可以略過。3DIC 指的是把晶片上下疊起來、直接接通的 3D 積體電路。這一部分的標題是「系統性解決」：電晶體還在縮，但光靠縮已經不夠，接下來的進步不只靠單一顆電晶體，而是從整個系統下手。兩個方向：第一，把好幾顆晶片像積木一樣組起來的先進封裝，這一章會花比較多時間；第二，換個地方送電，也就是背面供電。最後加碼看上下疊的電晶體 CFET，以及總路線圖。`
  });

  /* ===== ① 先進封裝 ===== */
  const EP = '第三部分 · ① 先進封裝';

  /* 封裝 0：為什麼需要先進封裝 */
  const WHY = [
    { t: '縮小變慢又變貴', h: '理由 1', d: '每一代電晶體縮小的幅度越來越小，成本卻越來越高。光靠縮小，已經不划算。' },
    { t: '一顆晶片有尺寸上限', h: '理由 2', d: '曝光機一次最多只能印約 26 × 33 mm。AI 晶片需要的電晶體更多，一顆已經做不下。' },
    { t: '大晶片良率低', h: '理由 3', d: '第十章的公式：良率 ≈ e^(−面積 × D0)，晶片越大掉得越快。同一片晶圓、同一批缺陷，做成一整顆和拆成四顆比一比。' },
    { t: '資料搬不夠快', h: '理由 4', d: '運算晶片算得很快，記憶體卻離得遠、線又少，資料送不過來。要把它們貼得更近。' }
  ];
  A({
    id: 'pkg0', part: 3, minutes: 3.7, short: '為什麼需要先進封裝（含良率模擬）', eyebrow: EP,
    title: '為什麼需要先進封裝？只靠把電晶體縮小，已經不夠了', en: 'Why Advanced Packaging',
    thesis: '過去進步靠「把電晶體縮小、塞進同一顆晶片」。現在遇到四個瓶頸，所以改成<b>做好幾顆晶片，再緊緊組成一個系統</b>。切換四個理由看看。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('p0-m', WHY.map((x, i) => (i + 1) + '. ' + x.t), 0)}</div>${U.figHTML('p0-cv', '四個瓶頸（示意）', '')}</div>
      ${U.side({
        top: `<div class="card key"><h4 id="p0-h"></h4><div class="bigword" id="p0-t" style="font-size:26px"></div><p id="p0-d" style="font-size:19px;margin:0"></p></div>`,
        extra: `<div class="card" id="p0-y" hidden><h4>良率模擬（單位同第十章）</h4><div class="controls" style="flex-direction:column;align-items:stretch;gap:6px">${U.range('p1-a', '晶片面積', 100, 800, 10, 200, ' mm²')}${U.range('p1-d', '缺陷密度 D0', 0.05, 1, 0.05, 0.3, '')}<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="p1-r" type="button">⟳ 換一片晶圓</button><button class="btn" type="button" data-go="yield">← 回顧：良率公式</button></div></div></div>`,
        points: ['先進封裝：把好幾顆晶片緊緊組成一個系統', '晶片之間的連線要又短又密，像同一顆晶片', '接下來：AI 晶片拆解 → 2D／2.5D／3D → 2.5D：怎麼組、中介層變大、方形面板、各家方案 → 3D：HBM 專題（產業、拆開看、矽穿孔、量測、HBM4）→ 3DIC：為什麼往上疊、混合鍵合、SoIC、散熱、設計與測試 → 光通訊：幾顆 GPU、NVLink、CPO'],
        analogy: { icon: 'lego', t: '比喻', p: '一個人搬不動大冰箱，就找幾個人一起抬；關鍵是大家要貼得夠近、配合得好。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#p0-cv'));
      let m = 0, p = 0;
      // 理由 3 的良率模擬：和第十章 yield 同一套單位（晶圓座標單位 mm；D0＝每平方公分幾個致命缺陷）
      let A0 = 200, defects = [], D0 = 0.3;
      const reroll = () => { defects = []; const n = Math.round(Math.PI * 148 * 148 / 100 * D0); while (defects.length < n) { const x = U.rand(-150, 150), y = U.rand(-150, 150); if (x * x + y * y < 148 * 148) defects.push([x, y]); } };
      reroll();
      U.$(el, '#p1-r').onclick = reroll;
      U.$$(el, '[data-go]').forEach(b => b.onclick = () => Deck.goId(b.dataset.go));
      U.bind(el, 'p1-a', v => A0 = v, v => `${v} mm²（${+(v / 100).toFixed(1)} cm²）`);
      U.bind(el, 'p1-d', v => { D0 = v; reroll(); }, v => `${v.toFixed(2)} 個／cm²（${v <= 0.1 ? '成熟量產' : v >= 0.8 ? '研發初期' : '良率爬坡中'}）`);
      const wafer = (cx, cy, R, side) => {
        const k = R / 150, n = Math.ceil(150 / side) + 1, hit = new Set();
        defects.forEach(([x, y]) => hit.add(Math.floor(x / side) + ',' + Math.floor(y / side)));
        let good = 0, tot = 0;
        c.fillStyle = '#e8edf3'; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill(); c.strokeStyle = '#9aa8b8'; c.lineWidth = 1.5; c.stroke();
        for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) {
          const x0 = i * side, y0 = j * side, x1 = x0 + side, y1 = y0 + side;
          if (![[x0, y0], [x1, y0], [x0, y1], [x1, y1]].every(([x, y]) => x * x + y * y < 147 * 147)) continue;
          tot++;
          const bad = hit.has(i + ',' + j);
          if (!bad) good++;
          c.fillStyle = bad ? '#f3c1bd' : '#bfe3cc'; c.fillRect(cx + x0 * k + 0.5, cy + y0 * k + 0.5, side * k - 1, side * k - 1);
        }
        defects.forEach(([x, y]) => U.dot(c, cx + x * k, cy + y * k, 2.6, '#b3261e'));
        return { good, tot };
      };
      U.onSeg(el, 'p0-m', i => { m = i; p = U.reduced() ? 1 : 0; U.$(el, '#p0-y').hidden = i !== 2; const x = WHY[i]; U.$(el, '#p0-h').textContent = x.h; U.$(el, '#p0-t').textContent = x.t; U.$(el, '#p0-d').textContent = x.d; });
      ctx.raf((dt, t) => {
        p = Math.min(1, p + dt / 1.6);
        const e = U.ease(p);
        c.clearRect(0, 0, w, h);
        if (m === 0) {
          // 每一代「同樣的錢能買到的電晶體」增加幅度：早期很多，後來幾乎持平（示意）
          const G = [['28nm', 1], ['16nm', 1.5], ['7nm', 2.2], ['5nm', 2.3], ['3nm', 2.34], ['2nm', 2.36]];
          const L = 70, R = w - 40, B = h - 60, T = 60, bw = (R - L) / G.length;
          c.strokeStyle = '#9aa8b8'; c.beginPath(); c.moveTo(L, T - 20); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
          U.txt(c, '同樣花一塊錢，買得到的電晶體（示意）', L, T - 30, { size: 14, color: '#6a7888' });
          G.forEach(([n, v], k) => {
            if (k / G.length > e) return;
            const x = L + k * bw + bw * 0.2, bh = (B - T) * v / 2.9;
            c.fillStyle = k < 3 ? '#8fa9de' : '#b3541e'; c.fillRect(x, B - bh, bw * 0.6, bh);
            U.txt(c, n, x + bw * 0.3, B + 22, { align: 'center', size: 15, w: 600 });
          });
          if (e > 0.9) { U.tag(c, '早期：每一代都便宜很多', L + bw * 1.5, T + 60, { align: 'center', size: 15, color: '#1f4fb5' }); U.tag(c, '現在：幾乎沒變便宜', L + bw * 4.5, T + 10, { align: 'center', size: 15, color: '#b3261e' }); }
        } else if (m === 1) {
          // 光罩上限：26 × 33 mm 的框，AI 晶片想要更大
          const rw = Math.min((w - 110) / 2.7, (h - 120) / 1.27), rh = rw * 1.27, x0 = 40, cy = h / 2 + 10;
          c.setLineDash([8, 6]); c.strokeStyle = '#b3541e'; c.lineWidth = 3; c.strokeRect(x0, cy - rh / 2, rw, rh); c.setLineDash([]);
          U.tag(c, '一次曝光的上限：約 26 × 33 mm', x0 + rw / 2, cy - rh / 2 - 12, { align: 'center', size: 15, color: '#b3541e' });
          const want = U.lerp(0.6, 1.6, e);
          c.fillStyle = want > 1 ? 'rgba(243,193,189,.85)' : 'rgba(159,181,227,.85)'; c.fillRect(x0 + 6, cy - rh / 2 + 6, rw * want - 12, rh - 12);
          U.txt(c, want > 1 ? '想做的晶片：超出框外 ✗' : '想做的晶片', x0 + rw * want / 2, cy + 6, { align: 'center', size: 16, w: 700, color: want > 1 ? '#b3261e' : '#17202b' });
          if (e > 0.95) {
            const sx = x0 + rw * 1.6 + 40;
            c.fillStyle = '#9fb5e3'; c.fillRect(sx, cy - rh / 2, rw * 0.47, rh); c.fillRect(sx + rw * 0.53, cy - rh / 2, rw * 0.47, rh);
            U.tag(c, '解法：拆成兩顆，再組起來 ✓', sx + rw / 2, cy + rh / 2 + 26, { align: 'center', size: 15, color: '#1f7a4d' });
          }
        } else if (m === 2) {
          // 良率模擬：同一片晶圓、同一批缺陷，做成一整顆大晶片 vs 拆成 4 顆小晶片
          const R = Math.min(w / 4 - 16, (h - 190) / 2), cy = 44 + R, ya = cy + R + 28;
          const big = wafer(w / 4, cy, R, Math.sqrt(A0)), sm = wafer(w * 3 / 4, cy, R, Math.sqrt(A0 / 4));
          const fb = big.tot ? big.good / big.tot : 0, fs = sm.tot ? sm.good / sm.tot : 0, cm = A0 / 100, f = v => +v.toFixed(2);
          U.txt(c, `一整顆 ${A0} mm²（${f(cm)} cm²）`, w / 4, 24, { align: 'center', size: 17, w: 700 });
          U.txt(c, `拆成 4 顆，每顆 ${Math.round(A0 / 4)} mm²（${f(cm / 4)} cm²）`, w * 3 / 4, 24, { align: 'center', size: 17, w: 700 });
          [[w / 4, big, fb, cm], [w * 3 / 4, sm, fs, cm / 4]].forEach(([x, r, fr, a]) => {
            U.txt(c, `模擬：能用 ${Math.round(fr * 100)}%（${r.good} / ${r.tot} 顆）`, x, ya, { align: 'center', size: 18, w: 700, color: fr < 0.5 ? '#b3261e' : '#1f7a4d' });
            U.txt(c, `公式：e^(−${f(a)} × ${f(D0)}) ≈ ${Math.round(Math.exp(-a * D0) * 100)}%`, x, ya + 26, { align: 'center', size: 15, color: '#3e4b5b' });
          });
          U.txt(c, `一顆就是一套：${big.good} 套完整產品`, w / 4, ya + 56, { align: 'center', size: 17, w: 700, color: '#17202b' });
          U.txt(c, `可湊成 ⌊${sm.good} ÷ 4⌋ ＝ ${Math.floor(sm.good / 4)} 套完整產品`, w * 3 / 4, ya + 56, { align: 'center', size: 17, w: 700, color: '#1f4fb5' });
          U.txt(c, '前提：每顆先經 CP 測過，只組好的（Known Good Die）', w * 3 / 4, ya + 80, { align: 'center', size: 15, color: '#1f4fb5' });
          U.txt(c, '綠：好晶片　紅：被缺陷打中', w / 4, ya + 80, { align: 'center', size: 15, color: '#6a7888' });
        } else {
          // 記憶體牆：遠而細 vs 近而寬
          const y1 = h * 0.3, y2 = h * 0.72;
          [[y1, 0, '傳統：記憶體放在電路板上，離得遠、線很少'], [y2, 1, '先進封裝：記憶體貼在旁邊，路短、線超多']].forEach(([y, near, lab]) => {
            const gx = w * 0.62, mx = near ? gx - 200 : w * 0.06;
            c.fillStyle = '#9fb5e3'; c.fillRect(gx, y - 40, 150, 80); U.txt(c, '運算晶片', gx + 75, y + 6, { align: 'center', size: 16, w: 700 });
            c.fillStyle = '#f2cf8f'; c.fillRect(mx, y - 30, 100, 60); U.txt(c, '記憶體', mx + 50, y + 6, { align: 'center', size: 15, w: 700 });
            const lanes = near ? 9 : 2;
            for (let k = 0; k < lanes; k++) { const yy = y - 20 + k * (40 / Math.max(1, lanes - 1)); c.strokeStyle = '#b3541e'; c.lineWidth = 2; c.beginPath(); c.moveTo(mx + 100, near ? yy : y - 6 + k * 12); c.lineTo(gx, near ? yy : y - 6 + k * 12); c.stroke();
              const f = (t * 0.5 + k * 0.37) % 1; U.dot(c, U.lerp(mx + 100, gx, f), near ? yy : y - 6 + k * 12, 4, '#e0a33a'); }
            U.txt(c, lab, w / 2, y + 62, { align: 'center', size: 16, w: 600, color: near ? '#1f7a4d' : '#b3261e' });
          });
        }
      });
    },
    notes: `第三部分的第一個主題：先進封裝。先回答一個問題：為什麼需要先進封裝？

過去幾十年，晶片進步的方法很單純：把電晶體縮小，同一顆晶片就能塞更多、跑更快、更便宜。但現在遇到四個瓶頸。

第一，縮小變慢又變貴。到 7 奈米之前，每換一代，同樣的錢能買到的電晶體都還多不少；5 奈米之後幾乎沒有變便宜，光靠縮小已經不划算。

第二，一顆晶片有尺寸上限。曝光機一次最多只能印大約 26 乘 33 毫米，AI 晶片需要的電晶體太多，一顆已經做不下，只能拆成好幾顆。

第三，大晶片良率低。還記得第十章最後的良率公式嗎？良率大約是 e 的負「晶片面積乘缺陷密度 D0」次方，面積越大掉得越快。切到第三個理由，右邊兩個滑桿的單位和第十章一樣：面積，和每平方公分幾個缺陷。紅點是隨機落下的缺陷，打中一顆晶片，那顆就壞了。左右是同一片晶圓、同一批缺陷：左邊做成一整顆大晶片，右邊拆成四顆小晶片；每一邊都有模擬結果，和公式算出來的值可以對照。把面積拉到 800 平方毫米，也就是 8 平方公分，D0 拉到 1，研發初期的水準，大晶片幾乎全滅，和第十章一樣；D0 壓到 0.1 以下的成熟量產，大晶片才救得回來。所以新製程通常先做小的手機晶片，等 D0 壓下來才做大型 AI 晶片。

拆成小晶片有個前提：每顆小晶片組裝前都要先經過 CP 測試，確認是好的才組，這叫 Known Good Die，簡稱 KGD。最下面那行就是把好的小晶片每四顆湊成一套。如果不先測就組，四顆都要好，整套的良率就和一整顆大晶片差不多。拆開也有代價：晶片之間要多做介面、多佔面積，組裝本身也有良率損失。

第四，資料搬不夠快。運算晶片算得很快，但記憶體放在電路板上，離得遠、線又少，資料送不過來，這叫記憶體牆。把記憶體貼到運算晶片旁邊，路變短、線變多，才餵得飽。

四個瓶頸指向同一個解法：做好幾顆晶片，再用又短又密的連線緊緊組成一個系統，讓它們用起來像同一顆。這就是先進封裝。`
  });

  /* 封裝 2：接點越來越密 */
  const PITCH = [
    { t: '2D：傳統覆晶', p: 130, d: '一顆晶片翻過來，用錫球直接焊在封裝基板上。', use: '家電、一般晶片：便宜、成熟；高階手機晶片改用台積電 InFO 扇出型封裝' },
    { t: '2.5D：並排在中介層上', p: 40, d: '好幾顆晶片並排放在一片「矽中介層」上，中間用很密的線互連。台積電 CoWoS 屬於這種。', use: 'AI 晶片＋HBM 記憶體並排' },
    { t: '3D：微凸塊堆疊', p: 30, d: '晶片直接上下疊，中間用更小的微凸塊連接（量產多在約 25–50 µm，再小就很難；這裡以 30 µm 畫）。', use: 'HBM 記憶體本身（12 層疊起來）' },
    { t: '3D：混合鍵合（SoIC）', p: 9, d: '不用微凸塊，銅對銅直接接合，間距小到幾微米。台積電 SoIC 屬於這種。', use: '晶片直接疊晶片（台積電 SoIC，後面專頁細講）' }
  ];
  function pkgSide(c, x0, y0, W, H, i, p) {
    const base = y0 + H - 20;
    U.box(c, '#6f8f5a', x0, base - 26, W, 26); U.txt(c, '封裝基板', x0 + W / 2, base - 8, { align: 'center', size: 13, w: 700, color: '#fff' });
    const bump = (x, y, r) => U.dot(c, x, y, r, '#8a8f96');
    if (i === 0) {
      const dy = (1 - p) * 30, top = base - 26 - 16 - 60 - dy;
      for (let k = 0; k < 7; k++) bump(x0 + W * 0.2 + k * W * 0.1, base - 26 - 8 - dy * 0.3, 8);
      U.box(c, '#9fb5e3', x0 + W * 0.15, top, W * 0.7, 60); U.tag(c, '晶片', x0 + W / 2, top + 36, { align: 'center', size: 14 });
    } else if (i === 1) {
      const ip = base - 26 - 10 - 24;
      for (let k = 0; k < 12; k++) bump(x0 + W * 0.08 + k * W * 0.077, base - 26 - 5, 5);
      U.box(c, '#a9bcd0', x0 + W * 0.05, ip, W * 0.9, 24); U.tag(c, '矽中介層', x0 + W * 0.06, ip + 17, { size: 13 });
      c.strokeStyle = '#c9793b'; c.lineWidth = 1.5; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x0 + W * 0.3, ip + 5 + k * 4); c.lineTo(x0 + W * 0.7, ip + 5 + k * 4); c.stroke(); }
      const dy = (1 - p) * 30;
      [[0.08, 0.38], [0.62, 0.92]].forEach(([a, b], n) => {
        for (let k = 0; k < 10; k++) bump(x0 + W * a + 8 + k * (W * (b - a) - 16) / 9, ip - 4 - dy * 0.3, 3.2);
        U.box(c, n ? '#f2cf8f' : '#9fb5e3', x0 + W * a, ip - 8 - 56 - dy, W * (b - a), 56); U.tag(c, n ? '記憶體' : '運算晶片', x0 + W * (a + b) / 2, ip - 30 - dy, { align: 'center', size: 13 });
      });
    } else {
      const d1 = base - 26 - 10 - 60;
      for (let k = 0; k < 7; k++) bump(x0 + W * 0.2 + k * W * 0.1, base - 26 - 5, 5);
      U.box(c, '#9fb5e3', x0 + W * 0.15, d1, W * 0.7, 60); U.tag(c, '下層晶片', x0 + W / 2, d1 + 36, { align: 'center', size: 13 });
      const gap = i === 2 ? 8 : 0, dy = (1 - p) * 30, t2 = d1 - gap - 50 - dy;
      if (i === 2) for (let k = 0; k < 18; k++) bump(x0 + W * 0.22 + k * W * 0.033, d1 - 4 - dy * 0.5, 2.6);
      else { c.fillStyle = '#c9793b'; for (let k = 0; k < 40; k++) c.fillRect(x0 + W * 0.2 + k * W * 0.015, d1 - 2 - dy, W * 0.008, 4); }
      U.box(c, '#e3c28f', x0 + W * 0.2, t2, W * 0.6, 50); U.tag(c, '上層晶片', x0 + W / 2, t2 + 30, { align: 'center', size: 13 });
    }
  }
  A({
    id: 'pkg2', part: 3, minutes: 2.3, short: '2D、2.5D、3D 封裝', eyebrow: EP,
    title: '拆開的元件怎麼接起來？2D、2.5D、3D 各有用途', en: '2D · 2.5D · 3D',
    thesis: '上一頁拆開的元件，要靠<b>接點</b>接起來。依序切換 2D、2.5D、3D、3D SoIC：它們不是一代換一代，而是<b>今天同時都在用</b>；右邊比的是<b>同樣一小塊面積裡能放幾個接點</b>。',
    render: () => `<div class="s-body w66">
      <div class="col"><div class="controls">${U.seg('p2-m', PITCH.map((s, k) => '①②③④'[k] + ' ' + s.t), 0)}</div>${U.figHTML('p2-cv', '左：側面　右：同樣 0.25 × 0.25 mm 的面積（上視）', '')}</div>
      ${U.side({
        top: `<div class="card key"><h4 id="p2-uh">主要用在</h4><div class="bigword" id="p2-u" style="font-size:22px"></div><p id="p2-d" style="font-size:17px"></p></div>
          <div class="card"><h4 id="p2-nh">每平方毫米的接點數</h4><div class="bigword" id="p2-n" style="font-size:30px;font-family:var(--font-mono);color:var(--accent)"></div></div>`,
        points: ['接點越密 → 晶片之間能傳越多資料', '越密也越貴：依需求選用', '2.5D 是並排，3D 是直接疊'],
        analogy: { icon: 'road', t: '比喻', p: '平房、並排的連棟透天、疊高的公寓：不是誰取代誰，而是看用途和預算選。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#p2-cv'));
      let i = 0, p = 1;
      U.onSeg(el, 'p2-m', k => {
        i = k; p = U.reduced() ? 1 : 0; const why = false;
        U.$(el, '#p2-nh').textContent = why ? '中介層的線有多細' : '每平方毫米的接點數'; U.$(el, '#p2-uh').textContent = why ? '原因' : '主要用在';
        { const ft = U.$(el, '#p2-cv').closest('.fig').querySelector('.fig-title span'); if (ft) ft.textContent = why ? '各層的線有多細？為什麼中介層要用曝光機' : '左：側面　右：同樣 0.25 × 0.25 mm 的面積（上視）'; }
        if (why) { U.$(el, '#p2-u').textContent = '要畫上萬條比頭髮細百倍的線'; U.$(el, '#p2-d').textContent = '運算晶片和 HBM 之間要接上萬條線，全擠在晶片邊緣幾毫米內，線寬只有約 0.5–1 µm。這麼細的線，電路板的做法做不出來，只能用晶圓廠的方法：曝光機照出圖案、蝕刻、鍍銅。'; U.$(el, '#p2-n').textContent = '線寬約 1 µm 以下'; return; }
        const s = PITCH[i];
        U.$(el, '#p2-u').textContent = s.use; U.$(el, '#p2-d').textContent = s.d;
        { const v = 1e6 / s.p ** 2; U.$(el, '#p2-n').textContent = v >= 1e4 ? '約 ' + (v / 1e4).toFixed(1) + ' 萬個' : '約 ' + (Math.round(v / 10) * 10).toLocaleString() + ' 個'; }
      });
      ctx.raf(dt => {
        p = Math.min(1, p + dt / 1.2);
        c.clearRect(0, 0, w, h);
        const s = PITCH[i], e = U.ease(p), LW = w * 0.56;
        c.save(); c.translate(10, 0); c.scale(1.5, 1.5); pkgSide(c, 0, 0, (LW - 20) / 1.5, h * 0.78 / 1.5 + 20, i, e); c.restore();
        c.strokeStyle = '#e3e8ef'; c.beginPath(); c.moveTo(LW, 10); c.lineTo(LW, h - 10); c.stroke();
        const S = Math.min(w - LW - 40, h - 80), sx = LW + (w - LW - S) / 2, sy = 40;
        c.fillStyle = '#f5f7fa'; c.fillRect(sx, sy, S, S); c.strokeStyle = '#9aa8b8'; c.strokeRect(sx, sy, S, S);
        const n = Math.round(250 / s.p), gp = S / n, show = Math.ceil(n * n * Math.min(1, e * 1.4));
        let k = 0;
        for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { if (k++ >= show) break; U.dot(c, sx + (b + 0.5) * gp, sy + (a + 0.5) * gp, Math.max(1.4, gp * 0.3), i === 3 ? '#c9793b' : '#8a8f96'); }
        U.txt(c, `間距約 ${s.p} µm → 這一格放 ${n * n} 個`, sx + S / 2, sy + S + 26, { align: 'center', size: 16, w: 700 });
      });
    },
    notes: `上一頁拆開的這些元件，是怎麼接起來的？小晶片要組起來，有好幾種封裝方式。要先強調：2D、2.5D、3D 不是一代取代一代，而是今天同時都在用的不同技術，依照用途和預算來選。左邊是晶片怎麼接，右邊是同樣 0.25 乘 0.25 毫米的一小塊面積裡能放幾個接點。

2D 是傳統的覆晶封裝：一顆晶片翻過來用錫球焊在基板上，間距大約 130 微米，這一小格只能放四個。便宜、成熟，手機和家電裡大部分晶片都是這樣。

2.5D 是把好幾顆晶片並排放在一片矽中介層上。中介層用晶圓廠的製程做，裡面的線非常密，微凸塊間距大約 40 微米，接點密度是傳統的十倍。台積電的 CoWoS 就是這一種，AI 晶片和旁邊的 HBM 記憶體就是這樣並排接在一起的。

3D 是晶片直接上下疊。用微凸塊的話，間距量產多在約 25 到 50 微米，再小就很難，HBM 記憶體本身十幾層就是這樣疊起來的。更先進的是混合鍵合：不用微凸塊、銅對銅直接接，間距小到 9 微米甚至更小，每平方毫米超過一萬個接點。台積電的 SoIC 屬於這種，後面有一頁專門講。

接點越密，晶片之間能傳越多資料，但也越貴。一顆高階晶片常常同時用上好幾種：例如 AI 晶片用 2.5D 並排，旁邊的 HBM 本身又是 3D 堆疊。接下來先看 2.5D：這樣一顆是按什麼順序組起來的、中介層怎麼越做越大、各家方案怎麼比；再看 3D：怎麼疊起來。`
  });

  /* 9. 先進封裝 */
  const PK = [
    { n: '封裝基板', s: '封裝基板', col: '#6f8f5a', y: 0, h: 46, w: 1 },
    { n: '中介層（矽，裡面有很密的線路）', s: '矽中介層', col: '#a9bcd0', y: 1, h: 30, w: 0.86 },
    { n: 'HBM 記憶體（疊 12 層）', col: '#f2cf8f', y: 2, h: 150, w: 0.18, x: -0.33, stack: 12 },
    { n: 'GPU / AI 運算晶片', s: 'GPU 運算晶片', col: '#9fb5e3', y: 2, h: 56, w: 0.36, x: 0 },
    { n: '上下再疊一顆晶片（混合鍵合，部分產品才有）', s: '疊上的晶片（部分產品）', col: '#e3c28f', y: 3, h: 30, w: 0.3, x: 0 },
    { n: 'HBM 記憶體（疊 12 層）', col: '#f2cf8f', y: 2, h: 150, w: 0.18, x: 0.33, stack: 12 }
  ];
  // 每個元件的說明：idx 對到 PK 的哪幾塊（'bump'＝凸塊）
  const PKC = [
    { n: '運算晶片', ana: '主廚：真正在做菜的人，手要快，但一直需要有人遞食材。', idx: [3], h: 'GPU／AI 運算晶片', what: '真正做計算的地方：上千個核心同時算大量的矩陣乘法。', num: '用台積電 4／3 奈米級製程；一顆接近曝光機一次能印的最大面積（約 800 mm²），裡面有近千億到上千億個電晶體。', who: '設計：NVIDIA、AMD、Google 等；製造：台積電', go: ['pkg0', '為什麼要拆成小晶片'] },
    { n: 'HBM 記憶體', ana: '主廚手邊的冰箱：食材就放在旁邊，一伸手就拿到；冰箱疊高，放得多又不佔地。', idx: [2, 5], h: 'HBM 高頻寬記憶體', what: '存放模型參數和資料，緊貼在旁邊隨時餵給運算晶片。', num: '8–12 層記憶體晶片疊成一疊，用矽穿孔上下接通；每疊 1,024 條資料線、每秒約 1.2 TB（HBM3E）。一顆 AI 晶片旁邊常放 6–8 疊。', who: 'SK 海力士、三星、美光', go: ['pkg4', 'HBM 詳解'] },
    { n: '疊上的晶片', ana: '主廚頭頂的層架：抬手就拿到，比旁邊的冰箱還近。', idx: [4], h: '疊上的晶片（部分產品才有）', what: '把晶片直接上下疊，例如運算晶片疊在 I/O 晶片上，上下只隔幾微米。', num: '用 SoIC 混合鍵合，接點間距 9 µm 以下，每 mm² 上萬個接點。不是每顆 AI 晶片都有，例如 AMD MI300 有。', who: '台積電 SoIC；例：AMD MI300', go: ['soic', 'SoIC 詳解'] },
    { n: '矽中介層', ana: '廚房的工作檯：主廚和冰箱都放在上面，中間鋪了上萬條輸送帶，食材隨時送過去。', idx: [1], h: '矽中介層', what: '一片超密的「接線板」：讓運算晶片和 HBM 之間有上萬條又短又密的線。', num: '用晶圓廠的方法在矽上做線路，比一般電路板密上百倍。它按什麼順序和晶片組起來、怎麼做得更大，後面三頁細講。', who: '台積電', go: ['asm', '怎麼組起來'] },
    { n: '凸塊', ana: '每一層之間的門和插座：越往廚房裡面，門越小、越密，東西才送得又多又快。', idx: 'bump', h: '凸塊（橘點）：層與層之間的焊點', what: '負責通電和傳訊號。越往上越小、越密。', num: '晶片底下最小、最密，越往下越大：晶片 ↔ 中介層是微凸塊，中介層 ↔ 封裝基板是較大的凸塊，最底下接主機板的是錫球。各種接法有多密，下一頁比一比。', who: '晶圓廠與封測廠', go: ['pkg2', '2D、2.5D、3D 接法'] },
    { n: '封裝基板', ana: '餐廳的後門和送貨口：把外面大街（主機板）來的食材和電，轉進廚房裡。', idx: [0], h: '封裝基板', what: '把中介層上的細線轉成粗一點的接腳，接到主機板；也負責把電送進來。', num: '中間是玻璃纖維布加樹脂的硬板，上下再疊十幾層樹脂薄膜和銅線。尺寸越做越大、加熱容易翹。', who: 'Ibiden、欣興、南電、景碩等載板廠', go: ['copos', '翹曲與玻璃'] }
  ];
  A({
    id: 'pkg', part: 3, minutes: 4, short: 'AI 晶片封裝拆解', eyebrow: EP,
    title: '拆開一顆 AI 晶片：運算晶片、記憶體、中介層組成一個系統', en: 'AI Chip Package Teardown',
    thesis: '一顆大晶片做不好、太貴，就拆成幾顆小晶片分別做，再<b>緊密組裝成一個系統</b>。拖動滑桿把封裝拆開，再<b>點選每一個元件</b>，看它做什麼、多大、誰做。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('pk-c', PKC.map(x => x.n), 0)}</div>${U.figHTML('pk-cv', 'AI 晶片封裝（剖面示意，也可以直接點圖上的元件）', '')}
        <div class="controls">${U.range('pk-x', '拆開程度', 0, 100, 1, 60, '')}</div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="pk-h"></h4><p style="font-size:16.5px;margin:2px 0"><b>做什麼</b>：<span id="pk-w"></span></p><p style="font-size:16.5px;margin:2px 0"><b style="color:#1f4fb5">關鍵數字</b>：<span id="pk-n"></span></p><p style="font-size:16.5px;margin:2px 0"><b style="color:#1f7a4d">誰做</b>：<span id="pk-o"></span></p><p style="font-size:16.5px;margin:2px 0"><b style="color:#b3541e">比喻</b>：<span id="pk-a"></span></p><button class="btn" type="button" id="pk-go" style="margin-top:6px"></button></div>`,
        analogy: { icon: 'lego', t: '整顆封裝像一間餐廳廚房', p: '主廚（運算晶片）在工作檯（中介層）上做菜，冰箱（HBM）就在手邊，層架（疊上的晶片）在頭頂；門（凸塊）和後門（封裝基板）把外面的食材和電送進來。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#pk-cv'));
      let X = 0.6, cur = 0, sel = 0;
      const rects = [];
      const pick = i => { sel = i; const x = PKC[i]; U.$(el, '#pk-h').textContent = x.h; U.$(el, '#pk-w').textContent = x.what; U.$(el, '#pk-n').textContent = x.num; U.$(el, '#pk-o').textContent = x.who; U.$(el, '#pk-a').textContent = x.ana; U.$(el, '#pk-go').textContent = x.go[1] + ' →'; };
      const segc = U.onSeg(el, 'pk-c', pick);
      U.$(el, '#pk-go').onclick = () => Deck.goId(PKC[sel].go[0]);
      U.bind(el, 'pk-x', v => X = v / 100, v => v < 20 ? '組好的樣子' : v > 80 ? '完全拆開' : '拆開一些');
      U.$(el, '#pk-cv').addEventListener('click', e => {
        const r = e.target.getBoundingClientRect(), sc = Deck.scale || 1, mx = (e.clientX - r.left) / sc, my = (e.clientY - r.top) / sc;
        const hit = rects.find(q => mx >= q.x && mx <= q.x + q.w && my >= q.y && my <= q.y + q.h);
        if (hit) { const i = PKC.findIndex(p => Array.isArray(p.idx) && p.idx.includes(hit.k)); if (i >= 0) segc.set(i); }
      });
      ctx.raf((dt, t) => {
        cur += (X - cur) * Math.min(1, dt * 6);
        c.clearRect(0, 0, w, h); rects.length = 0;
        const cx = w / 2, base = h - 66, W = w - 100, gap = cur * 70;
        const levelY = [base, base - 50, base - 84, base - 144];
        const S = PKC[sel], pulse = 0.55 + 0.45 * Math.sin(t * 4);
        PK.forEach((p, k) => {
          const y = levelY[p.y] - p.y * gap;
          const x = cx + (p.x || 0) * W * (1 + cur * 0.25) - p.w * W / 2;
          if (p.stack) { const lh = p.h / p.stack; for (let q = 0; q < p.stack; q++) { c.fillStyle = q % 2 ? p.col : '#e6bd70'; c.fillRect(x, y - p.h + q * lh - q * cur * 4, p.w * W, lh - 1); } }
          else { c.fillStyle = p.col; c.fillRect(x, y - p.h, p.w * W, p.h); c.strokeStyle = 'rgba(0,0,0,.2)'; c.strokeRect(x, y - p.h, p.w * W, p.h); }
          const top = y - p.h - (p.stack ? (p.stack - 1) * cur * 4 : 0);
          rects.push({ k, x, y: top, w: p.w * W, h: y - top });
          if (cur > .3) U.tag(c, p.n, x + p.w * W / 2, top - 8, { align: 'center', size: 14 });
          else if (p.stack) U.tag(c, 'HBM 記憶體', x + p.w * W / 2, top - 8, { align: 'center', size: 14 });
          else U.txt(c, p.s, x + p.w * W / 2, y - p.h / 2 + 5, { align: 'center', size: 14, w: 700, color: '#1f2a37' });
          // 凸塊：越往下越大（微凸塊 → C4 → 錫球）
          // 中介層底下：C4 凸塊（較大）；晶片底下：微凸塊（較小）；封裝基板底下的錫球另外畫；SoIC 疊的晶片沒有凸塊（混合鍵合）
          const br = [0, 4.2, 2.2, 0][p.y], bn = Math.round(p.w * [0, 22, 34, 0][p.y]);
          const big = S.idx === 'bump' ? 1 + 0.5 * pulse : 1;
          for (let q = 0; q < bn; q++) U.dot(c, x + 6 + q * (p.w * W - 12) / Math.max(1, bn - 1), y + br, br * big, '#b3541e');
          if (Array.isArray(S.idx) && S.idx.includes(k)) { c.strokeStyle = `rgba(214,120,20,${pulse})`; c.lineWidth = 4; c.setLineDash([8, 5]); c.strokeRect(x - 6, top - 6, p.w * W + 12, y - top + 12); c.setLineDash([]); }
        });
        // 最底下：封裝基板 ↔ 電路板的錫球
        const by = levelY[0] + 8;
        c.fillStyle = '#4f7a3a'; c.fillRect(cx - W / 2, by + 10, W, 14); U.txt(c, '電路板（主機板）', cx + W / 2 - 8, by + 38, { align: 'right', size: 13, color: '#3e4b5b' });
        for (let q = 0; q < 14; q++) U.dot(c, cx - W / 2 + 20 + q * (W - 40) / 13, by + 5, 6.5 * (S.idx === 'bump' ? 1 + 0.4 * pulse : 1), '#8a8f96');
        if (S.idx === 'bump') U.tag(c, '越往上越小、越密：微凸塊 → 凸塊 → 錫球（下一頁比一比）', w / 2, 30, { align: 'center', size: 15, color: '#b3541e' });
        else U.tag(c, '橘點：連接用的凸塊　灰點：接電路板的錫球', cx - W / 2 + 4, by + 38, { size: 13 });
      });
    },
    notes: `把前面講的組合起來，拆開一顆真實的 AI 晶片看看。滑桿先拉開一些，再一個一個點上面的元件，右邊會說明它做什麼、關鍵數字、誰做，還有一個比喻，按右邊的按鈕可以跳到詳細那一頁。

先給大家一個整體的畫面：整顆封裝就像一間餐廳廚房。主廚在工作檯上做菜，冰箱就放在手邊，頭頂還有層架；廚房各層之間有門，後門再接到外面的大街。下面一個一個對應。

第一個，運算晶片，就是主廚。它是 GPU 或 AI 加速器：真正做計算的地方，上千個核心同時算大量的矩陣乘法。它用台積電最先進的 4 奈米、3 奈米級製程，一顆大到接近曝光機一次能印的最大面積，大約 800 平方毫米，裡面有近千億到上千億個電晶體。

第二個，HBM 高頻寬記憶體，就是主廚手邊的冰箱：存放模型的參數和資料，緊貼在運算晶片旁邊隨時餵資料。每一疊是 8 到 12 層記憶體晶片疊起來，用矽穿孔上下接通；一顆 AI 晶片旁邊常常放 6 到 8 疊。

第三個，疊上的晶片，像主廚頭頂的層架，抬手就拿到：部分產品會把晶片直接上下疊，例如 AMD MI300 把運算晶片疊在 I/O 晶片上，用的是 SoIC 混合鍵合。這不是每顆 AI 晶片都有。

第四個，矽中介層，就是廚房的工作檯：主廚和冰箱都放在上面，中間鋪了上萬條輸送帶。它是一片超密的接線板，用晶圓廠的製程在矽上做線路，比一般電路板密上百倍，讓運算晶片和 HBM 之間有上萬條又短又密的線。它按什麼順序和晶片組起來、怎麼越做越大，後面三頁細講。

第五個，凸塊，就是圖上的橘點，像各層之間的門和插座：層和層之間的焊點，負責通電和傳訊號。越往上越小、越密：晶片和中介層之間是微凸塊，中介層和封裝基板之間是比較大的凸塊，封裝基板和主機板之間是錫球。各種接法到底有多密，下一頁來比。

第六個，封裝基板，就是餐廳的後門和送貨口：把中介層上的細線轉成粗一點的接腳，接到主機板上，也負責把電送進來。它中間是玻璃纖維布加樹脂的硬板，上下再疊十幾層樹脂薄膜和銅線。尺寸越做越大、加熱容易翹，後面方形面板那一頁會看到。

今天幾乎所有 AI 晶片都靠先進封裝，封裝產能甚至一度成為 AI 晶片最大的瓶頸。注意：這張圖是從上往下看做好的成品，不是組裝的順序。下一頁看這些元件靠哪幾種方式接起來；再下一頁看它們是按什麼順序組起來的。`
  });

  /* 封裝 5：混合鍵合（① 和微凸塊比＋間距路線 ② 怎麼做：凹陷 × 溫度的製程窗口 ③ 對準：拖曳上層晶片 ④ 灰塵） */
  const HB_PITCH = [
    { n: '微凸塊 40 µm', p: 40, y: 'HBM、2.5D 今天用的', c: '#9aa1a9' },
    { n: 'SoIC 9 µm', p: 9, y: '台積電 SoIC，2022 年起量產', c: '#c9793b' },
    { n: '6 µm', p: 6, y: 'SoIC，2025 年起', c: '#c9793b' },
    { n: '4.5 µm', p: 4.5, y: 'SoIC，2029 年目標', c: '#b3541e' }
  ];
  const hbDens = p => Math.round((1000 / p) ** 2);
  function hbPitch(c, w, h, k, an) {
    const x = HB_PITCH[k], bh = 118, top = h - bh - 10;
    // 左：剖面，畫 120 µm 寬（實際比例的間距）
    const L = 14, R = w * 0.46, W = R - L, mid = top * 0.54, sc = W * 0.84 / 120, x0 = L + W * 0.08;
    const gap = k === 0 ? 34 : 0, yT = mid - gap / 2, yB = mid + gap / 2;
    U.box(c, 'si', x0, 34, W * 0.84, yT - 14 - 34); U.box(c, 'ox', x0, yT - 14, W * 0.84, 14);
    U.box(c, 'ox', x0, yB, W * 0.84, 14); U.box(c, 'si', x0, yB + 14, W * 0.84, top - 30 - yB - 14);
    U.txt(c, '上層晶片', x0 + W * 0.42, 60, { align: 'center', size: 13, w: 600, color: '#17202b' }); U.txt(c, '下層晶片', x0 + W * 0.42, top - 40, { align: 'center', size: 13, w: 600, color: '#17202b' });
    if (k === 0) { c.fillStyle = 'rgba(241,227,168,.8)'; c.fillRect(x0, yT, W * 0.84, gap); }
    const n = Math.floor(120 / x.p), pw = Math.max(1.6, x.p * 0.5 * sc), off = (120 - (n - 1) * x.p) / 2;
    for (let j = 0; j < n; j++) {
      const px = x0 + (off + j * x.p) * sc;
      if (k === 0) { U.box(c, 'cu', px - pw / 2, yT - 14, pw, 22, { stroke: false }); U.box(c, 'cu', px - pw / 2, yB - 8, pw, 22, { stroke: false }); c.fillStyle = '#9aa1a9'; c.beginPath(); c.ellipse(px, mid, pw * 0.55, gap / 2 - 4, 0, 0, 7); c.fill(); }
      else { U.box(c, 'cu', px - pw / 2, yT - 14, pw, 14, { stroke: false }); U.box(c, 'cu', px - pw / 2, yB, pw, 14, { stroke: false }); }
    }
    U.tag(c, k === 0 ? '銅柱＋錫，中間留縫再填膠（黃）' : '銅墊埋在氧化層裡，兩面直接貼合', x0 + W * 0.42, top - 6, { align: 'center', size: 13, color: k === 0 ? '#6a7888' : '#b3541e' });
    // 右：0.2 mm 見方上視
    const gs = Math.min(w - R - 40, top - 40), gx = R + (w - R - gs) / 2 + 6, gy = 12, win = 200;
    c.fillStyle = '#e8edf3'; c.fillRect(gx, gy, gs, gs); c.strokeStyle = '#9aa8b8'; c.lineWidth = 1; c.strokeRect(gx, gy, gs, gs);
    const m = Math.floor(win / x.p), cell = gs / m, r = Math.max(0.8, cell * 0.25), show = Math.ceil(an * m);
    c.fillStyle = x.c;
    for (let a = 0; a < show; a++) for (let b = 0; b < m; b++) { c.beginPath(); c.arc(gx + (b + 0.5) * cell, gy + (a + 0.5) * cell, r, 0, 7); c.fill(); }
    U.txt(c, `上視 0.2 × 0.2 mm：${(m * m).toLocaleString()} 個接點`, gx + gs / 2, gy + gs + 22, { align: 'center', size: 14, w: 700, color: '#17202b' });
    // 下：四種間距，每 mm² 的接點數（線性長條，微凸塊幾乎看不到）
    const lx = 150, bw = w - lx - 190, rh = (bh - 10) / HB_PITCH.length;
    HB_PITCH.forEach((q, j) => {
      const y = top + 8 + j * rh, d = hbDens(q.p), on = j === k, f = d / hbDens(4.5);
      U.txt(c, q.n, lx - 10, y + rh * 0.68, { align: 'right', size: 14, w: on ? 700 : 400, color: on ? '#17202b' : '#6a7888' });
      c.fillStyle = on ? q.c : 'rgba(154,161,169,.45)'; c.fillRect(lx, y + 3, Math.max(2, bw * f * (on ? U.ease(an) : 1)), rh - 7);
      U.txt(c, `${d.toLocaleString()} / mm²${j ? `（×${Math.round(d / 625)}）` : ''}`, lx + Math.max(2, bw * f) + 8, y + rh * 0.68, { size: 13.5, w: on ? 700 : 400, color: on ? '#17202b' : '#6a7888' });
    });
  }
  const HB_PH = [
    { t: '① 磨平', d: '用 CMP 把兩片表面磨到高低差小於約 1 奈米。銅比氧化層軟、磨得快，銅墊會微微凹下（叫凹陷，dishing）：凹多深，CMP 後就要量。' },
    { t: '② 室溫壓合', d: '對準後在室溫壓在一起：氧化層一碰到就靠化學鍵黏住，這是第一種接合。銅墊凹著，上下銅之間還留一點縫。' },
    { t: '③ 加熱', d: '加熱讓銅膨脹把縫補滿，上下的銅接成一整塊，這是第二種接合。一個面上兩種接合，所以叫「混合」。' }
  ];
  const HB_EXP = T => 0.017 * (T - 25); // 每塊銅墊加熱後脹出多少 nm（約 1 µm 厚的銅，熱膨脹約 17 ppm/K；示意）
  function hbJudge(d, T) {
    const e = HB_EXP(T);
    if (d < 0) return { k: 'bad', s: '銅墊凸出 ✗', r: '壓合時銅先頂到，旁邊的氧化層貼不上：留下空洞、接不牢。' };
    if (T > 400) return { k: 'bad', s: '太熱 ✗', r: '超過約 400 °C，下面的電晶體和銅導線會受傷（熱預算）。' };
    if (e < d) return { k: 'bad', s: '縫沒補滿 ✗', r: `銅只脹了約 ${e.toFixed(1)} nm，比凹陷 ${d} nm 少：上下的銅沒接上，斷路。` };
    if (e - d > 4) return { k: 'warn', s: '脹太多 ⚠', r: `銅脹了約 ${e.toFixed(1)} nm，比凹陷多出一截：把旁邊黏好的氧化層往外頂，應力大、可能撐裂。` };
    return { k: 'ok', s: '接成一整塊 ✓', r: `凹 ${d} nm、加熱到 ${T} °C：銅脹了約 ${e.toFixed(1)} nm，剛好把縫補滿。` };
  }
  const HB_KC = { ok: '#1f7a4d', warn: '#b37a00', bad: '#b3261e' };
  function hbWindow(c, w, h, ph, pa, d, T, t) {
    // 左：放大一對銅墊的剖面（厚度方向放大很多倍）
    const Wl = w * 0.56, cx = Wl / 2, s = 6, mid = h * 0.5, PW = Wl * 0.36, OX = 84, e = ph === 2 ? HB_EXP(T) * pa : 0;
    const contact = d >= 0 ? 0 : -2 * d * s; // 凸出時，氧化層之間留的縫
    const sep = ph === 0 ? 70 : ph === 1 ? 70 * (1 - pa) : 0;
    const yB = mid + contact / 2 + sep / 2, yT = mid - contact / 2 - sep / 2; // 下層、上層氧化層表面
    U.box(c, 'ox', 20, yB, Wl - 40, OX); U.box(c, 'si', 20, yB + OX, Wl - 40, h - yB - OX - 26);
    U.box(c, 'ox', 20, yT - OX, Wl - 40, OX); U.box(c, 'si', 20, 34, Wl - 40, yT - OX - 34);
    let bTop = yB + d * s - e * s, tBot = yT - d * s + e * s; // 銅墊表面（凹陷往內，膨脹往外）
    const closed = bTop <= tBot + 0.5, over = closed ? (tBot - bTop) / s : 0;
    if (closed) { const mm = (bTop + tBot) / 2; bTop = mm; tBot = mm; }
    c.fillStyle = '#fbfcfd'; c.fillRect(cx - PW / 2, Math.min(tBot, yT), PW, Math.max(bTop, yB) - Math.min(tBot, yT)); // 凹下去的空隙
    U.box(c, 'cu', cx - PW / 2, bTop, PW, yB + OX - bTop); U.box(c, 'cu', cx - PW / 2, yT - OX, PW, tBot - (yT - OX));
    if (ph === 2) { c.fillStyle = `rgba(232,89,12,${0.14 * pa * U.clamp((T - 100) / 300, 0, 1)})`; c.fillRect(20, 34, Wl - 40, h - 60); }
    U.tag(c, '上層晶片', 30, 52, { size: 13 }); U.tag(c, '下層晶片', 30, h - 34, { size: 13 });
    U.txt(c, '氧化層', 34, yT - 30, { size: 13, color: '#3e4b5b' }); U.txt(c, '氧化層', 34, yB + 40, { size: 13, color: '#3e4b5b' });
    U.txt(c, '銅墊', cx, yB + OX - 12, { align: 'center', size: 13, w: 700, color: '#fff' });
    if (!closed && ph > 0) { U.txt(c, `縫 ${((bTop - tBot) / s).toFixed(1)} nm`, cx + PW / 2 + 10, (bTop + tBot) / 2 + 5, { size: 14, w: 700, color: '#b3261e' }); }
    if (closed && over > 4 && ph === 2) { [-1, 1].forEach(sg => U.arrow(c, cx + sg * (PW / 2 - 4), mid, cx + sg * (PW / 2 + 34), mid, '#b37a00', 3)); U.txt(c, '把氧化層往外頂', cx + PW / 2 + 40, mid - 10, { size: 13, w: 700, color: '#b37a00' }); }
    if (d < 0 && ph > 0) U.txt(c, '氧化層貼不上', 34, mid + 5, { size: 14, w: 700, color: '#b3261e' });
    if (ph === 0 && d > 0) { U.arrow(c, cx + PW / 2 + 16, yB - 2, cx + PW / 2 + 16, yB + d * s + 2, '#1f4fb5', 1.5); U.txt(c, `凹 ${d} nm`, cx + PW / 2 + 24, yB + d * s / 2 + 5, { size: 14, w: 700, color: '#1f4fb5' }); }
    U.txt(c, '一對銅墊的剖面（高度方向放大很多倍，示意）', 20, 22, { size: 13.5, color: '#6a7888' });
    // 右：製程窗口（x：凹陷、y：溫度）
    const gx = Wl + 54, gy = 36, gw = w - gx - 14, gh = h - gy - 62, dx0 = -2, dx1 = 10, T0 = 100, T1 = 450;
    const X = v => gx + (v - dx0) / (dx1 - dx0) * gw, Y = v => gy + gh - (v - T0) / (T1 - T0) * gh;
    if (!hbWindow.bg || hbWindow.bg.k !== gw + 'x' + gh) { // 窗口底色只算一次
      const fill = { ok: '#cfe8d6', warn: '#f5e3b0', bad: '#f3d6d2' }, oc = document.createElement('canvas'), q = 2; oc.width = gw * q; oc.height = gh * q; const g = oc.getContext('2d');
      for (let a = 0; a < gw * q; a += 2) for (let b = 0; b < gh * q; b += 2) { g.fillStyle = fill[hbJudge(dx0 + (a + 1) / (gw * q) * (dx1 - dx0), T1 - (b + 1) / (gh * q) * (T1 - T0)).k]; g.fillRect(a, b, 2, 2); }
      hbWindow.bg = { k: gw + 'x' + gh, oc };
    }
    c.drawImage(hbWindow.bg.oc, gx, gy, gw, gh);
    c.strokeStyle = '#9aa8b8'; c.lineWidth = 1; c.strokeRect(gx, gy, gw, gh);
    U.txt(c, '能接好的範圍（綠）', gx + gw / 2, gy - 12, { align: 'center', size: 15, w: 700, color: '#1f7a4d' });
    [0, 4, 8].forEach(v => U.txt(c, v + '', X(v), gy + gh + 18, { align: 'center', size: 12.5, color: '#6a7888' }));
    U.txt(c, '銅墊凹陷（nm）→', gx + gw / 2, gy + gh + 38, { align: 'center', size: 13.5, color: '#3e4b5b' });
    [100, 200, 300, 400].forEach(v => U.txt(c, v + '', gx - 6, Y(v) + 4, { align: 'right', size: 12.5, color: '#6a7888' }));
    U.txt(c, '°C', gx - 6, gy + 10, { align: 'right', size: 12.5, color: '#6a7888' });
    U.txt(c, '凸出', X(-1), Y(250), { align: 'center', size: 13, w: 700, color: '#b3261e' });
    U.txt(c, '太熱', X(5), Y(428), { align: 'center', size: 13, w: 700, color: '#b3261e' });
    U.txt(c, '縫沒補滿', X(7.5), Y(170), { align: 'center', size: 13, w: 700, color: '#b3261e' });
    U.txt(c, '脹太多', X(1), Y(380), { align: 'center', size: 13, w: 700, color: '#b37a00' });
    const jd = hbJudge(d, T), px = X(d), py = Y(T);
    c.strokeStyle = 'rgba(23,32,43,.35)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(px, gy); c.lineTo(px, gy + gh); c.moveTo(gx, py); c.lineTo(gx + gw, py); c.stroke(); c.setLineDash([]);
    U.dot(c, px, py, 7 + Math.sin(t * 5), HB_KC[jd.k]); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(px, py, 7, 0, 7); c.stroke();
  }
  // 對準：兩個直徑 D 的圓形銅墊，中心偏 δ，重疊面積
  const hbOv = (D, dl) => { const r = D / 2; if (dl >= D) return 0; return 2 * r * r * Math.acos(dl / D) - dl / 2 * Math.sqrt(D * D - dl * dl); };
  function hbAlignState(dx, dy, p) {
    const D = p * 0.5, dl = Math.hypot(dx, dy), A = hbOv(D, dl) / (Math.PI * D * D / 4);
    let nb = 1e9; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (i || j) nb = Math.min(nb, Math.hypot(dx - i * p, dy - j * p));
    const short = nb < D, k = short ? 'bad' : dl <= 0.3 ? 'ok' : A >= 0.7 ? 'warn' : 'bad';
    const s = short ? '碰到隔壁的銅墊：短路 ✗' : dl <= 0.3 ? '在規格內 ✓' : A >= 0.7 ? '電阻變大 ⚠' : '接觸太小 ✗';
    const r = short ? '偏到碰上隔壁那一對的銅墊，兩條訊號接在一起。' : dl <= 0.3 ? '量產要求上下對準在幾百奈米以內。' : A >= 0.7 ? '接觸面積變小、電阻變大；銅碰到對面的氧化層，久了銅會擴散進去（可靠度）。' : '重疊太少：電阻太大，甚至接不上。';
    return { D, dl, A, R: A > 0.02 ? 1 / A : Infinity, short, k, s, r };
  }
  function hbAlign(c, w, h, dx, dy, pk, t) {
    const p = [9, 4.5][pk], st = hbAlignState(dx, dy, p), win = 30;
    const side = Math.min(h - 50, w * 0.52), sc = side / win, gx = 10, gy = 30, ox = gx + side / 2, oy = gy + side / 2;
    U.txt(c, `上視：${win} × ${win} µm（拖曳上層晶片）`, gx, 20, { size: 13.5, color: '#6a7888' });
    c.save(); c.beginPath(); c.rect(gx, gy, side, side); c.clip();
    c.fillStyle = '#e8edf3'; c.fillRect(gx, gy, side, side);
    const n = Math.ceil(win / p / 2) + 1;
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { c.fillStyle = '#c9793b'; c.beginPath(); c.arc(ox + i * p * sc, oy + j * p * sc, st.D / 2 * sc, 0, 7); c.fill(); }
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const x = ox + (i * p + dx) * sc, y = oy + (j * p + dy) * sc; c.fillStyle = 'rgba(47,111,214,.35)'; c.strokeStyle = '#1f4fb5'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, st.D / 2 * sc, 0, 7); c.fill(); c.stroke(); }
    c.restore(); c.strokeStyle = '#9aa8b8'; c.lineWidth = 1; c.strokeRect(gx, gy, side, side);
    U.txt(c, '■ 下層銅墊', gx, gy + side + 18, { size: 13, w: 700, color: '#c9793b' }); U.txt(c, '■ 上層銅墊（藍框）', gx + 90, gy + side + 18, { size: 13, w: 700, color: '#1f4fb5' });
    // 右：中間那一排的剖面＋讀數
    const rx = gx + side + 34, rw = w - rx - 10, cs = rw / (2.2 * p), my = gy + 76, X = v => rx + rw / 2 + v * cs;
    U.txt(c, '剖面：中間那一對銅墊（放大）', rx, 20, { size: 13.5, color: '#6a7888' });
    U.box(c, 'si', rx, my - 56, rw, 26); U.box(c, 'ox', rx, my - 30, rw, 30); U.box(c, 'ox', rx, my, rw, 30); U.box(c, 'si', rx, my + 30, rw, 26);
    c.save(); c.beginPath(); c.rect(rx, my - 56, rw, 112); c.clip();
    for (let i = -1; i <= 1; i++) { U.box(c, 'cu', X(i * p - st.D / 2), my, st.D * cs, 30); U.box(c, 'cu', X(i * p + dx - st.D / 2), my - 30, st.D * cs, 30); c.fillStyle = 'rgba(31,79,181,.28)'; c.fillRect(X(i * p + dx - st.D / 2), my - 30, st.D * cs, 30); }
    const b0 = -st.D / 2, b1 = st.D / 2, t0 = dx - st.D / 2, t1 = dx + st.D / 2, o0 = Math.max(b0, t0), o1 = Math.min(b1, t1);
    c.fillStyle = '#b3261e'; c.fillRect(X(Math.min(b0, t0)), my - 2.5, (Math.max(b1, t1) - Math.min(b0, t0)) * cs, 5);
    if (o1 > o0) { c.fillStyle = '#1f7a4d'; c.fillRect(X(o0), my - 3.5, (o1 - o0) * cs, 7); }
    c.restore();
    U.txt(c, '上層', rx + 4, my - 36, { size: 12.5, w: 700, color: '#17202b' }); U.txt(c, '下層', rx + 4, my + 48, { size: 12.5, w: 700, color: '#17202b' });
    U.txt(c, '■ 銅接銅', rx, my + 74, { size: 13, w: 700, color: '#1f7a4d' }); U.txt(c, '■ 銅碰到氧化層', rx + 80, my + 74, { size: 13, w: 700, color: '#b3261e' });
    const by = my + 112, gw = rw - 120;
    U.txt(c, `偏移 ${Math.round(st.dl * 1000)} nm`, rx, by, { size: 18, w: 700, color: '#17202b' });
    U.txt(c, `銅墊直徑約 ${st.D} µm、間距 ${p} µm`, rx, by + 24, { size: 13.5, color: '#3e4b5b' });
    [['接觸面積', st.A, `${Math.round(st.A * 100)}%`, '#1f7a4d'], ['電阻*', st.R === Infinity ? 1 : Math.min(1, (st.R - 1) / 3), st.R === Infinity ? '接不上' : `× ${st.R.toFixed(2)}`, '#b3261e']].forEach(([nm, f, txt, col], j) => {
      const y = by + 50 + j * 40; U.txt(c, nm, rx, y + 15, { size: 14, color: '#3e4b5b' });
      c.fillStyle = '#e8edf3'; c.fillRect(rx + 70, y, gw, 20); c.fillStyle = col; c.fillRect(rx + 70, y, gw * U.clamp(f, 0, 1), 20);
      U.txt(c, txt, rx + 76 + gw, y + 15, { size: 14, w: 700, color: col });
    });
    U.txt(c, '* 電阻約和接觸面積成反比（示意）', rx, by + 142, { size: 12.5, color: '#6a7888' });
    return { sc, gx, gy, side };
  }
  function hbDust(c, w, h, dust) {
    const L = 30, T = 40, W = w - 60, H = h - 100, nx = 40, ny = 20, sx = W / nx, sy = H / ny;
    U.txt(c, '上視：兩片晶圓接合面的一小塊（每個點是一個接點，示意）', L, 24, { size: 14, w: 600, color: '#17202b' });
    c.fillStyle = '#e8edf3'; c.fillRect(L, T, W, H);
    let bad = 0;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const x = L + (i + .5) * sx, y = T + (j + .5) * sy, hit = dust.some(d => Math.hypot(x - d.x, y - d.y) < d.r);
      if (hit) bad++;
      U.dot(c, x, y, Math.min(sx, sy) * 0.22, hit ? '#b3261e' : '#c9793b');
    }
    dust.forEach(d => { c.strokeStyle = 'rgba(179,38,30,.7)'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.arc(d.x, d.y, d.r, 0, 7); c.stroke(); c.setLineDash([]); U.dot(c, d.x, d.y, 3, '#17202b'); });
    U.txt(c, `失效的接點：${bad} / ${nx * ny}`, L, T + H + 30, { size: 17, w: 700, color: bad ? '#b3261e' : '#1f7a4d' });
    U.txt(c, '黑點＝灰塵（放大畫）　紅圈＝被撐開、貼不上的空洞', L + W, T + H + 30, { align: 'right', size: 13, color: '#3e4b5b' });
    return bad;
  }
  const HB_TABS = [
    { h: '① 和微凸塊比', p: '' },
    { h: '② 怎麼做：凹多深、加熱多少', p: '' },
    { h: '③ 上下要對準', p: '' },
    { h: '④ 一粒灰塵有多致命？', p: '灰塵把兩片撐開，周圍一大圈都貼不上。一粒約 1 微米的灰塵，就可能撐出直徑好幾毫米的空洞，裡面的接點全部失效。所以要在極乾淨的環境裡做，接合前整片掃微粒、接合後查空洞。' }
  ];
  A({
    id: 'pkg3', part: 3, minutes: 4, short: '混合鍵合：銅對銅直接接', eyebrow: EP, map: { set: '3d', at: 'hb' },
    title: '混合鍵合：不用微凸塊，銅對銅直接接起來', en: 'Hybrid Bonding',
    thesis: '上一頁拆開看到的那一層：不用微凸塊，叫<b>混合鍵合</b>。把兩片表面磨到幾乎原子級平整，直接壓在一起；同一個面上有兩種接合：<b>氧化層黏氧化層、銅接銅</b>，所以叫「混合」。難在三件事：<b>銅墊凹多深、上下對多準、表面多乾淨</b>。',
    render: () => `<div class="s-body w66">
      <div class="col"><div class="controls">${U.seg('hb-m', ['① 和微凸塊比', '② 怎麼做', '③ 對準', '④ 放一粒灰塵'], 0)}</div>
        ${U.figHTML('hb-cv', '', '示意')}
        <div class="controls" id="hb-c0"><span style="font-size:15px;color:var(--ink-3)">接點間距</span>${U.seg('hb-p', HB_PITCH.map(x => x.n), 1)}</div>
        <div class="controls" id="hb-c1" hidden>${U.seg('hb-ph', HB_PH.map(x => x.t), 0)}${U.range('hb-d', '銅墊凹陷', -2, 10, 0.5, 3, ' nm')}${U.range('hb-T', '加熱溫度', 100, 450, 10, 300, ' °C')}</div>
        <div class="controls" id="hb-c2" hidden>${U.seg('hb-ap', ['間距 9 µm（今天）', '間距 4.5 µm（2029 目標）'], 0)}<button class="btn" id="hb-a0" type="button">對準歸零</button><button class="btn" id="hb-a1" type="button">偏 1 µm</button></div>
        <div class="controls" id="hb-c3" hidden><button class="btn primary" id="hb-add" type="button">放一粒灰塵</button><button class="btn" id="hb-clr" type="button">清乾淨</button></div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="hb-h"></h4><div class="bigword" id="hb-b"></div><p id="hb-tx" style="font-size:16px;margin:4px 0 0"></p></div>`,
        points: ['凹多深：銅墊要凹幾奈米，剛好（②）', '對多準：上下偏幾百奈米以內（③）', '多乾淨：一粒灰塵一大圈空洞（④）'],
        meas: '<b>接合前</b>：CMP 後量銅墊凹多深（原子力顯微鏡、光學輪廓）、整片掃微粒；<b>接合後</b>：紅外線穿透矽量上下對準、超音波掃空洞',
        analogy: { icon: 'lego', t: '比喻', p: '不用膠水，把兩塊磨得超平的積木直接壓在一起，就牢牢黏住了；但積木上的插孔要剛好對齊、不能有沙子。' }
      })}</div>`,
    init(el, ctx) {
      const cv = U.$(el, '#hb-cv'), { c, w, h } = U.canvas(cv);
      const H = U.$(el, '#hb-h'), B = U.$(el, '#hb-b'), P = U.$(el, '#hb-tx'), ft = cv.closest('.fig').querySelector('.fig-title span');
      let m = 0, k = 1, an = 0, ph = 0, pa = 1, d = 3, T = 300, pk = 0, dx = 0.8, dy = 0.45, gdx = null, dust = [], geo = null, drag = null;
      const say = () => {
        H.textContent = HB_TABS[m].h;
        if (m === 0) { const x = HB_PITCH[k], n = hbDens(x.p); B.textContent = `每 mm² 約 ${n.toLocaleString()} 個接點`; P.textContent = k === 0 ? '微凸塊是頂端帶一點錫的小銅柱：球要空間、中間還要填膠，間距量產多在約 25–50 微米，再小就很難。按右邊的間距看看。' : `${x.y}：是微凸塊（40 µm）的約 ${Math.round(n / 625)} 倍。銅墊直接埋在表面，兩顆晶片中間幾乎沒有縫；間距每縮一半，接點變 4 倍。`; }
        else if (m === 1) { const j = hbJudge(d, T); B.textContent = ph === 2 ? j.s : HB_PH[ph].t.slice(2); B.style.color = ph === 2 ? HB_KC[j.k] : ''; P.textContent = HB_PH[ph].d + (ph === 2 ? ' ' + j.r : ''); }
        else if (m === 2) { const s = hbAlignState(dx, dy, [9, 4.5][pk]); B.textContent = s.s; B.style.color = HB_KC[s.k]; P.textContent = s.r + (pk ? ' 同樣偏 1 µm，間距 4.5 µm 時影響大得多：間距越小，對準要越準。' : ''); }
        else { P.textContent = HB_TABS[3].p; }
        if (m !== 1 && m !== 2) B.style.color = '';
      };
      U.onSeg(el, 'hb-m', i => {
        m = i; an = 0; ['hb-c0', 'hb-c1', 'hb-c2', 'hb-c3'].forEach((id, q) => U.$(el, '#' + id).hidden = q !== i);
        ft.textContent = ['左：剖面（實際比例的間距）　右：上視　下：每 mm² 的接點數', '左：一對銅墊的剖面　右：凹陷 × 溫度，哪裡能接好', '上下兩層的銅墊：偏一點會怎樣', '一粒灰塵掉在接合面上'][i];
        cv.style.cursor = i === 2 ? 'grab' : ''; if (i !== 3) B.textContent = ''; say();
      });
      U.onSeg(el, 'hb-p', i => { k = i; an = 0; say(); });
      U.onSeg(el, 'hb-ph', i => { ph = i; pa = 0; say(); });
      U.bind(el, 'hb-d', v => { d = v; say(); }, v => (v > 0 ? '凹 ' : v < 0 ? '凸 ' : '') + Math.abs(v) + ' nm');
      U.bind(el, 'hb-T', v => { T = v; say(); }, v => v + ' °C');
      U.onSeg(el, 'hb-ap', i => { pk = i; say(); });
      U.$(el, '#hb-a0').onclick = () => { gdx = [0, 0]; };
      U.$(el, '#hb-a1').onclick = () => { gdx = [1, 0]; };
      // 拖曳上層晶片（③）
      const pos = e => { const r = cv.getBoundingClientRect(), s = Deck.scale || 1; return [(e.clientX - r.left) / s, (e.clientY - r.top) / s]; };
      cv.addEventListener('pointerdown', e => { if (m !== 2 || !geo) return; const [x, y] = pos(e); if (x > geo.gx + geo.side + 20) return; drag = { x, y, dx, dy }; gdx = null; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
      cv.addEventListener('pointermove', e => { if (!drag) return; const [x, y] = pos(e), lim = [9, 4.5][pk] * 0.8; dx = U.clamp(drag.dx + (x - drag.x) / geo.sc, -lim, lim); dy = U.clamp(drag.dy + (y - drag.y) / geo.sc, -lim, lim); say(); });
      cv.addEventListener('pointerup', () => { drag = null; if (m === 2) cv.style.cursor = 'grab'; });
      U.$(el, '#hb-add').onclick = () => { dust.push({ x: 60 + Math.random() * (w - 120), y: 70 + Math.random() * (h - 170), r: 40 + Math.random() * 30 }); };
      U.$(el, '#hb-clr').onclick = () => { dust = []; };
      ctx.raf((dt, t) => {
        an = Math.min(1, an + dt / 1.2); pa = Math.min(1, pa + dt / 1.4);
        if (gdx) { const q = 1 - Math.exp(-dt * 6); dx += (gdx[0] - dx) * q; dy += (gdx[1] - dy) * q; if (Math.hypot(gdx[0] - dx, gdx[1] - dy) < 0.005) { dx = gdx[0]; dy = gdx[1]; gdx = null; } say(); }
        c.clearRect(0, 0, w, h);
        if (m === 0) hbPitch(c, w, h, k, an);
        else if (m === 1) hbWindow(c, w, h, ph, U.ease(pa), d, T, t);
        else if (m === 2) geo = hbAlign(c, w, h, dx, dy, pk, t);
        else { const bad = hbDust(c, w, h, dust); B.textContent = `失效 ${bad} 個接點`; B.style.color = bad ? '#b3261e' : '#1f7a4d'; }
      });
    },
    notes: `上一頁拆開看到的那一層：運算晶片和 I/O 晶片之間沒有微凸塊。這就是 HBM 專題最後留的問題的答案：不用微凸塊，能直接接嗎？可以，叫混合鍵合。四個分頁依序看。

第一個分頁，和微凸塊比。左邊是剖面，畫的是實際比例的間距；按下面「微凸塊 40 µm」：上下之間留著幾十微米的縫，要填膠，量產間距多在 25 到 50 微米。按「SoIC 9 µm」：銅墊直接埋在兩片晶片的表面，兩片直接貼在一起，中間幾乎沒有縫。右邊是 0.2 毫米見方的一小塊，從上面看有多少接點；下面的長條是每平方毫米的接點數：微凸塊大約六百個，9 微米大約一萬兩千個，是 20 倍。台積電 SoIC 的路線：2022 年量產 9 微米，2025 年 6 微米，2029 年目標 4.5 微米，大約五萬個，是微凸塊的 80 倍。間距每縮一半，接點變 4 倍。

第二個分頁，怎麼做。先按上面三步。第一步磨平：用第二部分的 CMP，把兩片表面磨到高低差小於大約 1 奈米；銅比氧化層軟、磨得比較快，銅墊會微微凹下去，叫凹陷。第二步室溫壓合：兩片的氧化層一碰到就靠化學鍵黏住，這是第一種接合；銅墊凹著，上下銅之間還留一點縫。第三步加熱：銅受熱膨脹，把縫補滿，上下的銅接成一整塊，這是第二種接合。同一個面上兩種接合，所以叫混合鍵合。
接著拉兩個滑桿，右邊是「能接好的範圍」，綠色那一帶。凹太深，例如 8 奈米、溫度 300 度：銅脹不夠，縫沒補滿，斷路。那加熱到 450 度呢？太熱，超過大約 400 度下面的電晶體和銅導線會受傷，這叫熱預算。反過來，銅墊凸出來，拉到負的：壓合時銅先頂到，旁邊的氧化層貼不上。凹太淺又加熱太多：銅多脹出來的部分把旁邊黏好的氧化層往外頂。綠色只有斜斜的一條帶子，所以 CMP 之後一定要量銅墊凹多深，這就是右邊量測卡的第一項。數字是示意，實際窗口看銅墊厚度和材料。

第三個分頁，對準。在左邊的圖上拖曳，藍框是上層晶片的銅墊。偏一點，接觸面積變小、電阻變大，銅還會碰到對面的氧化層，久了會擴散進去；偏太多，就碰到隔壁那一對，短路。按「偏 1 µm」，再切到「間距 4.5 µm」：同樣偏 1 微米，銅墊小了一半，影響大得多。所以間距越小，對準就要越準，量產要求在幾百奈米以內；接合後用紅外線穿透矽，看上下的對準標記量偏了多少。

第四個分頁，放一粒灰塵試試。按「放一粒灰塵」：灰塵會把兩片撐開，周圍一大圈都貼不上，紅圈裡的接點全部失效。一粒大約 1 微米的灰塵，就可能撐出直徑好幾毫米的空洞。所以要在極乾淨的環境裡做，接合前整片掃微粒，接合後用超音波掃空洞。

凹多深、對多準、多乾淨，這三件事就是混合鍵合的量測重點。下一頁看台積電把它做成的產品：SoIC。`
  });

  /* 封裝 6b：各家 2.5D 方案比一比（結構與做法已在 asm／intp／copos 三頁講過，這一頁只比較；為何用曝光機移到 intp） */
  const PKGS = [
    { n: 'CoWoS-S', co: '台積電', kind: 'si', sub: 1, hl: '', row: 0,
      chg: '起點：中介層＝一整片矽，線最細（約 0.5–1 µm）。', pro: '線路最密、技術最成熟。', con: '做不大：上限約 3.3 倍光罩；大片矽貴、容易被缺陷打中、加熱會翹。' },
    { n: 'CoWoS-L', co: '台積電', kind: 'rdl', sub: 1, hl: 'mid', row: 1,
      chg: '中介層在圓形托盤上拼出來：樹脂＋銅線，交界埋小矽橋。', pro: '可以做得很大：已量產約 5.5 倍光罩，2028 年目標 14 倍；NVIDIA Blackwell 用這種。', con: '製程更複雜，小矽橋要對得很準。' },
    { n: 'CoPoS', co: '台積電', kind: 'rdl', sub: 1, hl: 'mid', panel: 1, row: 2,
      chg: '和 CoWoS-L 一樣拼中介層，但托盤換成方形面板（P＝Panel）。', pro: '大塊中介層排得滿、浪費少、一次做得多。', con: '據報導 2026 年試產線啟動，約 2028–2029 年量產；設備要重做。' },
    { n: 'CoWoP', co: '業界研發中（據報導）', kind: 'rdl', sub: 0, hl: 'sub', row: 3,
      chg: '名字最後的 P＝PCB（主機板）：拿掉封裝基板，中介層直接焊在主機板上。', pro: '少一層材料，訊號路徑更短。', con: '主機板要做到和封裝基板一樣精細，還在研發中。' },
    { n: '別家方案', co: 'Intel、三星', kind: 'emib', sub: 1, hl: 'sub', row: 4,
      chg: 'Intel EMIB：不用大片中介層，只在封裝基板裡埋小矽橋，2017 年起量產；新版 EMIB-T 的矽橋再加矽穿孔。三星 I-Cube：和 CoWoS-S 類似的整片矽中介層。', pro: 'EMIB 便宜、能做大（Intel 規劃 2028 年超過 12 倍）；三星可一起提供晶圓和 HBM。', con: 'EMIB 只能連相鄰晶片；I-Cube 一樣受光罩大小限制。' }
  ];
  A({
    id: 'cowcmp', part: 3, minutes: 3, short: '各家 2.5D 方案比一比', eyebrow: EP, badge: '新技術',
    title: '各家 2.5D 方案比一比：差在中介層和封裝基板', en: 'CoWoS · CoPoS · CoWoP · EMIB · I-Cube',
    thesis: '前三頁看懂了怎麼組、中介層怎麼變大、方形面板。這一頁把各家方案放在一起：切換每一種，看它<b>改了哪一層</b>；右邊表格一眼對照。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('cw-m', PKGS.map(x => x.n), 0)}</div>${U.figHTML('cw-cv', '側面剖面（示意）', '')}</div>
      ${U.side({
        top: `<div class="card key"><h4 id="cw-h"></h4>
          <p style="font-size:17px;margin:2px 0"><b>改了什麼</b>：<span id="cw-a"></span></p>
          <p style="font-size:17px;margin:2px 0"><b style="color:#1f7a4d">好處</b>：<span id="cw-b"></span></p>
          <p style="font-size:17px;margin:2px 0"><b style="color:#b3261e">代價</b>：<span id="cw-c"></span></p></div>`,
        extra: `<table class="t" style="font-size:14px"><thead><tr><th>方案</th><th>誰</th><th>中介層是什麼</th><th>狀態</th></tr></thead><tbody>
          <tr data-r="0"><td>CoWoS-S</td><td style="white-space:nowrap">台積電</td><td>一整片矽</td><td>量產中</td></tr>
          <tr data-r="1"><td>CoWoS-L</td><td style="white-space:nowrap">台積電</td><td>樹脂＋銅線＋小矽橋（在圓形托盤上做）</td><td>量產中</td></tr>
          <tr data-r="2"><td>CoPoS</td><td style="white-space:nowrap">台積電</td><td>同 L，改在方形面板上做</td><td>2026 試產線，約 2028–29 量產（據報導）</td></tr>
          <tr data-r="3"><td>CoWoP</td><td style="white-space:nowrap">業界</td><td>同 L，但拿掉封裝基板</td><td>研發中</td></tr>
          <tr data-r="4"><td>EMIB／EMIB-T</td><td style="white-space:nowrap">Intel</td><td>沒有大片中介層，小矽橋埋在基板裡</td><td>EMIB 2017 起量產；EMIB-T 2027 客戶量產</td></tr>
          <tr data-r="4"><td>I-Cube</td><td style="white-space:nowrap">三星</td><td>一整片矽</td><td>量產中</td></tr>
          <tr data-r="4"><td>Foveros Direct</td><td style="white-space:nowrap">Intel</td><td>3D 疊晶片，對應 SoIC（供對照）</td><td>2026 起出貨（據報導）</td></tr></tbody></table>`
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#cw-cv'));
      let m = 0, p = 0;
      U.onSeg(el, 'cw-m', i => {
        m = i; p = U.reduced() ? 1 : 0; const x = PKGS[i];
        U.$(el, '#cw-h').textContent = `${x.n}（${x.co}）`;
        U.$(el, '#cw-a').textContent = x.chg; U.$(el, '#cw-b').textContent = x.pro; U.$(el, '#cw-c').textContent = x.con;
        U.$$(el, 'tr[data-r]').forEach(r => r.style.background = +r.dataset.r === x.row ? '#fbe3c8' : '');
      });
      ctx.raf((dt, t) => {
        p = Math.min(1, p + dt / 1.2);
        const e = U.ease(p), x = PKGS[m];
        c.clearRect(0, 0, w, h);
        const W = Math.min(w - 60, 680), cx = w / 2, L = cx - W / 2, R = cx + W / 2;
        let y = h - 50;
        const boxes = {};
        const layer = (hh, col, x0 = L, x1 = R) => { y -= hh; U.box(c, col, x0, y, x1 - x0, hh); return [x0, y, x1 - x0, hh]; };
        const bumps = (x0, x1, yy, n, col) => { for (let k = 0; k <= n; k++) U.dot(c, x0 + k * (x1 - x0) / n, yy, 3, col || '#b3541e'); };
        const big = x.kind !== 'si';
        const joints = big ? [cx - W * 0.31, cx, cx + W * 0.31] : [cx - W * 0.21, cx + W * 0.21];
        boxes.pcb = layer(44, '#4f7a3a');
        bumps(L + 30, R - 30, y - 3, 26, '#8a8f96');
        if (x.sub) { y -= 6; boxes.sub = layer(54, '#86a86e', L + 30, R - 30); }
        else {
          const drop = 60 * (1 - e);
          c.globalAlpha = 1 - e; c.setLineDash([6, 5]); c.strokeStyle = '#b3261e'; c.lineWidth = 2; c.strokeRect(L + 30, y - 60, W - 60, 54); c.setLineDash([]); c.globalAlpha = 1;
          boxes.sub = [L + 30, y - 60, W - 60, 54];
          y -= drop;
        }
        const ix0 = L + (big ? 44 : 100), ix1 = R - (big ? 44 : 100);
        if (x.kind === 'emib') joints.forEach(jx => U.box(c, '#a9bcd0', jx - 30, y + 8, 60, 16));
        else {
          y -= 6; bumps(ix0 + 10, ix1 - 10, y + 2, 32);
          boxes.mid = layer(32, x.kind === 'si' ? '#a9bcd0' : '#d9c7a0', ix0, ix1);
          if (x.kind === 'rdl') joints.forEach(jx => U.box(c, '#a9bcd0', jx - 26, y + 8, 52, 16));
        }
        const top = y - 6, ch = 92 * U.clamp(e * 1.5, 0, 1);
        const chips = big ? [cx - W * 0.155, cx + W * 0.155] : [cx], cw = big ? W * 0.27 : W * 0.3;
        chips.forEach(gx => { U.box(c, '#9fb5e3', gx - cw / 2 + 4, top - ch, cw - 8, ch); if (ch > 40) U.txt(c, '運算晶片', gx, top - ch / 2 + 6, { align: 'center', size: 16, w: 700 }); });
        const hbm = big ? [cx - W * 0.43, cx - W * 0.36, cx + W * 0.36, cx + W * 0.43] : [cx - W * 0.33, cx - W * 0.26, cx + W * 0.26, cx + W * 0.33];
        const hw = W * 0.055, hh = 124 * U.clamp(e * 1.5, 0, 1);
        hbm.forEach(hx => { for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#f2cf8f' : '#e6bd70'; c.fillRect(hx - hw / 2, top - hh + k * hh / 8, hw, hh / 8 - 1); } });
        if (hh > 60) U.tag(c, 'HBM 記憶體', (hbm[2] + hbm[3]) / 2, top - hh - 12, { align: 'center', size: 14 });
        bumps(hbm[0] - hw / 2, hbm[hbm.length - 1] + hw / 2, top + 2, 40);
        // 各層的文字標籤
        const lab = (bx, s2, col) => { if (bx) U.tag(c, s2, bx[0] + bx[2] - 10, bx[1] + bx[3] / 2 + 5, { align: 'right', size: 14, color: col || '#17202b' }); };
        lab(boxes.pcb, x.sub ? '主機板' : '高密度主機板');
        if (x.sub) lab(boxes.sub, '封裝基板');
        else U.tag(c, e < 0.9 ? '拿掉封裝基板…' : '封裝基板拿掉了：中介層直接焊在主機板上', cx, 58, { align: 'center', size: 15, color: '#b3261e' });
        if (boxes.mid) lab(boxes.mid, x.kind === 'si' ? '中介層（一整片矽）' : '中介層（樹脂＋銅線＋小矽橋）');
        if (x.n === 'CoWoS-S' && e > 0.6) { // 一次曝光的範圍：要更大就得拼接
          const [mx, my, mw, mh] = boxes.mid, cell = mw / 3;
          c.strokeStyle = '#1f4fb5'; c.lineWidth = 2; c.setLineDash([6, 4]); for (let q = 0; q < 3; q++) c.strokeRect(mx + q * cell + 2, my - 4, cell - 4, mh + 8); c.setLineDash([]);
          U.tag(c, '藍虛線：曝光機一次能印的一格（約 26×33 mm）', cx, 92, { align: 'center', size: 15, color: '#1f4fb5' });
          U.tag(c, '要更大只能拼接好幾格 → 貴、良率低、加熱會翹', cx, 118, { align: 'center', size: 15, color: '#b3261e' });
          U.arrow(c, mx + cell / 2, 128, mx + cell / 2, my - 8, '#1f4fb5', 2);
        }
        if (x.n === 'CoWoS-L' && e > 0.6) {
          const [, my] = boxes.mid;
          U.tag(c, '藍色小塊：小矽橋，只放在需要超密線路的交界', cx, 92, { align: 'center', size: 15, color: '#1f4fb5' });
          U.tag(c, '其他地方是樹脂＋銅線：不用整片矽 → 可以做很大', cx, 120, { align: 'center', size: 15, color: '#1f7a4d' });
          U.arrow(c, joints[0], 130, joints[0], my + 4, '#1f4fb5', 2);
        }
        if (x.kind === 'emib') { U.tag(c, '↑ 小矽橋埋在封裝基板裡（Intel EMIB）', joints[1], boxes.sub[1] + boxes.sub[3] - 7, { align: 'center', size: 13 }); U.tag(c, '三星 I-Cube 則和 CoWoS-S 類似：一整片矽中介層', cx, 92, { align: 'center', size: 15, color: '#3e4b5b' }); }
        // 標示：這一種方案改了哪一層
        if (x.hl) { const bx = x.hl === 'mid' ? boxes.mid : x.sub ? boxes.sub : boxes.pcb; U.tag(c, '改了這一層', bx[0] + 8, bx[1] + bx[3] / 2 + 5, { size: 13, color: '#b3541e' }); }
        if (x.panel) {
          const ox = R - 60, oy = 60;
          c.fillStyle = '#e8edf3'; c.beginPath(); c.arc(ox - 110, oy, 38, 0, 7); c.fill(); c.strokeStyle = '#9aa8b8'; c.lineWidth = 1; c.stroke();
          c.fillStyle = '#d9c7a0'; c.fillRect(ox - 132, oy - 22, 44, 44);
          c.fillStyle = '#bfe3ec'; c.fillRect(ox - 38, oy - 38, 76, 76); c.strokeStyle = '#5aa5b8'; c.strokeRect(ox - 38, oy - 38, 76, 76);
          [[-36, -36], [2, -36], [-36, 2], [2, 2]].forEach(([dx, dy]) => { c.fillStyle = '#d9c7a0'; c.fillRect(ox + dx, oy + dy, 34, 34); });
          U.txt(c, '圓形托盤切 1 塊 → 方形面板切 4 塊（示意）', ox - 60, oy + 58, { align: 'center', size: 13, color: '#1f7a4d', w: 600 });
        }
        U.txt(c, `${x.n}（${x.co}）`, 24, 30, { size: 19, w: 700, color: '#17202b' });
      });
    },
    notes: `【可略】時間緊時只指右邊的表格。

前三頁看懂了：怎麼組起來、中介層怎麼從一整片矽變成拼出來的、怎麼搬到方形面板。這一頁把各家 2.5D 方案放在一起比，右邊表格會標出目前這一種。先補一句：台積電的先進封裝有三大家族，手機晶片用 InFO 扇出型封裝，AI 晶片用 CoWoS 這一類，3D 疊晶片用 SoIC，後面會講。

CoWoS-S 是起點：中介層是一整片矽，線最細，但做不大，上限大約 3.3 倍光罩。
CoWoS-L：中介層在圓形托盤上拼出來，樹脂加銅線，交界埋小矽橋；已量產 5.5 倍、2028 年目標 14 倍，NVIDIA 的 Blackwell 用這種。
CoPoS：和 L 一樣拼中介層，只是托盤換成方形面板。
CoWoP：照前面的念法，最後的 P 是 PCB，就是主機板。這次改的是封裝基板：直接拿掉，中介層焊在高密度主機板上，少一層、路更短。難處是主機板要做得跟封裝基板一樣精細，還在研發。
別家方案：Intel 的 EMIB 乾脆不用大片中介層，只在封裝基板裡埋幾塊小矽橋，連接相鄰的晶片，比較便宜；新版 EMIB-T 的矽橋再加矽穿孔。三星的 I-Cube 和 CoWoS-S 類似，用一整片矽中介層。表格最後一列的 Intel Foveros Direct 是 3D 疊晶片，對應台積電的 SoIC，放在這裡對照。

用前面的檯面比喻：CoWoS-S 是一整塊大理石；CoWoS-L 是在模具裡灌水泥、只在交界嵌小塊大理石；CoPoS 是把模具換成方的；EMIB 連大檯面都省了，直接在檯子底下墊幾塊小砧板。

2.5D 看到這裡：不管怎麼改，都是把晶片攤平鋪在中介層上，越鋪越大、快到頂了。接下來換 3D，往上疊：先看 GPU 旁邊那幾疊 HBM，它就是記憶體一層一層疊起來的。`
  });

  /* 1b. 一張圖看懂：正面 vs 背面（剖面並排） */
  A({
    id: 'bsx', part: 3, minutes: 2.7, short: '正面塞車 vs 背面供電', eyebrow: '第三部分 · ② 背面供電',
    title: '問題與解法：電源線擠在正面，改搬到背面', en: 'Front-Side vs Backside Power',
    thesis: '左邊傳統做法：電從正面進來，要<b>穿過十幾層越來越細的導線</b>，還和訊號線搶空間。右邊搬到背面：<b>走幾層粗線就到電晶體</b>。拖動密度看差別。',
    render: () => `<div class="s-body w66">
      <div class="col">${U.figHTML('bx-cv', '晶片剖面：紅是電源（紅球越小，電壓掉越多）　藍是訊號線', '')}<div class="controls">${U.range('bx-d', '電晶體密度', 1, 10, 1, 1, '')}</div></div>
      ${U.side({
        meters: [['bx-f', '傳統掉壓'], ['bx-b', '背面掉壓']],
        analogy: { icon: 'road', t: '比喻', p: '頂樓水塔的水要經過十幾層越來越細的水管才到你家；改從地下室用粗水管直接送上來，水壓就穩了。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#bx-cv'));
      let d = 1;
      U.bind(el, 'bx-d', v => d = v, v => v < 4 ? '低' : v > 7 ? '很高' : '中');
      ctx.raf((dt, t) => {
        const drop = 0.2 + 0.075 * d, dropB = 0.04 + 0.01 * d; // 密度越高，正面的電壓損失越嚴重
        U.setMeter(el, 'bx-f', drop, drop > .6 ? '嚴重' : drop > .4 ? '多' : '中', drop > .6 ? 'bad' : 'warn');
        U.setMeter(el, 'bx-b', dropB, '很少', 'good');
        c.clearRect(0, 0, w, h);
        const pw = (w - 30) / 2, yT = h * 0.56;
        const trans = (x0) => { for (let k = 0; k < 10; k++) U.box(c, 'metal', x0 + 12 + k * (pw - 24) / 10, yT - 6, (pw - 24) / 10 * 0.55, 12); };
        [0, 1].forEach(side => {
          const x0 = 10 + side * (pw + 10), cx = x0 + pw / 2;
          c.fillStyle = side ? '#f3f8f4' : '#fbf3f2'; c.fillRect(x0, 0, pw, h);
          U.txt(c, side ? '新：背面供電' : '傳統：正面供電', cx, 22, { align: 'center', size: 18, w: 700, color: side ? '#1f7a4d' : '#b3261e' });
          if (!side) {
            // 正面：導線全在電晶體上面，上粗下細；最下面是厚厚的矽
            U.box(c, 'si', x0 + 6, yT + 6, pw - 12, h - yT - 30); U.tag(c, '矽晶圓（很厚）', x0 + 14, h - 34, { size: 13 });
            const nL = 12;
            for (let l = 0; l < nL; l++) {
              const y = yT - 18 - l * ((yT - 90) / nL), th = 3 + l * 0.6, n = 12 - Math.floor(l / 2) + Math.round(d * 0.8);
              for (let k = 0; k < n; k++) { const pwr = k % 3 === 0; c.fillStyle = pwr ? '#c0392b' : '#5b8fd9'; c.fillRect(x0 + 10 + k * (pw - 20) / n, y - th, (pw - 20) / n * 0.6, th); }
            }
            for (let k = 0; k < 6; k++) U.dot(c, x0 + 20 + k * (pw - 40) / 5, 50, 7, '#9aa1a9');
            U.tag(c, '電從正面進來 ↓', cx, 70, { align: 'center', size: 14, color: '#b3261e' });
            for (let k = 0; k < 4; k++) {
              const x = x0 + 20 + k * (pw - 40) / 3, f = (t * 0.35 + k * 0.25) % 1, y = U.lerp(56, yT - 8, f);
              c.strokeStyle = 'rgba(192,57,43,.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 56); c.lineTo(x, yT - 8); c.stroke();
              U.dot(c, x, y, U.lerp(8, 8 * (1 - drop), f), '#c0392b');
            }
            trans(x0); U.tag(c, '電晶體', x0 + pw - 10, yT + 24, { align: 'right', size: 13 });
          } else {
            // 背面：上面只有訊號線；下面是磨薄的矽＋奈米穿孔＋粗電源線
            U.box(c, '#c8cdd4', x0 + 6, 36, pw - 12, 24); U.tag(c, '承載晶圓（支撐用）', x0 + 14, 53, { size: 12 });
            const nL = 10;
            for (let l = 0; l < nL; l++) { const y = yT - 18 - l * ((yT - 90) / nL), n = 12 - Math.floor(l / 2); for (let k = 0; k < n; k++) { c.fillStyle = '#5b8fd9'; c.fillRect(x0 + 10 + k * (pw - 20) / n, y - 3 - l * 0.5, (pw - 20) / n * 0.5, 3 + l * 0.5); } }
            U.tag(c, '正面只剩訊號線，寬鬆多了', cx, 82, { align: 'center', size: 14, color: '#1f4fb5' });
            trans(x0);
            const siY = yT + 8; U.box(c, 'si', x0 + 6, siY, pw - 12, 14);
            for (let k = 0; k < 10; k += 2) { c.fillStyle = U.MAT.cu; c.fillRect(x0 + 14 + k * (pw - 24) / 10, siY, 6, 14); }
            U.tag(c, '矽磨到極薄＋奈米穿孔（橘）', x0 + pw - 10, siY + 30, { align: 'right', size: 12 });
            for (let l = 0; l < 3; l++) { c.fillStyle = '#c0392b'; c.fillRect(x0 + 10, siY + 40 + l * 22, pw - 20, 12 + l * 2); }
            for (let k = 0; k < 6; k++) U.dot(c, x0 + 20 + k * (pw - 40) / 5, h - 22, 7, '#9aa1a9');
            U.tag(c, '電從背面進來 ↑', cx, h - 40, { align: 'center', size: 14, color: '#1f7a4d' });
            for (let k = 0; k < 4; k++) {
              const x = x0 + 16 + k * 2 * (pw - 24) / 10 + 3, f = (t * 0.6 + k * 0.25) % 1, y = U.lerp(h - 28, yT + 6, f);
              U.dot(c, x, y, U.lerp(8, 7, f), '#c0392b');
            }
          }
        });
      });
    },
    notes: `第三部分的第二個主題：背面供電。先說清楚，這不是遙遠的未來：Intel 18A 已經量產，台積電 A16 主要放量在 2027 年。還記得第二部分後段導線那頁的第二個難題嗎？導線越細，電壓在路上掉得越多，英文叫 IR drop。這一頁把問題和解法放在同一張剖面圖裡。把電晶體想像成住在大樓中間的一層，導線有兩種：紅色的電源線負責送電，藍色的訊號線負責傳遞資料。

左邊是傳統做法：所有導線都蓋在電晶體上面，越往下越細。電從晶片正面的接點進來，要一路往下穿過十幾層越來越細的導線才到電晶體。紅球越走越小，代表電壓在路上掉了。而且紅色的電源線和藍色的訊號線擠在同一個空間裡，先進晶片正面大約有兩成空間被電源線佔掉。把電晶體密度往上拉，導線越來越擠，左邊的紅球變得更小，電壓損失更嚴重。

回到左圖右半邊，背面供電：正面只留藍色的訊號線，寬鬆多了；電源線全部搬到晶片背面。電從背面進來，只要經過幾層又粗又短的電源線，再穿過磨到極薄的矽和奈米級的小孔，就直接到電晶體，紅球幾乎沒有變小。

就像頂樓水塔的水要經過十幾層越來越細的水管才到你家，改從地下室用粗水管直接送上來，水壓就穩了。下一頁先從上面俯看整顆晶片，看電壓到底穩了多少。`
  });

  /* 2. 背面供電流程 */
  function bsp(c, w, h, i, p, t) {
    const L = 40, R = w - 40, cx = w / 2, W = R - L;
    const tw = 14, sig = 6, sigH = 18;
    /* 以「晶片疊層」由下往上描述：front = 未翻面（矽在下）；翻面後（矽在上） */
    let mute = false;
    const tagQ = (...a) => { if (!mute) U.tag(...a); };
    const drawStack = (flipped, siH, tsv, power) => {
      const carrierH = 36, top0 = 60;
      if (!flipped) {
        const siY = h * 0.72 - 20;
        U.box(c, 'si', L, siY, W, 150);
        for (let k = 0; k < tw; k++) U.box(c, 'metal', L + 10 + k * (W - 20) / tw, siY - 12, 20, 12);
        for (let l = 0; l < sig; l++) for (let k = 0; k < 16; k++) { c.fillStyle = '#5b8fd9'; c.fillRect(L + 12 + k * (W - 24) / 16, siY - 26 - l * sigH, 12, 6); }
        tagQ(c, '訊號線（藍）', R - 6, siY - 60, { align: 'right', size: 14 });
        tagQ(c, '矽晶圓（很厚）', L + 8, siY + 40, { size: 14 });
        return;
      }
      // 翻面後：最下面是承載晶圓，上面依序是訊號線、電晶體、（被磨薄的）矽、背面電源線
      const carY = h - 70;
      U.box(c, 'bond', L, carY, W, carrierH);
      tagQ(c, '承載晶圓（支撐用）', L + 8, carY + 24, { size: 13 });
      const sigTop = carY - sig * sigH - 6;
      for (let l = 0; l < sig; l++) for (let k = 0; k < 16; k++) { c.fillStyle = '#5b8fd9'; c.fillRect(L + 12 + k * (W - 24) / 16, carY - 12 - l * sigH, 12, 6); }
      const trY = sigTop;
      for (let k = 0; k < tw; k++) U.box(c, 'metal', L + 10 + k * (W - 20) / tw, trY - 12, 20, 12);
      const siY = trY - 12 - siH;
      U.box(c, 'si', L, siY, W, siH);
      if (tsv > 0) for (let k = 0; k < tw; k += 2) { const x = L + 16 + k * (W - 20) / tw; c.fillStyle = U.MAT.cu; c.globalAlpha = tsv; c.fillRect(x, siY, 8, siH); c.globalAlpha = 1; }
      if (power > 0) { c.globalAlpha = power; for (let l = 0; l < 2; l++) { c.fillStyle = '#c0392b'; c.fillRect(L, siY - 18 - l * 22, W, 14); } c.globalAlpha = 1; tagQ(c, '背面電源線（紅）：又粗又短', L + 8, siY - 58, { size: 14, color: '#c0392b' }); }
      if (power > 0.6) { // 完成：電從背面電源線，經奈米穿孔直接流進電晶體
        for (let k = 0; k < tw; k += 2) { const x = L + 20 + k * (W - 20) / tw, f = (t * 0.7 + k * 0.13) % 1; U.dot(c, x, U.lerp(siY - 10, trY - 6, f), 5, '#c0392b'); }
        tagQ(c, '電：背面 → 穿孔 → 電晶體（路很短）', L + 8, trY + 22, { size: 14, color: '#b3261e' });
      }
      tagQ(c, '訊號線（藍）留在正面', R - 6, carY - 40, { align: 'right', size: 14 });
      tagQ(c, siH > 60 ? '原本的矽（現在朝上）' : '矽被磨到極薄', R - 6, siY + Math.min(siH, 40) / 2 + 5, { align: 'right', size: 14 });
    };
    const side = i === 5 ? (p < 0.5 ? '畫面上方是晶片背面' : '畫面上方是晶片正面') : i >= 1 && !(i === 1 && p < 0.5) ? '畫面上方是晶片背面' : '畫面上方是晶片正面';
    if (i === 5) {
      // 翻回來：正面朝上、背面朝下，和下一頁的方向一致
      const yc = h - 152, sc = Math.abs(Math.cos(p * Math.PI)) || 0.01;
      mute = p >= 0.5;
      c.save(); c.translate(0, yc); c.scale(1, p < 0.5 ? sc : -sc); c.translate(0, -yc);
      drawStack(true, 34, 1, 1);
      c.restore(); mute = false;
      if (p > 0.9) {
        U.tag(c, '承載晶圓（支撐用）', L + 8, h - 270 + 24, { size: 13 });
        U.tag(c, '正面：訊號線（藍）', R - 6, h - 200, { align: 'right', size: 14 });
        U.tag(c, '背面：電源線（紅），電往上送進電晶體', L + 8, h - 44, { size: 14, color: '#c0392b' });
        U.tag(c, '⟲ 翻回來看：上面是正面、下面是背面（和下一頁同方向）', w / 2, 64, { align: 'center', size: 17, color: '#b3541e' });
      }
    }
    else if (i === 0) drawStack(false);
    else if (i === 1) {
      // 翻面動畫：先縮成一條線再展開成翻面後的樣子
      c.save(); c.translate(0, h / 2); c.scale(1, Math.abs(Math.cos(p * Math.PI)) || 0.01); c.translate(0, -h / 2);
      if (p < 0.5) drawStack(false); else drawStack(true, 150, 0, 0);
      c.restore();
      if (p > 0.9) U.tag(c, '⟲ 翻過來了：現在上面是背面', w / 2, 64, { align: 'center', size: 18, color: '#b3541e' });
    }
    else if (i === 2) drawStack(true, U.lerp(150, 34, p), 0, 0);
    else if (i === 3) drawStack(true, 34, p, 0);
    else drawStack(true, 34, 1, p);
    const lab = ['正面照常做好電晶體和訊號線（藍）', '整片翻過來，正面朝下黏到「承載晶圓」上', '從背面磨薄，最後用蝕刻停在預先埋好的停止層', '從背面接到電晶體：露出或打出奈米級小孔，填入金屬（橘）', '在背面做粗的電源線（紅）：完成！', '最後翻回來，用平常的方向看'][i];
    U.txt(c, lab, w / 2, 30, { align: 'center', size: 18, w: 700, color: '#17202b' });
    if (!(i === 1 && p > 0.9) && !(i === 5 && p > 0.9)) U.tag(c, side, w - 44, 56, { align: 'right', size: 13, color: '#6a7888' });
  }
  A({
    id: 'bs2', part: 3, minutes: 2.3, short: '背面供電怎麼做', eyebrow: '第三部分 · ② 背面供電',
    title: '怎麼做出來：翻面、磨薄、從背面接電', en: 'Backside Power Delivery',
    thesis: '正面只留訊號線，電源改從背面直接送進電晶體。做法是<b>把整片晶圓翻過來、磨薄、再從背面接電</b>。',
    render: () => `<div class="s-body w66">
      <div class="col">${U.figHTML('b2-cv', '晶圓剖面（逐步）', '')}${U.stepperHTML('b2-st')}</div>
      ${U.side({
        points: ['矽要磨到只剩幾百奈米，還不能破', '背面的洞要對準正面的電晶體', '電源走捷徑，正面空出空間給訊號'],
        fact: { v: '約 10 倍', d: 'Intel 18A 背面供電讓最嚴重的電壓下降改善的幅度' },
        extra: `<div class="card"><h4>👁 這裡要量什麼</h4><p style="font-size:15px;margin:0">剩下的矽有多厚；黏合、磨薄後整片變形多少；背面圖案和正面電晶體的對準誤差（第九章的疊對）</p></div>`,
        analogy: { icon: 'road', t: '比喻', p: '把大樓翻過來，在地下室裝粗水管直接送水上去；原本的樓梯間只留給人走（訊號），兩邊都不再擠。' }
      })}</div>`,
    init(el, ctx) {
      const steps = ['正面照常做', '翻過來黏上', '背面磨薄', '打洞接電', '做背面電源線', '翻回來看'].map((t, i) => ({ t, d: '', draw: (c, w, h, p, tt) => bsp(c, w, h, i, p, tt) }));
      U.animSteps(el, ctx, { canvas: 'b2-cv', stepper: 'b2-st', steps, interval: 3000 });
    },
    notes: `上一頁看了結果，這一頁看怎麼做出來。

第一步，正面照常做好電晶體和訊號線。第二步，把整片晶圓翻過來，黏到另一片承載晶圓上，當作支撐。第三步，把原本的矽晶圓從背面磨薄，薄到只剩幾百奈米，而且整片 30 公分都不能破。光靠磨做不到這麼均勻，最後一段要用化學蝕刻，停在事先埋好的一層停止層上。第四步，從背面接到電晶體，填入金屬，這些孔必須精準對準。各家做法不同：Intel 是在正面先做好奈米級的穿孔，磨薄之後再從背面露出來；台積電 A16 則是直接從背面接到源極汲極。第五步，在背面做又粗又短的電源線。最後一步只是把畫面翻回來，用平常的方向看：上面是正面、下面是背面，和下一頁的方向一樣。

注意第二步到第五步，畫面上方是晶片的背面，翻面時畫面上有大字提醒。最後一步可以看到紅色的電從背面電源線，經過穿孔直接流進電晶體。完成後，電源從背面直接送進電晶體，走的是捷徑；正面的空間全部留給訊號線。回到水塔的比喻：這就像把大樓翻過來，在地下室裝粗水管直接送水，原本的樓梯間只留給人走。Intel 表示，背面供電讓最嚴重的電壓下降改善了大約十倍。

這裡也處處要量測：磨薄後剩多厚、整片翹不翹，背面的小孔有沒有對準正面的電晶體，都要先量過才能往下做。`
  });

  /* 背面供電的代價：散熱變難（接在「怎麼做」之後） */
  A({
    id: 'bsheat', part: 3, minutes: 2, short: '背面供電的代價：散熱（可略）', eyebrow: '第三部分 · ② 背面供電',
    title: '背面供電的代價：熱的出路變差', en: 'Backside Power · Thermal Penalty',
    thesis: '晶片在封裝裡是面朝下裝的，散熱器在上面。背面供電之後，電晶體和散熱器之間多了<b>十幾層導線和接合層</b>，原本貼著電晶體、幫忙攤開熱點的矽也磨掉了，<b>同樣功率熱點更燙</b>。',
    render: () => `<div class="s-body w66">
      <div class="col">${U.figHTML('bh-cv', '剖面：晶片翻過來裝在封裝裡，散熱器在上面（示意，厚度不成比例）', '')}</div>
      ${U.side({
        points: ['正面供電：電晶體上面直接是厚矽，熱很快出去、也順便攤開', '背面供電：熱要先穿過導線層（絕緣層導熱差）和接合層，載體晶圓雖然也是矽，但隔得遠了', '補救：導熱更好的接合層和載體、熱感知佈局；電壓降變小可以用較低電壓省電'],
        analogy: { icon: 'road', t: '比喻', p: '像把大門從前院搬到後院：進貨（送電）方便了，但屋裡的熱氣要多穿過幾道牆才出得去。' }
      })}</div>`,
    src: 'imec 等研究（溫度為示意）',
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#bh-cv'));
      // 散熱路徑剖面：晶片面朝下裝在封裝裡（覆晶），熱往上走到散熱器
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        const cols = [['正面供電：熱穿過厚矽就出去', [['散熱器', '#868e96', 26], ['矽基板（幾百 µm，導熱好）', '#a9bcd0', 120], ['電晶體（熱從這裡來）', '#c46a6a', 14], ['十幾層導線（訊號＋電源）', '#e3c28f', 50], ['凸塊、封裝基板', '#8fae7a', 30]], 3, 82],
          ['背面供電：熱要先穿過導線層和載體', [['散熱器', '#868e96', 26], ['載體晶圓（黏上去的矽）', '#c3cfdc', 90], ['接合層', '#d9a35b', 10], ['訊號導線（絕緣層導熱差）', '#e3c28f', 50], ['電晶體（原本的矽幾乎磨光）', '#c46a6a', 16], ['背面電源網路', '#b87333', 26], ['凸塊、封裝基板', '#8fae7a', 30]], 1, 94]];
        const cw = (w - 60) / 2;
        cols.forEach(([title, layers, hot, T], k) => {
          const x = 20 + k * (cw + 20), bw = cw * 0.5, bx = x + 10;
          U.txt(c, title, x + cw / 2, 26, { align: 'center', size: 15, w: 700, color: k ? '#b3261e' : '#1f7a4d' });
          let y = 46; const ys = [], kz = Math.min(1.7, (h - 150) / 246);
          layers.forEach(([n, col, h0]) => { const hh = h0 * kz; c.fillStyle = col; c.fillRect(bx, y, bw, hh - 2); U.txt(c, n, bx + bw + 10, y + hh / 2 + 5, { size: 13.5, color: '#17202b' }); ys.push([y, hh]); y += hh; });
          // 熱從電晶體往上走：每多一層熱阻大的，箭頭就變暗
          const [ty] = ys[layers.findIndex(l => l[0].startsWith('電晶體'))];
          for (let q = 0; q < 3; q++) { const f = (t * 0.35 + q / 3) % 1, yy = U.lerp(ty, 60, f); U.arrow(c, bx + bw * (0.3 + q * 0.2), yy, bx + bw * (0.3 + q * 0.2), yy - 14, `rgba(232,89,12,${k ? 0.9 - f * 0.6 : 0.9})`, 2.5); }
          U.txt(c, `熱點約 ${T}°C（示意）`, x + cw / 2, y + 30, { align: 'center', size: 17, w: 700, color: k ? '#b3261e' : '#1f7a4d' });
        });
        U.txt(c, '補救：導熱更好的接合層和載體、熱感知佈局；電壓降變小可以用較低電壓省電，背面粗金屬也能幫忙攤熱', w / 2, h - 14, { align: 'center', size: 14, color: '#3e4b5b' });
      });
    },
    notes: `【可略】時間緊只講一句：「背面供電讓電壓更穩，但電晶體和散熱器之間多了導線層和接合層，熱的出路變差，這是它的代價。」

上一頁看了背面供電怎麼做：翻面、黏到載體晶圓、把原本的矽磨掉、再從背面做電源網路。這一頁看它的代價：散熱。

晶片在封裝裡是面朝下裝的，散熱器在上面。看左邊，正面供電時，電晶體上面就是幾百微米的矽基板，矽導熱好，熱很快就出去，還能順便往旁邊攤開。看右邊，背面供電之後，電晶體上面變成十幾層訊號導線，導線之間的絕緣層導熱很差，接著是接合層，最後才是載體晶圓和散熱器。載體晶圓雖然也是矽，但隔著導線層和接合層，熱要先穿過這兩道關卡；原本緊貼電晶體、幫忙攤開熱點的那層矽也磨掉了。研究顯示同樣功率下熱點會更燙，圖上的數字是示意。

補救的方法有導熱更好的接合層和載體、熱感知的佈局；另外電壓降變小，供電電壓可以設低一點，耗電本身也少一些，背面的粗金屬也能幫忙攤熱。所以背面供電不是只有好處，再加上 3D 堆疊，熱的問題會更嚴重，這是接下來幾年的研究重點。`
  });

  /* 2b. 三種接法：越來越貼近電晶體 */
  const BSW = [
    { n: '埋入式電源軌', who: 'imec 等研究機構', d: '在電晶體旁邊的地底下埋一條電源軌，背面的穿孔接到電源軌，再從正面繞一小段到源極。', near: 0.35 },
    { n: 'PowerVia', who: 'Intel 18A（已量產）', d: '奈米穿孔從背面一路往上，接到電晶體旁邊的接觸層，再進到源極。不用埋電源軌，比較好做。', near: 0.65 },
    { n: '直接背面接觸', who: '台積電 A16「Super Power Rail」（2027）；Intel 14A PowerDirect 也屬這一類（2028）', d: '背面的電直接從下方接到源極，路徑最短、最省空間，但對準要求最高，最難做。', near: 1 }
  ];
  A({
    id: 'bs4', part: 3, minutes: 2.5, short: '三種接法：越來越近', eyebrow: '第三部分 · ② 背面供電',
    title: '同樣是背面供電，接法有三種：一種比一種更貼近電晶體', en: 'BPR · PowerVia · Direct Backside Contact',
    thesis: '放大到單一顆電晶體，看<b>背面的電最後是怎麼接進源極的</b>。越直接，路越短、越省空間，但也越難做。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('b4-m', BSW.map(s => s.n), 0)}</div>${U.figHTML('b4-cv', '單一電晶體剖面（示意）：上面是正面、下面是背面', '')}</div>
      ${U.side({
        top: `<div class="card key"><h4 id="b4-who"></h4><div class="bigword" id="b4-n"></div><p id="b4-d" style="font-size:18.5px"></p></div>`,
        meters: [['b4-near', '離電晶體多近']],
        points: ['紅色路徑：電從背面走到源極的路', '越直接：越短、越省空間', '越直接：對準越難、越貴'],
        extra: `<div id="b4-ph" class="fig" style="display:none;padding:8px 10px;flex:none"><div class="fig-title"><span>研究樣品：奈米穿孔接到埋入式電源軌</span></div>
          <img src="${CREDITS.ntsv.f}" alt="imec 奈米穿孔與埋入式電源軌" style="display:block;width:100%;max-height:240px;object-fit:contain;border-radius:3px;background:#fff">
          <p class="gloss" style="margin:4px 0 0;font-size:14.5px">左：3D 示意，紫色是埋在底下的電源軌（BPR），金色柱子是奈米穿孔（nano-TSV，寬約 120 nm、高約 500 nm）；右：電子顯微鏡剖面。</p>
          <div style="font-size:11.5px;color:var(--ink-3)">影像：${CREDITS.ntsv.by}，Communications Engineering 2023（${CREDITS.ntsv.lic}）</div></div>`,
        analogy: { icon: 'road', t: '比喻', p: '地下室的粗水管最後怎麼接到水龍頭：先接到旁邊的總管再拉過來 → 從牆邊的管道間接進來 → 直接從地板開孔接到水龍頭。' }
      })}</div>`,
    init(el, ctx) {
      const cv = U.canvas(U.$(el, '#b4-cv')), c = cv.c, S = 1.35, w = cv.w / S, h = cv.h / S;
      let m = 0;
      U.onSeg(el, 'b4-m', i => { m = i; const s = BSW[i]; U.$(el, '#b4-who').textContent = s.who; U.$(el, '#b4-n').textContent = s.n; U.$(el, '#b4-d').textContent = s.d; U.setMeter(el, 'b4-near', s.near, ['遠', '中', '最近'][i], ['warn', '', 'good'][i]); U.$(el, '#b4-ph').style.display = i === 0 ? '' : 'none'; U.$(el, '.points').style.display = i === 0 ? 'none' : ''; const an = U.$(el, '.analogy'); if (an) an.style.display = i === 0 ? 'none' : ''; });
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, cv.w, cv.h); c.save(); c.scale(S, S);
        const cx = w * 0.56, yT = h * 0.44, gw = 90, sdw = 110, L = 30, R = w - 30;
        // 正面：訊號線
        for (let l = 0; l < 4; l++) for (let k = 0; k < 9; k++) { c.fillStyle = '#5b8fd9'; c.fillRect(L + 10 + k * (R - L - 20) / 9, yT - 112 - l * 17, (R - L - 20) / 9 * 0.55, 5); }
        U.tag(c, '正面：訊號線', L + 6, 16, { size: 12, color: '#1f4fb5' });
        // 電晶體：源極｜閘極＋奈米片｜汲極
        const sx0 = cx - gw / 2 - sdw, dx0 = cx + gw / 2;
        U.box(c, 'n', sx0, yT - 50, sdw, 80); U.box(c, 'n', dx0, yT - 50, sdw, 80);
        U.box(c, 'metal', cx - gw / 2, yT - 70, gw, 100);
        [yT - 30, yT - 5, yT + 20].forEach(y => U.box(c, 'si', cx - gw / 2 - 6, y - 5, gw + 12, 10));
        // 正面接觸
        U.box(c, 'w', dx0 + sdw / 2 - 10, yT - 90, 20, 40);
        // 下方：磨薄的矽（或絕緣）＋背面電源線
        const siY = yT + 34; U.box(c, 'ox', L, siY, R - L, 50);
        const pwY = siY + 50; for (let l = 0; l < 3; l++) { c.fillStyle = '#c0392b'; c.fillRect(L, pwY + 8 + l * 26, R - L, 16); }
        U.tag(c, '背面：粗電源線', L + 6, h - 8, { size: 12, color: '#b3261e' });
        let path;
        if (m === 0) {
          const rx = sx0 - 70; // 埋入式電源軌在電晶體旁邊
          U.box(c, 'cu', rx - 18, yT - 10, 36, 44); U.tag(c, '埋入式電源軌', rx - 24, yT + 16, { align: 'right', size: 13, color: '#b3541e' });
          U.box(c, 'cu', rx - 7, siY, 14, 58);
          U.box(c, 'w', rx - 7, yT - 90, 14, 80); U.box(c, 'w', rx - 7, yT - 96, sx0 + sdw / 2 - rx + 7, 12); U.box(c, 'w', sx0 + sdw / 2 - 7, yT - 90, 14, 40);
          path = [[rx, pwY + 8], [rx, yT - 10], [rx, yT - 90], [sx0 + sdw / 2, yT - 90], [sx0 + sdw / 2, yT - 40]];
        } else if (m === 1) {
          const vx = sx0 - 40;
          U.box(c, 'cu', vx - 8, yT - 96, 16, pwY - yT + 104); U.tag(c, '奈米穿孔', vx - 12, yT + 70, { align: 'right', size: 13, color: '#b3541e' });
          U.box(c, 'w', vx - 8, yT - 100, sx0 + sdw / 2 - vx + 8, 12); U.box(c, 'w', sx0 + sdw / 2 - 7, yT - 90, 14, 40);
          path = [[vx, pwY + 8], [vx, yT - 94], [sx0 + sdw / 2, yT - 94], [sx0 + sdw / 2, yT - 40]];
        } else {
          U.box(c, 'cu', sx0 + sdw / 2 - 16, yT + 30, 32, pwY - yT - 22); U.tag(c, '背面接觸：直接接到源極底部', sx0 + sdw / 2 + 24, siY + 30, { size: 13, color: '#b3541e' });
          path = [[sx0 + sdw / 2, pwY + 8], [sx0 + sdw / 2, yT + 10]];
        }
        // 紅色路徑與流動的電
        c.strokeStyle = 'rgba(192,57,43,.55)'; c.lineWidth = 5; c.setLineDash([10, 6]); c.beginPath(); path.forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]);
        const segs = path.slice(1).map((p2, k) => Math.hypot(p2[0] - path[k][0], p2[1] - path[k][1])), tot = segs.reduce((a, b) => a + b, 0);
        for (let e = 0; e < 4; e++) {
          let d = ((t * 90 + e * tot / 4) % tot), k = 0; while (d > segs[k]) { d -= segs[k]; k++; }
          const f = d / segs[k]; U.dot(c, U.lerp(path[k][0], path[k + 1][0], f), U.lerp(path[k][1], path[k + 1][1], f), 6, '#c0392b');
        }
        U.tag(c, '源極', sx0 + sdw / 2, yT + 20, { align: 'center', size: 13 }); U.tag(c, '汲極', dx0 + sdw / 2, yT + 20, { align: 'center', size: 13 }); U.tag(c, '閘極', cx + 26, yT - 58, { align: 'left', size: 13 });
        U.tag(c, `電走的路：${['繞一段', '比較直', '最短'][m]}`, R - 6, 16, { align: 'right', size: 13, color: '#b3261e' });
        c.restore();
      });
    },
    notes: `同樣是背面供電，最後「怎麼接進電晶體」有三種做法，一種比一種更貼近。畫面放大到單一顆電晶體，上面是正面的訊號線，下面是背面的粗電源線，紅色虛線是電走的路。

第一種是埋入式電源軌，研究機構 imec 提出：在電晶體旁邊的地底下埋一條電源軌，背面的穿孔先接到電源軌，再從正面繞一小段接到源極。右邊是 imec 的研究樣品：左邊 3D 示意，紫色是埋在底下的電源軌，金色柱子是奈米穿孔，寬約 120 奈米、高約 500 奈米；右邊是電子顯微鏡拍的剖面。

第二種是 Intel 18A 的 PowerVia：奈米級的穿孔從背面一路往上，接到電晶體旁邊的接觸層，再進到源極。不需要埋電源軌，比較好做，Intel 已經量產。

第三種是台積電 A16 的 Super Power Rail：背面的電直接從下方接到源極的底部，路徑最短、最省空間，但背面的接觸必須精準對準每一顆電晶體的源極，最難做。Intel 下一代 14A 的 PowerDirect 也改成直接接觸，所以這一類不是只有台積電在做。

越直接，路越短、越省空間，但也越難、越貴。這就是三種做法的取捨。

背面供電把正面的空間讓出來了。如果還是不夠，下一步就是連電晶體本身也往上疊。`
  });

  /* 3. 比較 */
  A({
    id: 'bs3', part: 3, minutes: 1.6, short: '正面 vs 背面供電', eyebrow: '第三部分 · ② 背面供電',
    title: '正面 vs 背面供電：電壓更穩、線路更鬆', en: 'Front vs Back',
    thesis: '切換兩種設計，看電晶體那一層的「電壓地圖」：<b>越橘代表電壓掉越多，越藍越穩</b>。黑點是供電點。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('b3-m', ['正面供電（傳統）', '背面供電（新）'], 0)}</div>${U.figHTML('b3-cv', '晶片上視：每一格的電壓損失', '')}</div>
      <div class="col">
        ${U.meterHTML('b3-a', '電壓損失')}${U.meterHTML('b3-b', '訊號線空間')}
        <table class="t" style="font-size:18px"><thead><tr><th>公司</th><th>名稱</th><th>時間</th></tr></thead><tbody>
          <tr><td><span class="tag w">Intel</span></td><td>PowerVia</td><td>18A，已量產</td></tr>
          <tr><td><span class="tag w">Intel</span></td><td>PowerDirect（直接接觸）</td><td>14A，2028</td></tr>
          <tr><td><span class="tag a">TSMC</span></td><td>Super Power Rail</td><td>A16，2027 放量</td></tr>
          <tr><td><span class="tag g">Samsung</span></td><td>BSPDN</td><td>SF2Z，原訂 2027（2026 年未再更新）</td></tr></tbody></table>
        <p class="gloss" style="margin:0">台積電 A16 從背面直接接到源極底部，比 Intel 18A 的 PowerVia 更貼近電晶體，但製程更難；Intel 下一代 14A 的 PowerDirect 也改成直接接觸。</p>
        <div class="analogy" style="margin-top:auto"><div class="ic">${U.icon('road')}</div><div><h4>比喻</h4><p>像電網：只有幾座大電廠時，偏遠地區電壓不穩；到處都有變電所，每一區都很穩。</p></div></div>
      </div></div>`,
    src: 'Intel、TSMC、Samsung 公開資料（示意）',
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#b3-cv'));
      let m = 0, mm = 0;
      U.onSeg(el, 'b3-m', i => m = i);
      const noise = Array.from({ length: 400 }, () => Math.random());
      // 藍（沒掉）→ 淺色 → 橘（掉很多）：色盲也分得出來
      const vcol = v => { const A = [66, 125, 196], B = [236, 234, 226], C = [222, 112, 32], [p, q, f] = v < .5 ? [A, B, v * 2] : [B, C, v * 2 - 1]; return `rgb(${p.map((x, k) => Math.round(x + (q[k] - x) * f)).join(',')})`; };
      ctx.raf((dt, t) => {
        mm += (m - mm) * Math.min(1, dt * 4);
        c.clearRect(0, 0, w, h);
        const n = 20, s = Math.min(w - 200, h - 60) / n, x0 = (w - n * s - 110) / 2, y0 = 20;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          const pads = [[4, 4], [15, 4], [4, 15], [15, 15], [10, 10]];
          const dist = Math.min(...pads.map(([a, b]) => Math.hypot(i - a, j - b)));
          const front = U.clamp(dist / 8 + noise[(i * n + j) % 400] * 0.25, 0, 1);
          const back = U.clamp(0.08 + noise[(i * n + j) % 400] * 0.12, 0, 1);
          const v = U.lerp(front, back, mm);
          c.fillStyle = vcol(v); c.fillRect(x0 + i * s, y0 + j * s, s - 1, s - 1);
        }
        // 供電點：正面只有 5 個，背面到處都有
        const pads = mm < .5 ? [[4, 4], [15, 4], [4, 15], [15, 15], [10, 10]] : Array.from({ length: 49 }, (_, k) => [1.5 + (k % 7) * 2.8, 1.5 + Math.floor(k / 7) * 2.8]);
        pads.forEach(([a, b]) => { const px = x0 + (a + .5) * s, py = y0 + (b + .5) * s; c.fillStyle = '#17202b'; c.beginPath(); c.arc(px, py, mm < .5 ? 6 : 3.5, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke(); });
        // 色階圖例
        const lx = x0 + n * s + 18, lh = n * s;
        for (let k = 0; k < lh; k++) { c.fillStyle = vcol(1 - k / lh); c.fillRect(lx, y0 + k, 16, 1); }
        c.strokeStyle = '#9aa8b8'; c.strokeRect(lx, y0, 16, lh);
        U.txt(c, '電壓掉很多', lx + 22, y0 + 12, { size: 13, color: '#a8560f', w: 700 });
        U.txt(c, '幾乎沒掉', lx + 22, y0 + lh - 2, { size: 13, color: '#2c5f9e', w: 700 });
        c.fillStyle = '#17202b'; c.beginPath(); c.arc(lx + 8, y0 + lh / 2, 5, 0, 7); c.fill();
        U.txt(c, '供電點', lx + 22, y0 + lh / 2 + 5, { size: 13, color: '#3e4b5b' });
        U.tag(c, mm < .5 ? '示意：正面的電要往下穿過十幾層細導線，路徑長、電壓掉很多' : '背面到處都能直接供電，整片都很穩', w / 2, h - 12, { align: 'center', size: 15 });
        U.setMeter(el, 'b3-a', U.lerp(.75, .12, mm), mm > .5 ? '少' : '多', mm > .5 ? 'good' : 'bad');
        U.setMeter(el, 'b3-b', U.lerp(.5, .9, mm), mm > .5 ? '寬鬆' : '擁擠', mm > .5 ? 'good' : 'warn');
      });
    },
    notes: `【可略】時間緊時這一頁併到上一頁的結尾口頭帶過，只切一次正面和背面供電給大家看。

上一頁是剖面，這一頁從上面俯看整顆晶片。這張圖是晶片上視的「電壓地圖」，每一格代表一小塊電晶體區域，越橘代表電壓掉得越多，越藍越穩，黑點是供電的位置。電流流過又細又長的導線會損失電壓，離供電點越遠，掉得越多。

正面供電時，電要從最上面往下穿過十幾層越來越細的導線和導孔，才到得了電晶體，這段路的電阻很大，電壓就掉很多，一片橘。圖上為了好懂，把這段垂直的路折算成「離供電點的距離」來畫；實際上正面也有整片的接點，問題出在往下的路太長太細。切換到背面供電，背面到處都可以直接送電進去，整片幾乎都是藍色，電壓非常穩定。同時正面的訊號線空間也寬鬆很多。

三家的時程整理在右邊表格，各家怎麼接，後面再看。就像電網：只有幾座大電廠時，偏遠地區電壓不穩；到處都有變電所，每一區都很穩。下一頁看這種結構要怎麼做出來。`
  });

  /* 8. CFET */
  A({
    id: 'cfet', part: 3, minutes: 2, short: 'CFET：電晶體上下疊', eyebrow: '第三部分 · 加碼',
    title: 'CFET：把兩個電晶體疊成上下兩層', en: 'Complementary FET',
    thesis: '一個邏輯閘需要一對 n 型和 p 型電晶體。原本並排，<b>CFET 把它們疊起來，佔地面積可以省下三到五成</b>。拖曳旋轉模型。',
    render: () => `<div class="s-body w66">
      <div class="col"><div class="controls">${U.seg('cf-t', ['環繞式：n、p 並排', '叉型片：中間加牆', 'CFET：上下疊'], 0)}</div>
        <div class="fig grow" style="padding:0"><div class="fig-canvas" id="cf-host"></div></div></div>
      ${U.side({
        top: `<table class="t" style="font-size:18px"><thead><tr><th>做法</th><th>說明</th></tr></thead><tbody>
          <tr><td><b>一次做完</b></td><td>在同一片晶圓上，由下往上依序做兩層</td></tr>
          <tr><td><b>先做下層、再接一層矽</b></td><td>下層電晶體做好後，接合一層薄矽上去，再在上面做上層（溫度不能太高）</td></tr></tbody></table>`,
        points: ['上下兩層要分別摻雜、分別接線', '需要背面供電一起搭配', 'imec 預估 2030 年代導入'],
        analogy: { icon: 'stack', t: '比喻', p: '土地不夠就蓋樓：平房改成雙層樓，住的人一樣多，佔地少很多。' }
      })}</div>`,
    init(el, ctx) {
      const t3 = T3D.mount(U.$(el, '#cf-host'), ctx, { type: 'gaapair', current: true, gateOpacity: 0.45 });
      if (!t3) return;
      U.onSeg(el, 'cf-t', i => t3.setType(['gaapair', 'forksheet', 'cfet'][i]));
    },
    notes: `加碼主題：CFET，互補式場效電晶體。

每一個邏輯閘都需要一對電晶體：一個 n 型、一個 p 型，互相搭配。在環繞式電晶體裡，它們是左右並排的。叉型片在兩者中間插一道絕緣牆，讓它們靠得更近。CFET 更進一步，直接把兩個上下疊起來，目前公開的示範多半是 n 型在上、p 型在下，佔地面積可以省下三到五成；上下層之間的接線還要佔一點空間，所以不是剛好一半。可以旋轉模型看看，紅色電洞在下層、藍色電子在上層流動。

做法有兩種：一種是在同一片晶圓上由下往上一次做完，目前 imec 和各家主要走這條；另一種是先把下層電晶體做好，接合一層空白的薄矽上去，再在這層矽上做上層，上層只能用比較低的溫度做。不管哪一種，上下兩層都要分別摻雜、分別接線，而且通常要搭配背面供電。imec 預估 2030 年代導入。就像土地不夠就蓋樓。上下兩層都要送電，所以 CFET 和剛才的背面供電是一起規劃的。

這些技術什麼時候到位？最後用一張路線圖把它們串起來。`
  });

  /* 10. 總路線圖（台積電版）：每段 [起, 迄, 文字, 列內第幾條, 跳頁 id] */
  const TRACKS = [
    ['製程（台積電）', [[2020, 2022, 'N5', 0, 'timeline'], [2022, 2025, 'N3', 0, 'timeline'], [2025, 2028, 'N2', 0, 'gaaflow'], [2026, 2028, 'N2P', 1], [2027, 2029, 'A16', 2, 'bsx'], [2028, 2029, 'A14', 0, 'timeline'], [2029, 2031, 'A13／A12', 0, 'timeline'], [2031, 2036, '之後（作者推估）', 0], [2022, 2036, 'N5／N4、N3 家族持續量產（上排只標開始量產的年份）', 3]]],
    ['電晶體', [[2020, 2025, '鰭式（N3 是最後一代）', 0, 'struct3d'], [2025, 2032, '環繞式（奈米片）', 0, 'gaaflow'], [2032, 2036, '叉型片／CFET（預估）', 1, 'cfet']]],
    ['微影', [[2020, 2036, '極紫外光 EUV', 0, 'litho3'], [2027, 2036, 'High-NA EUV：Intel 14A 導入（非台積電）；台積電到 A12 仍不用', 1, 'litho5']]],
    ['供電', [[2020, 2036, '正面供電（多數製程）', 0, 'bsx'], [2027, 2036, '背面供電：超級電軌（A16 起）', 1, 'bs4']]],
    ['封裝', [[2020, 2036, 'CoWoS：2026 年 5.5 倍光罩 → 2028 年 14 倍', 0, 'cowcmp'], [2022, 2036, 'SoIC 3D 堆疊／混合鍵合', 1, 'soic'], [2026, 2036, 'CoPoS 方形面板（2026 試產線，據報導）', 2, 'copos'], [2030, 2036, '業界：玻璃基板（預估，和 CoPoS 並行）', 4, 'copos'], [2026, 2036, '共同封裝光學 CPO', 3, 'cpo']]]
  ];
  A({
    id: 'roadmap', part: 3, minutes: 2.6, short: '台積電總路線圖',
    title: '總路線圖：以台積電為例，五條路線同時前進', en: 'Roadmap 2020–2035 (compiled from public TSMC info)',
    thesis: '把今天講過的技術放回時間軸。拖動年份看每一年用什麼；<b>點任一段可以跳回那一頁</b>複習。未來的進步不是靠單一突破，而是製程、電晶體、微影、供電、封裝<b>一起往前走</b>。',
    render: () => `<div class="s-body full" style="grid-template-rows:1fr auto">
      <div class="fig" id="rm-fig"><div class="fig-canvas"><canvas id="rm-cv"></canvas></div></div>
      <div class="controls" id="rm-ctl">${U.range('rm-y', '年份', 2020, 2035, 1, 2026, '')}<div class="card key" style="flex:2"><p id="rm-t" style="font-size:18px;margin:0"></p></div></div></div>`,
    src: '依台積電 2025–2026 技術論壇、法說會與公開報導整理；2027 年後為預估',
    init(el, ctx) {
      const cv = U.$(el, '#rm-cv'), { c, w, h } = U.canvas(cv);
      let Y = 2026, rects = [];
      U.bind(el, 'rm-y', v => {
        Y = v;
        const now = TRACKS.map(([n, segs]) => n + '：' + (segs.filter(s => v >= s[0] && v < s[1]).map(s => s[2]).join('、') || '—')).join('　｜　');
        U.$(el, '#rm-t').textContent = (v > 2026 ? '（預估）' : '') + now;
      }, v => v + (v > 2026 ? '（預估）' : ''));
      cv.addEventListener('click', e => {
        const r = cv.getBoundingClientRect(), sc = r.width / w, x = (e.clientX - r.left) / sc, y = (e.clientY - r.top) / sc;
        const hit = rects.find(q => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h && q.go);
        if (hit) Deck.goId(hit.go);
      });
      cv.style.cursor = 'pointer';
      ctx.raf(() => {
        c.clearRect(0, 0, w, h); rects = [];
        // 各列高度依條數分配：製程 4 條、封裝 5 條，中間三列各 2 條
        const X = U.lin(2020, 2036, 130, w - 14), WT = [1.2, 0.75, 0.75, 0.75, 1.55], unit = (h - 34) / WT.reduce((a, b) => a + b, 0);
        c.fillStyle = '#f2f5f8'; c.fillRect(X(2027), 0, X(2036) - X(2027), h - 20);
        for (let y = 2020; y <= 2035; y++) { c.strokeStyle = '#e3e8ef'; c.beginPath(); c.moveTo(X(y), 0); c.lineTo(X(y), h - 24); c.stroke(); U.txt(c, String(y), X(y), h - 6, { align: 'center', size: 13, color: '#6a7888' }); }
        TRACKS.forEach(([n, segs], r) => {
          const rowH = WT[r] * unit, y0 = WT.slice(0, r).reduce((a, b) => a + b, 0) * unit + 6, lanes = Math.max(...segs.map(s => s[3])) + 1, node = r === 0;
          U.txt(c, n, 12, y0 + rowH / 2, { size: 16, w: 700, color: '#17202b', base: 'middle' });
          segs.forEach(([a, b, s, lane, go]) => {
            const on = Y >= a && Y < b, one = node && lanes === 1, hh = one ? rowH * 0.7 : (rowH - 8) / lanes - 3, yy = one ? y0 + 4 : y0 + 2 + lane * (hh + 3);
            c.fillStyle = on ? (node ? '#b3541e' : '#1f4fb5') : (node ? '#f8e9df' : '#c9d6ee'); U.rrect(c, X(a), yy, X(b) - X(a) - 3, hh, 4); c.fill();
            if (go) { c.strokeStyle = on ? '#fff' : '#7f97c9'; c.lineWidth = 1; c.setLineDash([3, 3]); U.rrect(c, X(a) + 1.5, yy + 1.5, X(b) - X(a) - 6, hh - 3, 3); c.stroke(); c.setLineDash([]); }
            U.txt(c, s + (go ? ' ↗' : ''), X(a) + (node ? (X(b) - X(a)) / 2 : 7), yy + hh / 2, { size: node ? 16 : Math.min(14, hh * 0.62), w: 700, align: node ? 'center' : 'left', color: on ? '#fff' : node ? '#8a4a1e' : '#3e4b5b', base: 'middle' });
            rects.push({ x: X(a), y: yy, w: X(b) - X(a) - 3, h: hh, go });
          });
        });
        c.strokeStyle = 'rgba(179,84,30,.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(X(Y + .5), 0); c.lineTo(X(Y + .5), h - 24); c.stroke();
      });
    },
    notes: `最後用一張總路線圖，把今天講過的技術放回時間軸上，以台積電為例。每一段都有虛線框，點一下可以跳回那一頁複習，問答時很好用。

最上面是製程名稱，標的是開始量產的年份：2020 年 N5、2022 年 N3，N3 是鰭式電晶體的最後一代。舊世代會持續生產很多年，所以製程列最下面那條提醒大家：2026 年 N5／N4、N3 家族還在大量生產，很多 AI 晶片用的就是它們。2025 年第四季 N2 量產，換成環繞式奈米片，2026 年是 N2 大量生產的一年，下半年加入 N2P；A16 依 2026 年技術論壇的最新路線圖在 2027 年，開始用背面供電；之後是 2028 年 A14、2029 年 A13 和 A12。A 是埃，16 埃就是 1.6 奈米級，再提醒一次，這些是世代代號，不是實際尺寸。

往下四條：電晶體從鰭式到環繞式，叉型片和 CFET 預估在 2030 年代；微影一直用 EUV，High-NA EUV 由 Intel 在 14A 導入，這條是 Intel 的、不是台積電的，台積電表示到 A12 都還不需要；供電從正面加上背面，台積電叫超級電軌；封裝方面，CoWoS 今年做到 5.5 倍光罩大小、2028 年目標 14 倍，SoIC 用混合鍵合把晶片疊起來，方形面板 CoPoS 是台積電的方向，玻璃基板是業界另一條路，兩者會並行，共同封裝光學也開始量產。

拖動年份看每一年的組合。重點是：未來的進步不是靠某一個神奇突破，而是這幾條路線同時往前走。`
  });

  /* 11. 總結 */
  A({
    id: 'summary', part: 3, minutes: 1.6, short: '總結：三個關鍵趨勢',
    title: '總結：記住三個趨勢', en: 'Key Takeaways',
    thesis: '電晶體從平面走向立體，製程從大刀闊斧走向一次一層原子，進步從「縮小」走向「系統整合」。第 12 頁的三件大事各是一個代表：<b>換結構 → 趨勢 1、換更細的光 → 趨勢 2、電線搬到背面 → 趨勢 3</b>。',
    render: () => `<div class="s-body three">
      ${[
        ['1', '結構：越包越緊、越疊越高', '平面 → 鰭式 → 環繞式 → CFET。為了關住電子，閘極從壓住變成包住，再往上疊。', 'gate', 'gaatem', [['struct3d', '結構演進 3D'], ['gatectl', '包得越緊漏電越少'], ['gaaflow', '環繞式怎麼做'], ['cfet', 'CFET']]],
        ['2', '製程：精準到一層原子，也要量得到', 'EUV、原子層沉積、原子層蝕刻、磊晶；每一步靠量測和檢測把關、回饋機台，良率才一格一格爬上去。', 'onion', 'atoms', [['litho3', 'EUV 光源'], ['depo2', 'ALD'], ['etch4', 'ALE'], ['eyes', '量測與檢測'], ['ocdb', 'OCD 對答案'], ['yield', '良率學習']]],
        ['3', '系統：不只靠縮小', '先進封裝、背面供電。從整個系統下手：拆小晶片保良率、HBM 貼近運算晶片、光搬進封裝、背面供電走捷徑。', 'lego', 'die', [['pkg0', '為什麼要封裝'], ['pkg', 'AI 晶片拆解'], ['pkg3', '混合鍵合'], ['cpo', '光進封裝'], ['bs2', '背面供電']]]
      ].map(([n, t, d, ic, img, links]) => `<div class="fig" style="gap:14px"><div style="display:flex;gap:14px;align-items:center"><div class="analogy" style="padding:0;border:0;background:none;grid-template-columns:64px"><div class="ic">${U.icon(ic)}</div></div><div class="s-eyebrow" style="font-size:18px">趨勢 ${n}</div></div><div class="bigword">${t}</div><p style="font-size:21px;margin:0;line-height:1.55">${d}</p>
        <div style="height:200px;flex:none;background:#1b2430;border-radius:4px;overflow:hidden"><img src="${CREDITS[img].f}" alt="" style="display:block;width:100%;height:100%;object-fit:contain"></div>
        <div><div class="gloss" style="margin-bottom:6px">回頭看（點擊跳頁）</div><div style="display:flex;flex-wrap:wrap;gap:8px">${links.map(([id, l]) => `<button class="btn" type="button" data-go="${id}">${l}</button>`).join('')}</div></div></div>`).join('')}
    </div>
    <div class="card key" style="margin-top:16px"><p style="margin:0;font-size:21px">一句話帶回家：<b>晶片的進步，是無數個「原子等級的精準」疊加起來的結果。</b></p></div>`,
    init(el) { U.$$(el, '[data-go]').forEach(b => b.onclick = () => Deck.goId(b.dataset.go)); },
    notes: `最後總結三個趨勢。還記得第 12 頁要大家先記住的三件大事嗎？換結構是趨勢 1 的代表，換更細的光是趨勢 2 的代表，把電線搬到背面是趨勢 3 的代表。每張卡片下面的按鈕可以跳回相關頁面，問答時很方便。

第一，結構：為了關住電子，閘極從壓住通道變成包住通道，電晶體從平面變成鰭式、環繞式，未來還會上下疊成 CFET。卡片上的照片是一顆真實環繞式電晶體的電子顯微鏡剖面，三片奈米片被閘極包住。

第二，製程：每一步都要精準到一層原子。EUV、原子層沉積、原子層蝕刻、磊晶，這些技術讓我們能做出幾奈米的結構。但做得出來還不夠，還要量得到：量測和檢測每天盯著上千道步驟，數字一偏就回饋給機台，再配合第十章的良率學習，把缺陷一個一個抓出來，良率才一格一格爬上去。這也是在座很多人未來的工作。

第三，系統：進步不再只靠縮小。先進封裝把好幾顆晶片組成一個系統：拆成小晶片保住良率，HBM 貼近運算晶片解決搬資料；疊起來之後，熱和晶片之間的傳輸是下一個戰場，成千上萬顆 GPU 要互傳，光開始搬進封裝裡；背面供電重新設計了送電的路。

一句話帶回家：晶片的進步，是無數個原子等級的精準疊加起來的結果。`
  });
})();
