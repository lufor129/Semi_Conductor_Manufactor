/* 第三部分新增：SoIC（混合鍵合後）；頁序在 index.html 用 Deck.move 調整 */
(function () {
  const A = Deck.add.bind(Deck);
  const EP = '第三部分 · ① 先進封裝';

  /* ---------- SoIC：台積電的 3D 堆疊（① 回答 3DIC 開頭的快取問題：3D V-Cache ② 三代產品：疊什麼在什麼上）
     接點密度與間距路線在混合鍵合那頁（pkg3）講，這裡不重複 ---------- */
  const GEN = [
    { n: '2022 3D V-Cache', y: '2022　AMD 3D V-Cache', s: '快取 疊在 CPU 上', node: '7 奈米 疊 7 奈米', d: '最早量產的 SoIC 產品之一：64 MB 快取晶片疊在 CPU 上，L3 從 32 MB 變 96 MB。疊的是快取，最好做的一步。' },
    { n: '2023 MI300', y: '2023　AMD MI300', s: '運算 疊在 I/O 晶片上', node: '5 奈米 疊 6 奈米，再放上 CoWoS', d: '8 顆運算晶片（5 奈米）疊在 4 顆 I/O 晶片（6 奈米）上，整組再放上 CoWoS：3D 和 2.5D 一起用。一顆封裝約二十顆晶片，每顆疊上去前都要先測是好的（KGD）。', go: 'x3d' },
    { n: '2029 A14 疊 A14', y: '2029　A14 疊 A14（規劃）', s: '最先進 疊 最先進', node: '接點密度是 N2 疊 N2 的 1.8 倍', d: '台積電規劃：兩顆最先進的 A14 邏輯晶片直接疊。不再只是快取或 I/O，而是運算疊運算，對準和散熱都更難。' }
  ];
  function soGen(c, w, h, sel, t) {
    const cw = (w - 20) / 3, base = h - 150, u = U.clamp((base - 90) / 100, 1, 2.6); // u：高度放大倍數
    const hbLine = (x, y, wd) => { c.fillStyle = 'rgba(201,121,59,.35)'; c.fillRect(x, y - 2, wd, 4); for (let q = 4; q < wd - 2; q += 5) { c.fillStyle = '#c9793b'; c.fillRect(x + q, y - 2, 2.4, 4); } };
    const blk = (x, y, wd, ht, col, lab, lc) => { c.fillStyle = col; c.fillRect(x, y, wd, ht); c.strokeStyle = 'rgba(20,30,45,.35)'; c.lineWidth = 1; c.strokeRect(x, y, wd, ht); if (lab) U.txt(c, lab, x + wd / 2, y + ht / 2 + 5, { align: 'center', size: 13, w: 700, color: lc || '#17202b' }); };
    GEN.forEach((g, i) => {
      const x0 = 10 + i * cw, iw = cw - 34, cx = x0 + cw / 2, on = i === sel;
      c.save(); c.globalAlpha = on ? 1 : .5;
      if (on) { c.fillStyle = '#eef3fb'; c.strokeStyle = '#1f4fb5'; c.lineWidth = 2; U.rrect(c, x0 + 4, 8, cw - 8, h - 58, 8); c.fill(); c.stroke(); }
      U.txt(c, g.y, cx, 36, { align: 'center', size: 15, w: 700, color: '#17202b' });
      const L = cx - iw / 2;
      if (i === 0) {
        blk(L, base - 40 * u, iw, 40 * u, '#9fb5e3', 'CPU（核心＋32 MB 快取）');
        blk(L + iw * 0.05, base - 72 * u, iw * 0.25, 30 * u, '#c9ced6'); blk(L + iw * 0.7, base - 72 * u, iw * 0.25, 30 * u, '#c9ced6');
        blk(L + iw * 0.3, base - 72 * u, iw * 0.4, 30 * u, '#f2cf8f', '64 MB 快取');
        hbLine(L + iw * 0.05, base - 41 * u, iw * 0.9);
        U.txt(c, '兩側是補平用的矽', cx, base - 84 * u, { align: 'center', size: 12, color: '#6a7888' });
      } else if (i === 1) {
        blk(L, base - 16 * u, iw, 16 * u, '#a9bcd0', '矽中介層');
        [0, 1].forEach(k => { const hx = k ? L + iw * 0.82 : L, hw = iw * 0.18; for (let q = 0; q < 6; q++) blk(hx + 2, base - 16 * u - (q + 1) * 10 * u, hw - 4, 10 * u, q % 2 ? '#e6bd70' : '#f2cf8f'); });
        U.txt(c, 'HBM', L + iw * 0.09, base - 84 * u, { align: 'center', size: 12.5, w: 700, color: '#8a5a12' }); U.txt(c, 'HBM', L + iw * 0.91, base - 84 * u, { align: 'center', size: 12.5, w: 700, color: '#8a5a12' });
        blk(L + iw * 0.22, base - 42 * u, iw * 0.56, 24 * u, '#b7c3d6', 'I/O 晶片');
        blk(L + iw * 0.24, base - 70 * u, iw * 0.25, 26 * u, '#1f4fb5', '運算', '#fff'); blk(L + iw * 0.51, base - 70 * u, iw * 0.25, 26 * u, '#1f4fb5', '運算', '#fff');
        hbLine(L + iw * 0.24, base - 43 * u, iw * 0.52);
        U.tag(c, '3D', L + iw * 0.5, base - 92 * u, { align: 'center', size: 13, color: '#b3541e' }); U.tag(c, '2.5D', L + iw * 0.5, base + 20, { align: 'center', size: 13, color: '#1f4fb5' });
      } else {
        blk(L + iw * 0.1, base - 40 * u, iw * 0.8, 40 * u, '#1f4fb5', 'A14 邏輯', '#fff');
        blk(L + iw * 0.1, base - 82 * u, iw * 0.8, 40 * u, '#1f4fb5', 'A14 邏輯', '#fff');
        hbLine(L + iw * 0.1, base - 41 * u, iw * 0.8);
      }
      // 接合面上的資料流
      const yy = i === 1 ? base - 43 * u : base - 41 * u, n = 6;
      for (let q = 0; q < n; q++) { const f = (t * 0.8 + q / n) % 1, xx = (i === 1 ? L + iw * 0.27 : L + iw * 0.15) + q * (i === 1 ? iw * 0.46 : iw * 0.7) / (n - 1); U.dot(c, xx, yy - 10 * u + 20 * u * f, 3, '#e8590c'); }
      U.txt(c, g.s, cx, base + 52, { align: 'center', size: 16, w: 700, color: on ? '#1f4fb5' : '#17202b' });
      U.txt(c, g.node, cx, base + 74, { align: 'center', size: 13, color: '#3e4b5b' });
      c.restore();
    });
    const ay = h - 22; c.strokeStyle = '#b3541e'; c.lineWidth = 2; U.arrow(c, 40, ay, w - 40, ay, '#b3541e', 2);
    U.tag(c, '疊的東西越來越「核心」：快取 → 運算 → 兩顆最先進的邏輯', w / 2, ay - 2, { align: 'center', size: 14, color: '#b3541e' });
  }
  A({
    id: 'soic', part: 3, minutes: 3.5, short: 'SoIC：台積電的 3D 堆疊', eyebrow: EP, badge: '新技術', map: { set: '3d', at: 'soic' },
    title: 'SoIC 系統整合晶片：晶片直接疊晶片', en: 'System on Integrated Chips',
    thesis: 'SoIC（System on Integrated Chips，系統整合晶片）是台積電把<b>混合鍵合做成產品</b>的 3D 堆疊平台。① 回答 3DIC 開頭的問題：快取不縮又想加大，就<b>另外做一片疊上來，快取變 3 倍</b>；② 看三代產品：<b>快取疊 CPU → 運算疊 I/O → 最先進疊最先進</b>。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('so-t', ['① 快取疊上去：3D V-Cache', '② 三代產品：疊什麼在什麼上'], 0)}</div>
        <div id="so-p0" style="display:flex;flex-direction:column;flex:1;min-height:0">${U.figHTML('so-vc', '上：AMD 3D V-Cache 結構（自繪示意圖）　下：CPU 和快取之間的路', '')}</div>
        <div id="so-p1" hidden style="display:flex;flex-direction:column;flex:1;min-height:0">${U.figHTML('so-cv', '三代 SoIC 產品（示意，點圖或按下面按鈕）', '示意')}<div class="controls">${U.seg('so-g', GEN.map(x => x.n), 1)}</div></div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="so-h"></h4><div class="bigword" id="so-b"></div><p id="so-tx" style="font-size:16px;margin:4px 0 6px"></p><button class="btn primary" id="so-go" type="button" hidden></button></div>`,
        meas: '量產時每一片都要量：<b>上下對準偏多少、哪裡有空洞</b>，畫成整片的地圖，回饋給接合機台修下一批（像第九章的 APC）',
        analogy: { icon: 'stairs', t: '比喻', p: '兩棟樓之間只搭幾座天橋（微凸塊），改成上下兩層樓、每隔幾步就有一個樓梯口（SoIC）。' }
      })}</div>`,
    init(el, ctx) {
      let tab = 0, g = 1, vc = null, pc = null;
      const H = U.$(el, '#so-h'), B = U.$(el, '#so-b'), TX = U.$(el, '#so-tx'), GO = U.$(el, '#so-go');
      const say = () => {
        GO.hidden = true;
        if (tab === 0) { H.textContent = '3DIC 開頭留的問題：快取不縮，又想加大'; B.textContent = '另外做一片，疊上來：32 → 96 MB'; TX.innerHTML = 'CPU 每算一步都要跟<b>快取</b>拿資料；快取不夠，就得去更遠、更慢的記憶體拿，核心再快也在空等。3D V-Cache 用 SoIC 把 64 MB 快取疊在 CPU 上：上下只隔幾微米、頻寬約 2 TB/s。AMD 宣稱 5800X3D 遊戲平均比 5900X 快約 15%。'; }
        else { const x = GEN[g], to = x.go ? Deck.slides.findIndex(s => s.id === x.go) : -1; H.textContent = x.y; B.textContent = x.s; TX.textContent = x.d; if (to >= 0) { GO.hidden = false; GO.textContent = `→ 回到「3D 拆開看」（第 ${to + 1} 頁）`; GO.onclick = () => Deck.goId(x.go); } }
      };
      U.onSeg(el, 'so-t', i => {
        tab = i; U.$(el, '#so-p0').hidden = i !== 0; U.$(el, '#so-p1').hidden = i !== 1;
        if (i === 0 && !vc) vc = U.canvas(U.$(el, '#so-vc'));
        if (i === 1 && !pc) { const cv = U.$(el, '#so-cv'); pc = U.canvas(cv); cv.style.cursor = 'pointer'; cv.addEventListener('click', e => { const r = cv.getBoundingClientRect(); seg.set(U.clamp(Math.floor((e.clientX - r.left) / r.width * 3), 0, 2)); }); }
        say();
      });
      const seg = U.onSeg(el, 'so-g', i => { g = i; say(); });
      ctx.raf((dt, t) => { if (tab === 1 && pc) { pc.c.clearRect(0, 0, pc.w, pc.h); soGen(pc.c, pc.w, pc.h, g, t); } });
      // ① AMD 3D V-Cache：自繪結構剖面（依公開資料）＋「去遠方記憶體 vs 疊上去」
      ctx.raf((dt, t) => {
        if (tab !== 0 || !vc) return;
        const { c, w, h } = vc; c.clearRect(0, 0, w, h);
        const iw = w * 0.72, ih = iw * 455 / 1000, ix = 4, iy = 14;
        // 剖面示意：下層 CPU 晶片（核心＋原本的 L3），上層正中間疊 64 MB 快取晶片，兩側墊結構矽；中間是混合鍵合，矽穿孔把上下接通
        c.fillStyle = '#f2f5f8'; c.fillRect(ix, iy, iw, ih);
        const x0 = ix + iw * 0.04, x1 = ix + iw * 0.96, by0 = iy + ih * 0.58, by1 = iy + ih * 0.86, ty0 = iy + ih * 0.22, l3a = ix + iw * 0.36, l3b = ix + iw * 0.7;
        c.fillStyle = '#c9d3df'; c.fillRect(x0, by0, x1 - x0, by1 - by0);
        c.fillStyle = '#9fb5e3'; c.fillRect(x0 + 6, by0 + 6, l3a - x0 - 10, by1 - by0 - 12); c.fillRect(l3b + 4, by0 + 6, x1 - l3b - 10, by1 - by0 - 12);
        c.fillStyle = '#7fa6e8'; c.fillRect(l3a, by0 + 6, l3b - l3a, by1 - by0 - 12);
        c.fillStyle = '#e3e7ec'; c.fillRect(x0, ty0, l3a - x0 - 4, by0 - ty0 - 4); c.fillRect(l3b + 4, ty0, x1 - l3b - 4, by0 - ty0 - 4);
        c.fillStyle = '#e8a05a'; c.fillRect(l3a, ty0, l3b - l3a, by0 - ty0 - 4);
        c.strokeStyle = '#b3541e'; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(x0, by0 - 2); c.lineTo(x1, by0 - 2); c.stroke(); c.setLineDash([]);
        for (let q = 0; q < 9; q++) { const xx = l3a + 12 + q * (l3b - l3a - 24) / 8; c.fillStyle = '#d08a1e'; c.fillRect(xx - 2, by0, 4, by1 - by0 - 10); }
        c.fillStyle = '#8a95a3'; c.fillRect(x0 - 10, by1, x1 - x0 + 20, ih * 0.08);
        U.tag(c, '疊上去的 64 MB 快取晶片', (l3a + l3b) / 2, ty0 + (by0 - ty0) / 2 + 5, { align: 'center', size: 14, color: '#b3261e' });
        U.tag(c, '結構矽（墊高、散熱）', (x0 + l3a) / 2, ty0 + (by0 - ty0) / 2 + 5, { align: 'center', size: 13, color: '#3e4b5b' });
        U.tag(c, 'CPU 核心', (x0 + l3a) / 2, (by0 + by1) / 2 + 5, { align: 'center', size: 14, color: '#1f4fb5' });
        U.tag(c, 'CPU 原本的 32 MB 快取', (l3a + l3b) / 2, by1 + 22, { align: 'center', size: 14, color: '#1f4fb5' });
        U.tag(c, '矽穿孔（上下接通）', l3b + 10, (by0 + by1) / 2 + 5, { size: 13, color: '#a8660a' });
        U.tag(c, '混合鍵合（銅對銅）', x1, by0 - 10, { align: 'right', size: 13, color: '#b3541e' });
        U.txt(c, '示意圖（自繪，依 AMD 公開資料；比例不準）', ix, iy + ih + 22, { size: 11, color: '#6a7888' });
        // 右上：L3 容量
        const qx = ix + iw + 26, qw = w - qx - 14;
        U.txt(c, 'L3 快取容量', qx, iy + 30, { size: 15, w: 700, color: '#17202b' });
        [['一般版', 32, '#9aa1a9'], ['X3D', 96, '#c9793b']].forEach(([n, v, col], q) => { const yy = iy + 46 + q * 40; U.txt(c, n, qx, yy + 18, { size: 14, color: '#3e4b5b' }); c.fillStyle = col; c.fillRect(qx + 60, yy, (qw - 120) * v / 96, 26); U.txt(c, v + ' MB', qx + 66 + (qw - 120) * v / 96, yy + 19, { size: 14, w: 700, color: '#17202b' }); });
        U.txt(c, '變 3 倍', qx + qw - 6, iy + 150, { align: 'right', size: 20, w: 700, color: '#b3541e' });
        // 下排：兩種情況
        const by = iy + ih + 60, half = (w - 50) / 2, flowDot = (x0, y0, x1, y1, n, sp, col) => { for (let q = 0; q < n; q++) { const f = (t * sp + q / n) % 1; U.dot(c, U.lerp(x0, x1, f), U.lerp(y0, y1, f), 3.2, col); } };
        let rx = 16, rw = half;
        U.txt(c, '快取不夠：要去遠方的記憶體拿', rx, by, { size: 16, w: 700, color: '#b3261e' });
        U.box(c, 'si', rx, by + 16, rw * 0.36, 62); U.txt(c, 'CPU', rx + rw * 0.18, by + 53, { align: 'center', size: 15, w: 700, color: '#17202b' });
        c.fillStyle = '#c9ced6'; c.fillRect(rx + rw * 0.64, by + 16, rw * 0.36, 62); U.txt(c, '記憶體（遠）', rx + rw * 0.82, by + 53, { align: 'center', size: 14, w: 700, color: '#17202b' });
        c.strokeStyle = '#b3261e'; c.lineWidth = 3; c.beginPath(); c.moveTo(rx + rw * 0.36, by + 47); c.lineTo(rx + rw * 0.64, by + 47); c.stroke();
        flowDot(rx + rw * 0.64, by + 47, rx + rw * 0.36, by + 47, 3, 0.25, '#b3261e');
        U.txt(c, '路長、慢 → 核心在空等（瓶頸）', rx + rw / 2, by + 104, { align: 'center', size: 15, color: '#b3261e' });
        rx = 34 + half;
        U.txt(c, '3D V-Cache：快取直接疊在上面（SoIC）', rx, by, { size: 16, w: 700, color: '#1f7a4d' });
        const bx = rx + rw * 0.1, bw = rw * 0.8;
        U.box(c, 'cu', bx + bw * 0.2, by + 16, bw * 0.6, 30); U.txt(c, '64 MB 快取', bx + bw / 2, by + 36, { align: 'center', size: 14, w: 700, color: '#fff' });
        U.box(c, 'si', bx, by + 52, bw, 40); U.txt(c, 'CPU（本身 32 MB 快取）', bx + bw / 2, by + 78, { align: 'center', size: 14, w: 700, color: '#17202b' });
        for (let q = 0; q < 14; q++) { const x = bx + bw * 0.22 + q * bw * 0.56 / 13; c.fillStyle = '#c9793b'; c.fillRect(x - 1.5, by + 46, 3, 6); flowDot(x, by + 46, x, by + 54, 1, 1.5 + (q % 3) * 0.2, '#1f7a4d'); }
        U.txt(c, '上下只隔幾微米、頻寬約 2 TB/s', rx + rw / 2, by + 118, { align: 'center', size: 15, color: '#1f7a4d' });
      });
    },
    notes: `【可略】時間緊時，第二個分頁（三代產品）只講一句：疊的東西越來越核心，MI300 就是前面拆開看的那一顆。

上一頁講了混合鍵合怎麼做，這一頁看台積電把它做成的產品：SoIC，全名是 System on Integrated Chips，系統整合晶片。兩個分頁。

第一個分頁，回答 3DIC 開頭留的問題：快取不再縮小，又想加大三倍，全做在同一顆又大又貴，怎麼辦？答案是另外做一片快取，疊上來。最有名的例子是 AMD 的 3D V-Cache。先講為什麼 CPU 需要大快取：CPU 每算一步，都要跟快取拿資料；快取就是放在 CPU 旁邊、最快的小倉庫。快取不夠大，資料就得去更遠、更慢的記憶體拿，中間那條路就成了瓶頸，核心再快也只能空等。

上面是依 AMD 公開資料畫的剖面示意：底下是 CPU 晶片，兩側是 CPU 核心、中間是原本的 32 MB 快取；上面橘色那一片，就是用 SoIC 疊上去的 64 MB 快取晶片，剛好蓋在原本的快取正上方，兩側墊上結構矽讓表面一樣高、幫忙散熱；上下靠矽穿孔和混合鍵合接通。下面比一比：快取不夠時要去遠方的記憶體拿，路長又慢；疊上去之後，上下只隔幾微米、頻寬大約每秒 2 TB，L3 快取從 32 MB 變成 96 MB，變 3 倍，晶片面積卻不用變大。AMD 宣稱 5800X3D 玩遊戲平均比 5900X 快大約 15%。這張圖是第一代 Zen 3 的結構；最新一代把快取改放在 CPU 下面，原理一樣。這就是 SoIC 最直接的好處：把最常用的資料，放在離 CPU 最近的地方。

第二個分頁，三代產品，看疊的是什麼。按下面三個按鈕，或直接點圖。2022 年 3D V-Cache：快取疊在 CPU 上，疊的是快取，最好做的一步。2023 年 AMD MI300：8 顆運算晶片疊在 4 顆 I/O 晶片上，整組再放上 CoWoS，3D 和 2.5D 一起用；就是前面「3D 拆開看」那一顆，按右邊的按鈕可以跳回去。在 2.5D 拆開看那頁的廚房比喻裡，疊上去的晶片就是主廚頭頂的層架。一顆 MI300 封裝裡有二十顆左右的晶片，一顆壞就整顆報廢，所以每顆疊上去前都要先測、確認是好晶片，就是這一章第一頁講過的 Known Good Die。台積電規劃 2029 年做 A14 疊 A14：兩顆最先進的邏輯晶片直接疊，接點密度是 N2 疊 N2 的 1.8 倍。疊的東西越來越核心：快取、運算，到兩顆最先進的邏輯；對準和散熱也越來越難。

右邊的「這裡要量什麼」：量產時每一片都要量上下對準偏多少、哪裡有空洞，畫成整片的地圖回饋給接合機台，就像第九章的 APC。

怎麼疊看到這裡。右上角的小地圖走到右半邊：疊起來要付出什麼。先看熱，再看設計與測試，最後一頁小結；熱和設計測試這兩頁時間緊可以略過，但各有一句必講，小結也要講。`
  });
})();
