/* 第三部分 ① 先進封裝：3D 段（頁序在 index.html 用 Deck.move 調整）
   〔HBM 專題在 p3-hbm.js〕→ 3DIC：為什麼連運算晶片也要疊（why3d，3DIC 開頭）→ 3D 拆開看（x3d，全貌頁，各頁「⌂」回來）
   →〔混合鍵合 pkg3 在 p3-future.js、SoIC 在 p3-new.js〕→ 熱：為什麼熱＋怎麼解（therm3d，可略）→ 設計與測試（dt3d，可略）→ 3D 小結（wrap3d，必講）
   3D 小地圖的站點清單也在這裡註冊：頁面用 map: { set: '3d', at: 站 key } 指定亮哪一站
   x3d 的 3D 模型在 js/widgets/pkg3d.js */
(function () {
  const A = Deck.add.bind(Deck);
  const EP = '第三部分 · ① 先進封裝';

  Deck.MAPS['3d'] = {
    label: '3D 這一段的路線',
    items: [['hbm', 'HBM'], '3DIC', ['why', '為什麼往上'], ['x3d', '拆開看'], ['hb', '混合鍵合'], ['soic', 'SoIC'], '疊了的代價', ['heat', '熱'], ['dt', '設計與測試'], ['wrap', '小結']]
  };

  /* ---------- 為什麼連運算晶片也要疊：三個理由 ---------- */
  const NEED = [
    { n: '1. 快取不再縮小', h: '理由 1', t: '快取不再縮小' },
    { n: '2. 拆開，各用各的製程', h: '理由 2', t: '拆開，各用最適合的製程' },
    { n: '3. 拆開後要接得夠近', h: '理由 3', t: '拆開後，要接得夠近' }
  ];
  // 每傳一個位元的耗電，只算路上的介面（量級示意）：[路, 距離, pJ/bit, 顏色]
  const PATH = [['走電路板（出封裝）', '幾公分', 5, '#b3261e'], ['並排走中介層（2.5D）', '幾毫米', 0.3, '#e8590c'], ['上下疊（3D）', '幾微米', 0.05, '#1f7a4d']];
  const CACHE = [
    { n: '① 換到新製程', h: '邏輯縮了，快取沒縮', d: '台積電公布：N3E 對 N5，邏輯密度約 1.6 倍，SRAM 約 1.0 倍。一半邏輯、一半快取的晶片，換新製程只縮到約 81%，快取反而佔了六成，而新製程每平方毫米最貴。' },
    { n: '② 快取想加大', h: '全部做在同一顆？', d: 'AI 和高階 CPU 想要更多快取。快取不會縮，加大三倍，整顆晶片就變兩倍多大，全部用最貴的製程做，良率也跟著掉。怎麼辦？答案留到 SoIC 那頁。' }
  ];
  // 理由 2：一顆晶片裡三種電路（N5 時面積 100），換到 N3E 各縮多少（台積電公布：邏輯約 1.6 倍、SRAM 約 1.0 倍、類比約 1.1 倍）
  const BLK = [['運算邏輯', 40, 1.6, '#9fb5e3'], ['快取（SRAM）', 35, 1.0, '#f2cf8f'], ['I/O 與類比', 25, 1.1, '#b9c7a8']];
  const SPLIT = [
    { n: '一顆全做（最新製程）', h: '一顆全做', d: '三種電路都用最新、最貴的製程：只有邏輯縮得動，快取和 I/O 幾乎沒縮，卻付一樣的價錢；整顆又大，良率也低（第十章良率那頁）。按「拆開」看看。' },
    { n: '拆開：各用各的製程', h: '拆成兩顆', d: '只有運算邏輯用最新製程；快取和 I/O 改用成熟、便宜、良率好的製程另外做。例：AMD MI300 的運算晶片用 5 奈米，I/O 和快取晶片用 6 奈米。可是拆開之後要接回來：看理由 3。' }
  ];
  const sigRow = (y, v, f, b) => `<div style="display:flex;align-items:center;gap:8px;font-size:15px;margin-top:4px"><span style="width:3em;color:var(--ink-3)">${y}</span><i style="display:block;height:12px;width:${f}%;background:${b ? 'var(--accent)' : 'var(--accent-soft)'};border:1px solid var(--accent)"></i><b style="white-space:nowrap">${v}</b></div>`;
  A({
    id: 'why3d', part: 3, minutes: 3, short: '為什麼連運算晶片也要疊（3DIC 開頭）', eyebrow: EP, map: { set: '3d', at: 'why' },
    title: '為什麼連運算晶片也要疊？三個理由', en: 'Why Stack Logic Chips',
    thesis: 'HBM 是記憶體疊記憶體；3DIC 要把<b>運算晶片、快取</b>也上下疊起來。三個理由：<b>快取不再縮小、拆開才能各用最適合的製程、拆開後要接得夠近</b>。2.5D 並排已經越鋪越大，三個理由都指向往上疊。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('w3-m', NEED.map(x => x.n), 0)}</div>${U.figHTML('w3-cv', '', '示意')}
        <div class="controls" id="w3-c0">${U.seg('w3-s', CACHE.map(x => x.n), 0)}</div>
        <div class="controls" id="w3-c1" hidden>${U.seg('w3-p', SPLIT.map(x => x.n), 0)}</div>
        <div class="controls" id="w3-c2" hidden>${U.range('w3-b', '每秒要搬多少資料', 1, 8, 0.5, 1, ' TB/s')}</div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="w3-h"></h4><div class="bigword" id="w3-t"></div><p id="w3-d" style="font-size:16.5px;margin:4px 0 0"></p></div>`,
        extra: `<div class="card"><h4>業界訊號：台積電 SoIC 產能（據報導）</h4>${sigRow('2024', '每月約 4–5 千片', 32)}${sigRow('2025', '約 1 萬片', 67)}${sigRow('2026', '約 1–1.5 萬片（規劃）', 100, 1)}<p style="font-size:13.5px;color:var(--ink-3);margin-top:6px">SoIC 是台積電的 3D 堆疊平台，後面會講；數字是媒體引述供應鏈的估計</p></div>`,
        meas: '拆開再接回來，<b>接點</b>就成了新的量測對象：<b>對準、空洞、銅墊凹陷</b>（後面每一頁右邊都有這張卡）',
        analogy: { icon: 'stack', t: '比喻', p: '像公司大樓：最貴的樓層給研發（運算，用最新製程），倉庫和收發室（快取、I/O）放便宜的樓層，上下坐電梯直通，比兩棟樓之間跑來跑去快。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#w3-cv'));
      const ft = U.$(el, '#w3-cv').closest('.fig').querySelector('.fig-title span');
      let m = 0, bw = 1, cs = 0, sp = 0, p = 1;
      const H = U.$(el, '#w3-h'), T = U.$(el, '#w3-t'), D = U.$(el, '#w3-d');
      U.onSeg(el, 'w3-m', i => {
        m = i; p = 0; ['w3-c0', 'w3-c1', 'w3-c2'].forEach((id, k) => U.$(el, '#' + id).hidden = k !== i);
        H.textContent = NEED[i].h + '　' + NEED[i].t;
        ft.textContent = ['同樣的電路，換到新製程（面積以 N5 晶片＝100 計）', '一顆晶片裡三種電路：換到新製程各縮多少', '拆開的晶片接回來：同一筆資料走三條路，路上要用多少電'][i];
      });
      U.onSeg(el, 'w3-s', i => { cs = i; p = 0; });
      U.onSeg(el, 'w3-p', i => { sp = i; p = 0; });
      U.bind(el, 'w3-b', v => { bw = v; }, v => `${v} TB/s${v >= 8 ? '（約 B200 和 HBM 之間的頻寬）' : ''}`);
      const fw = v => v >= 10 ? Math.round(v) : v.toFixed(1);
      ctx.raf((dt, t) => {
        p = Math.min(1, p + dt / 1.2); const e = U.ease(p);
        c.clearRect(0, 0, w, h);
        if (m === 0) {
          // 快取：同樣的電路換到新製程，邏輯縮、SRAM 不縮；② 快取加大三倍全做在同一顆
          const X = 120, u = Math.min((w - X - 200) / 181, 4.2), bh = Math.min(78, h * 0.15), y1 = 50, y2 = y1 + bh + bh + 70;
          const bar = (x, y, wid, col, lab, sub) => { if (wid <= 0) return; c.fillStyle = col; c.fillRect(x, y, wid, bh); c.strokeStyle = 'rgba(20,30,45,.35)'; c.strokeRect(x, y, wid, bh); U.txt(c, lab, x + wid / 2, y + bh / 2 + 2, { align: 'center', size: 15, w: 700, color: '#17202b' }); if (sub) U.txt(c, sub, x + wid / 2, y + bh / 2 + 20, { align: 'center', size: 12.5, color: '#3e4b5b' }); };
          U.txt(c, 'N5', X - 16, y1 + bh / 2 + 6, { align: 'right', size: 18, w: 700, color: '#17202b' });
          bar(X, y1, 50 * u, '#9fb5e3', '邏輯 50'); bar(X + 50 * u, y1, 50 * u, '#f2cf8f', '快取（SRAM）50');
          U.txt(c, '一半邏輯、一半快取', X + 100 * u + 12, y1 + bh / 2 + 6, { size: 14, color: '#3e4b5b' });
          U.txt(c, 'N3E', X - 16, y2 + bh / 2 + 6, { align: 'right', size: 18, w: 700, color: '#17202b' });
          const lg = cs === 0 ? U.lerp(50, 31, e) : 31, sr = cs === 1 ? U.lerp(50, 150, e) : 50;
          bar(X, y2, lg * u, '#9fb5e3', '邏輯 31', '縮 1.6 倍 ✓'); bar(X + lg * u, y2, sr * u, '#f2cf8f', cs === 1 ? '快取 ×3 ＝ 150' : '快取 50', cs === 1 ? '全部用最貴的製程' : '1.0 倍，幾乎沒縮 ✗');
          const tot = lg + sr;
          U.txt(c, cs === 1 ? `整顆 ${Math.round(tot)}：約 ${(tot / 81).toFixed(1)} 倍大 ✗` : `整顆 ${Math.round(tot)}：只縮到 ${Math.round(tot)}%`, X + tot * u + 12, y2 + bh / 2 + 6, { size: 15, w: 700, color: cs === 1 ? '#b3261e' : '#3e4b5b' });
          U.arrow(c, X - 40, y1 + bh + 8, X - 40, y2 - 8, '#9aa8b8', 2);
          if (cs === 1) { // 不揭曉答案：只留一個問號，SoIC 那頁再看
            const qy = y2 + bh + 40; c.save(); c.globalAlpha = e; c.setLineDash([6, 5]); c.strokeStyle = '#1f7a4d'; c.lineWidth = 2; U.rrect(c, X, qy, 330, 54, 8); c.stroke(); c.restore();
            U.txt(c, '？ 能不能不要全做在同一顆', X + 16, qy + 24, { size: 16, w: 700, color: '#1f7a4d' }); U.txt(c, '→ 理由 2；最後的答案在 SoIC 那頁', X + 16, qy + 44, { size: 13.5, color: '#3e4b5b' });
          }
          U.txt(c, '台積電公布：N3E 對 N5，邏輯密度約 1.6 倍、SRAM 約 1.0 倍（面積以 N5 晶片＝100 計）', w / 2, h - 12, { align: 'center', size: 13.5, color: '#6a7888' });
          T.textContent = CACHE[cs].h; D.textContent = CACHE[cs].d;
        } else if (m === 1) {
          // 拆開：一顆三種電路 → 邏輯留在最新製程，快取＋I/O 移到成熟製程的另一顆
          const X = 150, u = Math.min((w - X - 230) / 83, 6.5), bh = Math.min(84, h * 0.17), y1 = 56, y2 = y1 + bh + 150;
          const sz = BLK.map(([, a, s]) => a / s); // 換到新製程後的面積
          const blk = (x, y, k, lab2) => { const [n, , s, col] = BLK[k], wid = sz[k] * u; c.fillStyle = col; c.fillRect(x, y, wid, bh); c.strokeStyle = 'rgba(20,30,45,.4)'; c.lineWidth = 1; c.strokeRect(x, y, wid, bh); U.txt(c, n, x + wid / 2, y + bh / 2 - 2, { align: 'center', size: 15, w: 700, color: '#17202b' }); U.txt(c, lab2 || `縮 ${s} 倍 ${s > 1.3 ? '✓' : '✗'}`, x + wid / 2, y + bh / 2 + 18, { align: 'center', size: 12.5, color: s > 1.3 ? '#1f7a4d' : '#b3261e' }); return wid; };
          const die = (x, y, wid, txt, col) => { c.strokeStyle = col; c.lineWidth = 3; c.strokeRect(x - 4, y - 4, wid + 8, bh + 8); U.txt(c, txt, x - 16, y + bh / 2 + 6, { align: 'right', size: 15, w: 700, color: col }); };
          const e2 = sp === 1 ? e : 0;
          // 第一顆：最新製程
          const lw = sz[0] * u, rw = (sz[1] + sz[2]) * u;
          const restX = U.lerp(X + lw, X, e2), restY = U.lerp(y1, y2, e2);
          die(X, y1, sp === 1 ? lw : lw + rw * (1 - e2), sp === 1 ? '最新製程' : '最新製程（全部）', '#1f4fb5');
          blk(X, y1, 0);
          blk(restX, restY, 1); blk(restX + sz[1] * u, restY, 2);
          if (sp === 1 && e2 > .95) {
            die(X, y2, rw, '成熟製程', '#5b6878');
            c.save(); c.setLineDash([6, 5]); c.strokeStyle = '#e8590c'; c.lineWidth = 2; c.beginPath(); c.moveTo(X + lw / 2, y1 + bh + 6); c.lineTo(X + lw / 2, y2 - 6); c.stroke(); c.restore();
            U.tag(c, '要接回來：怎麼接？→ 理由 3', X + lw / 2 + 12, (y1 + bh + y2) / 2 + 5, { size: 15, color: '#b3541e' });
          }
          // 右側：每平方毫米的價錢（示意，不給數字）
          const rx = X + (lw + rw) + 40;
          U.txt(c, '每平方毫米的價錢', rx, y1 + 14, { size: 14, w: 700, color: '#3e4b5b' });
          U.txt(c, '最新製程：$$$', rx, y1 + 40, { size: 15, w: 700, color: '#1f4fb5' });
          U.txt(c, '成熟製程：$', rx, y1 + 64, { size: 15, w: 700, color: '#5b6878' });
          U.txt(c, '小顆的良率比大顆高', rx, y1 + 96, { size: 14, color: '#3e4b5b' });
          U.txt(c, '實例：AMD MI300　運算晶片 5 奈米 × 8、I/O＋快取晶片 6 奈米 × 4', w / 2, h - 40, { align: 'center', size: 15, w: 700, color: '#17202b' });
          U.txt(c, '台積電公布：N3E 對 N5，邏輯約 1.6 倍、SRAM 約 1.0 倍、類比約 1.1 倍（面積以 N5＝100 計，示意）', w / 2, h - 12, { align: 'center', size: 13.5, color: '#6a7888' });
          T.textContent = SPLIT[sp].h; D.textContent = SPLIT[sp].d;
        } else {
          // 三條路：示意圖＋路上耗電（W）＝每秒位元數 × pJ/bit
          const rows = PATH.length, rh = (h - 110) / rows, sx = 20, sw = w * 0.4, bx = sx + sw + 30, bwid = w - bx - 120;
          const Wt = PATH.map(x => bw * 8 * x[2]); // TB/s → Tb/s ×8；1 pJ/bit × 1 Tb/s ＝ 1 W
          PATH.forEach(([nm, dist, pj, col], j) => {
            const y = 10 + j * rh, my = y + rh * 0.55;
            if (j === 0) {
              c.fillStyle = '#cfe0c3'; c.fillRect(sx, my + 18, sw, 8);
              c.fillStyle = '#9fb5e3'; c.fillRect(sx + sw - 70, my - 14, 64, 32); c.fillStyle = '#f2cf8f'; c.fillRect(sx + 4, my - 10, 44, 28);
              c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(sx + 48, my + 4); c.lineTo(sx + sw - 70, my + 4); c.stroke();
              for (let q = 0; q < 3; q++) U.dot(c, U.lerp(sx + 48, sx + sw - 70, (t * 0.35 + q / 3) % 1), my + 4, 4, '#e0a33a');
            } else if (j === 1) {
              const ix = sx + sw * 0.25; c.fillStyle = '#dfe4ea'; c.fillRect(ix, my + 14, sw * 0.5, 10);
              c.fillStyle = '#f2cf8f'; c.fillRect(ix + 6, my - 12, 44, 26); c.fillStyle = '#9fb5e3'; c.fillRect(ix + sw * 0.5 - 70, my - 14, 64, 28);
              for (let q = 0; q < 5; q++) { const yy = my - 6 + q * 4; c.strokeStyle = col; c.lineWidth = 1.2; c.beginPath(); c.moveTo(ix + 50, yy); c.lineTo(ix + sw * 0.5 - 70, yy); c.stroke(); }
              U.dot(c, U.lerp(ix + 50, ix + sw * 0.5 - 70, (t * 0.9) % 1), my + 2, 4, '#e0a33a');
            } else {
              const ix = sx + sw * 0.5 - 40; c.fillStyle = '#9fb5e3'; c.fillRect(ix, my, 80, 24); c.fillStyle = '#f2cf8f'; c.fillRect(ix, my - 26, 80, 24);
              for (let q = 0; q < 9; q++) { c.fillStyle = col; c.fillRect(ix + 6 + q * 8.5, my - 2, 3, 2); }
              U.dot(c, ix + 40, my - 1, 3 + 1.5 * Math.sin(t * 8), '#e0a33a');
            }
            U.txt(c, nm, sx, y + 18, { size: 16, w: 700, color: '#17202b' });
            U.txt(c, `距離：${dist}　約 ${pj} pJ/bit${j === 2 ? ' 以下' : ''}`, sx + 190, y + 18, { size: 14, color: '#3e4b5b' });
            const f = Wt[j] / Wt[0], L2 = Math.max(2, bwid * f * e);
            c.fillStyle = col; c.fillRect(bx, my - 12, L2, 26);
            U.txt(c, `約 ${fw(Wt[j])} W`, bx + L2 + 8, my + 7, { size: 17, w: 700, color: col });
          });
          // 留給下一頁的問題
          const qy = h - 86; c.save(); c.setLineDash([6, 5]); c.strokeStyle = '#b3541e'; c.lineWidth = 2; U.rrect(c, sx, qy, w - 40, 46, 8); c.stroke(); c.restore();
          U.txt(c, '可是 HBM 用的微凸塊：間距幾十微米、中間還要填膠。要疊得這麼近、這麼密 → 能不能不要微凸塊？', w / 2, qy + 29, { align: 'center', size: 16, w: 700, color: '#b3541e' });
          U.txt(c, `每秒搬 ${bw} TB：光是「路上」要用的電（只算介面，量級示意）　1 pJ/bit × 每秒 1 兆位元 ＝ 1 瓦`, w / 2, h - 12, { align: 'center', size: 13.5, color: '#6a7888' });
          T.textContent = `${fw(Wt[0])} W → ${fw(Wt[2])} W`;
          D.textContent = '拆開的晶片接回來：距離越短、線越密，每傳一個位元越省電，上下疊比走電路板省約一百倍。' + (bw >= 8 ? '8 TB/s 約是 B200 和 HBM 之間的頻寬；一顆 B200 本身約 1000 W。' : '往右拖，把資料量加大。');
        }
      });
    },
    notes: `HBM 專題看完了，那是記憶體疊記憶體。接下來進 3DIC：連運算晶片、快取也要上下疊起來。2.5D 並排在前面幾頁已經看到越鋪越大，中介層從一倍光罩做到五倍多；那為什麼還要把運算晶片也疊起來？三個理由，三個分頁依序看。

右上角這條小地圖是 3D 這一段的路線：HBM 剛看完；接下來 3DIC，這一頁講為什麼，下一頁拆開一顆真的 3D 晶片看，再看怎麼疊，混合鍵合、SoIC；再看疊了要付出什麼，熱、設計和測試；最後一頁小結。講到哪一站就亮哪一站，點站名也可以直接跳過去。

第一個理由：快取不再縮小。快取是運算晶片旁邊最快的小倉庫，用 SRAM 做。台積電公布的數字：從 N5 到 N3E，邏輯電路的密度大約變 1.6 倍，SRAM 卻是 1.0 倍，幾乎沒縮。按下面兩個按鈕。第一，一半邏輯、一半快取的晶片，換到新製程只縮到 81%，快取反而佔了六成，而新製程每平方毫米最貴。第二，AI 和高階 CPU 想要更多快取，加大三倍的話整顆變兩倍多大，全部用最貴的製程做。怎麼辦？答案先留著，SoIC 那頁揭曉。

第二個理由：拆開，各用各的製程。切到第二個分頁。一顆晶片裡有三種電路：運算邏輯、快取，還有對外連線的 I/O 和類比電路。換到新製程，只有邏輯縮了 1.6 倍；快取 1.0 倍，I/O 和類比大約 1.1 倍，幾乎沒縮，卻一樣付最新製程的價錢；整顆又大，良率也低，第十章良率那頁看過。按「拆開」：只有運算邏輯留在最新製程，快取和 I/O 改用成熟、便宜、良率好的製程另外做。AMD 的 MI300 就是這樣：運算晶片 5 奈米，I/O 和快取晶片 6 奈米。可是拆成兩顆之後，要接回來。

第三個理由：拆開後要接得夠近。切到第三個分頁，同一筆資料走三條路：走電路板出封裝、並排走中介層、上下疊。每傳一個位元要花多少能量，單位叫 pJ/bit，皮焦耳每位元；1 pJ/bit、每秒傳一兆個位元，就是 1 瓦。走電路板大約 5，中介層大約 0.3，上下疊大約 0.05 以下，差了一百倍。把滑桿拉到每秒 8 TB，這差不多是 NVIDIA B200 和 HBM 之間的頻寬：走電路板光是路上就要三百多瓦，大約是一顆 B200 本身耗電的三分之一；疊起來只要幾瓦。數字是量級示意，只算路上的介面。
可是要疊得這麼近、這麼密，HBM 用的微凸塊不夠：間距幾十微米，中間還要留縫填膠。這就是 HBM 專題最後留的問題：不用微凸塊，能不能直接接？

右邊是業界訊號：台積電的 3D 堆疊平台 SoIC，產能據報導 2024 年每月大約四、五千片，2025 年翻倍到一萬片左右，2026 年還在擴。

三個理由指向同一個方向：拆開、各用各的製程，再上下疊起來，而且要接得比微凸塊更密、更近。下一頁先拆開一顆真的 3D 晶片，看這些層長什麼樣；中間那一層，就是剛剛那個問題的答案。`
  });

  /* ---------- 3D 拆開看：MI300X 這類設計（3D＋2.5D 一起用），3DIC 各頁按「⌂」回到這裡 ---------- */
  const XP = {
    lid: { n: '散熱蓋＋導熱介面', d: '運算晶片的熱要穿過導熱介面和散熱蓋，才到散熱器。疊起來之後，下面那層的熱還要先穿過上面的晶片。', m: '熱點溫度、熱阻、翹曲', go: 'therm3d', gl: '3DIC 的散熱' },
    xcd: { n: '運算晶片 ×8', d: '真正做計算的 GPU 核心，用台積電 5 奈米。兩顆一組疊在 I/O 晶片上面：最熱的放最上面、貼著散熱蓋（散熱那頁的第一招）。', m: '晶圓針測，挑好晶片（KGD）才疊', go: 'soic', gl: 'SoIC：晶片疊晶片' },
    hb: { n: '混合鍵合層（SoIC）', d: '運算晶片和 I/O 晶片之間沒有微凸塊：銅墊對銅墊直接接，間距約 9 微米。這一層就是 3D，也是上一頁那個問題的答案。', m: '銅墊凹多深、微粒、上下對準、空洞', go: 'pkg3', gl: '混合鍵合怎麼做' },
    iod: { n: 'I/O 晶片 ×4', d: '負責對外連線、記憶體控制，也放了共 256 MB 的快取。I/O 和快取換新製程幾乎不縮，所以用 6 奈米（上一頁理由 2）。', m: '晶圓針測；要接合的那一面量平坦度', go: 'why3d', gl: '為什麼拆開、各用各的製程' },
    hbm: { n: 'HBM3 ×8', d: '8 疊 HBM，共 192 GB，並排放在旁邊，走中介層接到 I/O 晶片。記憶體疊記憶體，用的還是微凸塊。', m: '厚度、翹曲、矽穿孔、空洞', go: 'hbmx', gl: 'HBM 拆開看' },
    bump: { n: '微凸塊', d: 'I/O 晶片和 HBM 接到中介層，用的還是微凸塊：這一層是 2.5D。', m: '凸塊高度、共面度', go: 'pkg2', gl: '2D、2.5D、3D 各怎麼接' },
    intp: { n: '矽中介層（CoWoS-S）', d: '一整片矽做的超密接線板：I/O 晶片和 HBM 之間上萬條線走這裡。', m: '線寬、翹曲', go: 'intp', gl: '中介層怎麼做大' },
    ball: { n: '凸塊', d: '中介層接到封裝基板的焊點，比微凸塊大、比錫球小。', m: '凸塊高度、有沒有缺', go: 'asm', gl: 'CoWoS 怎麼組起來' },
    sub: { n: '封裝基板', d: '把中介層的細線轉成粗接腳接到主機板，也把電送進來。', m: '翹曲、平坦度', go: 'cowcmp', gl: '各家 2.5D 方案' }
  };
  const XLG = ['', '<b style="color:#2f6fd6">■ 台積電</b>　<b style="color:#e39b2f">■ 記憶體廠</b>　<b style="color:#3f9a5a">■ 載板廠</b>　<b style="color:#9aa1a9">■ 組裝材料</b>', '<b style="color:#1f4fb5">■ 5 奈米</b>　<b style="color:#6f9be8">■ 6 奈米</b>　<b style="color:#e39b2f">■ DRAM 製程</b>　<b style="color:#8fae7a">■ 封裝等級的粗線</b>'];
  A({
    id: 'x3d', part: 3, minutes: 2, short: '3D 拆開看：3D 和 2.5D 一起用', hubShort: '3D 拆開看', eyebrow: EP, map: { set: '3d', at: 'x3d' },
    title: '3D 拆開看：一顆 AI 晶片，3D 和 2.5D 一起用', en: '3D Teardown',
    thesis: '以 AMD MI300X 這類設計為例：<b>運算晶片用混合鍵合疊在 I/O 晶片上（3D）</b>，旁邊放 HBM，整組放在<b>矽中介層上（2.5D）</b>。拉滑桿拆開、點零件，再跳到那一頁；後面每一頁都可以按「⌂」回到這裡。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('x3-c', ['結構', '誰做的', '哪個製程'], 0)}<span id="x3-lg" style="font-size:14px"></span></div>
        <div class="fig grow"><div class="fig-title"><span>AMD MI300X 這類設計（示意，厚度放大）：拖曳旋轉、點零件</span><span>示意</span></div><div class="fig-canvas" id="x3-host"></div></div>
        <div class="controls">${U.range('x3-e', '拆開', 0, 100, 5, 55, '%')}</div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="x3-h">點一個零件</h4><div class="bigword" id="x3-n"></div><p id="x3-d" style="font-size:16px;margin:4px 0"></p><p style="font-size:15px;margin:0 0 8px">👁 要量：<span id="x3-m"></span></p><button class="btn primary" id="x3-go" type="button"></button></div>`,
        extra: `<div class="card"><h4>零件（由上到下）</h4><div style="display:flex;flex-wrap:wrap;gap:6px">${Object.keys(XP).map(k => `<button class="btn" type="button" data-p="${k}" style="padding:3px 9px;font-size:14px">${XP[k].n}</button>`).join('')}</div></div>
          <table class="t" style="font-size:15px"><tbody><tr><td><b>3D</b></td><td>運算晶片 ↔ I/O 晶片：混合鍵合，上下只隔幾微米</td></tr><tr><td><b>2.5D</b></td><td>I/O 晶片 ↔ HBM：並排，走矽中介層</td></tr></tbody></table>`,
        meas: '每一層都有要量的東西（點零件看「要量」）；3DIC 新多出來的是<b>混合鍵合層</b>：銅墊凹多深、微粒、上下對準、空洞',
        analogy: { icon: 'stack', t: '比喻', p: '像大樓的剖面模型：一層一層掀開，看每層做什麼、誰蓋的、樓層之間怎麼接。' }
      })}</div>`,
    init(el, ctx) {
      const host = U.$(el, '#x3-host'), btns = U.$$(el, '[data-p]'), go = U.$(el, '#x3-go');
      const show = k => {
        const x = XP[k], to = Deck.slides.findIndex(s => s.id === x.go);
        U.$(el, '#x3-h').textContent = '這個零件'; U.$(el, '#x3-n').textContent = x.n; U.$(el, '#x3-d').textContent = x.d; U.$(el, '#x3-m').textContent = x.m;
        go.hidden = to < 0; go.textContent = `→ ${x.gl}（第 ${to + 1} 頁）`; go.onclick = () => Deck.goId(x.go);
        btns.forEach(b => b.classList.toggle('primary', b.dataset.p === k));
        if (mdl) mdl.highlight(k);
      };
      const mdl = window.PKG3D ? PKG3D.mount(host, ctx, { explode: .55, onPick: show }) : null;
      btns.forEach(b => { b.onclick = () => show(b.dataset.p); });
      U.bind(el, 'x3-e', v => { if (mdl) mdl.set({ explode: v / 100 }); }, v => v + '%');
      U.onSeg(el, 'x3-c', i => { if (mdl) mdl.set({ color: ['part', 'who', 'node'][i] }); U.$(el, '#x3-lg').innerHTML = XLG[i]; });
      show('hb');
    },
    notes: `這一頁把一顆真的 3D 晶片拆開看，以 AMD 的 MI300X 這類設計為例；是示意圖，厚度放大很多倍。可以拖曳旋轉，滑桿拉開，點任何一個零件，右邊會說明它是什麼、要量什麼，按按鈕跳到那一頁細看；後面每一頁標題旁都有「⌂ 3D 拆開看」，可以跳回來。

由上往下看。最上面是散熱蓋和導熱介面。下面是 8 顆運算晶片，台積電 5 奈米，兩顆一組，疊在 4 顆 I/O 晶片上面。為什麼運算晶片放上面？因為它最熱，放最上面、貼著散熱蓋，這是散熱那頁的第一招「熱的放上面」。

運算晶片和 I/O 晶片之間，現在亮著的這一層，就是剛剛那個問題的答案：沒有微凸塊，銅墊對銅墊直接接起來，叫混合鍵合，台積電的產品名稱叫 SoIC。這一層就是 3D。

I/O 晶片負責對外連線、記憶體控制，也放了 256 MB 的快取；I/O 和快取換新製程幾乎不縮，所以用 6 奈米，這就是上一頁的第二個理由。

旁邊 8 疊 HBM，共 192 GB，就是 HBM 專題講的東西，點它可以跳回 HBM 拆開看。I/O 晶片和 HBM 用微凸塊接到下面的矽中介層，CoWoS-S，並排走中介層，這一層是 2.5D。再往下是凸塊、封裝基板。

切上面的按鈕換顏色：「誰做的」看得出運算晶片、I/O 晶片、中介層和混合鍵合都是台積電做的，HBM 是記憶體廠，基板是載板廠；「哪個製程」看得出一顆封裝裡同時有 5 奈米、6 奈米和 DRAM 製程，各用各的。一顆 MI300X 裡大約二十顆晶片：8 顆運算、4 顆 I/O、8 疊 HBM，3D 和 2.5D 一起用。右邊每個零件都寫了「要量什麼」，從基板的翹曲一路到混合鍵合的對準和空洞。

下一頁，把中間這一層混合鍵合放大來看：怎麼做到不用微凸塊。`
  });

  /* ---------- 熱：問題與解法（合併原本兩頁）---------- */
  // 共用的熱模型（示意）：由下往上的晶片 [名稱, 功率 W]；每道接合面熱阻 ri（°C/W），散熱器那一端 ts°C
  const stackT = (dies, ri, ts) => dies.map((_, j) => { let T = ts; for (let k = j; k < dies.length - 1; k++) T += ri * dies.slice(0, k + 1).reduce((a, d) => a + d[1], 0); return T; });
  const heatCol = T => { const f = U.clamp((T - 50) / 60, 0, 1); return `rgb(${Math.round(80 + 175 * f)},${Math.round(140 - 90 * f)},${Math.round(220 - 190 * f)})`; };
  // 每一招對溫度的效果（示意）：ri＝每道接合面熱阻倍率、ts＝散熱器那一端溫度變化、hs＝熱點額外溫度倍率、top＝運算晶片改放上面
  const COOL = [
    { g: '設計', n: '熱的放上面', top: 1, d: '最耗電的運算晶片放在最上面、貼著散熱器；例：AMD 第二代 3D V-Cache 把快取改放到 CPU 下面。', cost: '電要穿過下面幾層才送得上來，供電變難；運算晶片的熱還是要穿過散熱器，下面的記憶體也被烤' },
    { g: '設計', n: '熱點錯開＋溫度感測', hs: 0.5, d: '上下最熱的區塊不要疊在一起；晶片裡分散放很多溫度感測器，哪裡太熱就調低那一區的速度。', cost: '佈局受限制；降頻就是犧牲效能' },
    { g: '晶片內', n: '導熱銅柱', ri: 0.6, d: '層和層之間多放不接電、專門導熱的銅柱（假凸塊）或導熱矽穿孔，替熱開一條往上的路。', cost: '佔面積，接點和走線要讓位' },
    { g: '晶片內', n: '混合鍵合取代凸塊', ri: 0.7, d: '銅對銅直接接、中間沒有填膠，接合面薄又導熱好，比微凸塊好散熱。', cost: '製程更難（前面混合鍵合那一頁）' },
    { g: '晶片內', n: '高導熱材料（研發）', ri: 0.85, hs: 0.6, d: '接合層或基底加鑽石、碳化矽這類導熱很好的薄層，把熱點的熱先往旁邊攤開。', cost: '研發中：材料貴、和製程整合難' },
    { g: '晶片內', n: '晶片內微流道（研發）', ri: 0.5, sink: 0.85, hs: 0.5, d: '在矽裡直接挖幾十微米寬的水道，冷卻液流過熱點正下方，熱不用一層層穿上去。業界和台積電都發表過研究。', cost: '研發中：防漏、密封、泵浦，整套系統要重新設計' },
    { g: '封裝', n: '更好的導熱介面', tim: 0.5, d: '晶片和散熱蓋之間的導熱膏換成液態金屬、銦焊料或石墨片。', cost: '液態金屬會導電、會流動；焊料要高溫組裝' },
    { g: '封裝', n: '均溫板／拿掉散熱蓋', lid: 0.5, hs: 0.8, d: '散熱蓋換成內部有液體蒸發、冷凝的均溫板，把熱點攤平；或拿掉蓋子讓散熱器直接貼晶片。', cost: '晶片直接受力、容易壓裂，組裝要更精準' },
    { g: '系統', n: '冷板液冷', cold: 0.03, d: '風扇吹不動了，改用貼在晶片上的金屬冷板，裡面流冷卻水；新一代 AI 伺服器多半已經改用液冷。', cost: '機房要有水路、防漏、冷卻水塔' },
    { g: '系統', n: '浸沒式液冷', cold: 0.05, d: '整台伺服器泡在不導電的冷卻液裡，所有元件一起降溫；單相浸沒的效果通常不如冷板，和冷板二選一。', cost: '液體貴、維修麻煩，機房要重新設計' }
  ];
  const T2 = COOL.map(() => 0); // 選了哪些招式存在模組裡：按 B 回來、視窗縮放重建時保留
  const TH_TAB = ['① 為什麼熱、太熱會怎樣', '② 怎麼解'];
  const TH_AN = ['像疊棉被：熱源壓在最下面，每多蓋一層，熱就更難散出去；棉被越薄，熱還會集中在一點。', '像替悶熱的房子降溫：房間怎麼擺（設計）、牆裡加通風管（晶片內）、換隔熱窗（封裝）、裝中央空調（系統），一層一層加，各有成本。'];
  A({
    id: 'therm3d', part: 3, minutes: 4, short: '3DIC 散熱：問題與解法（可略）', eyebrow: EP, map: { set: '3d', at: 'heat' },
    title: '疊越多層越熱：散熱是 3DIC 最大的難題', en: '3DIC Thermal Challenge',
    thesis: '疊起來距離變短，熱也被關在一起：<b>熱變集中、要穿過每一層、熱點攤不開</b>。沒有一招搞定，要從<b>設計、晶片內、封裝到機房</b>一層一層加。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('th-m', TH_TAB, 0)}</div>
        <div class="controls" id="t2-c0" style="gap:6px" hidden>${COOL.map((x, i) => `<button class="btn" type="button" data-k="${i}" style="padding:4px 10px;font-size:14.5px">${x.n}</button>`).join('')}<button class="btn" type="button" id="t2-rs" style="padding:4px 10px;font-size:14.5px">↺ 全部取消</button></div>
        ${U.figHTML('th-cv', '', '')}
        <div class="controls" id="th-c0">${U.range('th-n', '① 疊幾層記憶體／快取', 0, 4, 1, 0, ' 層')}${U.range('th-w', '運算晶片耗電', 100, 700, 50, 400, ' W')}${U.range('th-d', '③ 晶片厚度', 10, 775, 5, 775, ' µm')}</div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="th-h"></h4><div class="bigword" id="th-v"></div><p id="th-p" style="font-size:16px"></p></div>`,
        extra: `<div class="card" id="th-cost" hidden><h4>你選的招式，代價是</h4><p id="t2-cl" style="font-size:15px;margin:2px 0"></p></div>
          <div class="card alt" id="th-mem"><h4>記憶體也怕熱</h4><p style="font-size:15px;margin:2px 0 6px">DRAM 超過約 85°C 要刷新兩倍快：更耗電、能讀寫的時間變少。HBM 偏偏貼在最熱的 GPU 旁邊。</p><button class="btn" type="button" id="th-go">→ HBM 專題：DRAM 怎麼存資料</button></div>`,
        meas: '<b>熱點多燙</b>：紅外線熱像、晶片裡的溫度感測器；<b>熱好不好走</b>：每一層的熱阻；<b>熱完會不會翹</b>：翹曲量測',
        analogy: { icon: 'fire', t: '比喻', p: `<span id="th-an">${TH_AN[0]}</span>` }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#th-cv'));
      const ft = U.$(el, '#th-cv').closest('.fig').querySelector('.fig-title span');
      let m = 0, n = 0, P = 400, D = 775;
      U.onSeg(el, 'th-m', i => {
        m = i; U.$(el, '#th-c0').hidden = i !== 0; U.$(el, '#t2-c0').hidden = i !== 1; U.$(el, '#th-cost').hidden = i !== 1; U.$(el, '#th-mem').hidden = i !== 0;
        U.$(el, '#th-an').textContent = TH_AN[i];
        ft.textContent = ['三個原因一起看：① 同一塊面積的熱　② 剖面　③ 熱點；最下面：熱點這麼燙會怎樣（示意）', '運算晶片 400 W＋3 層記憶體（各 15 W），示意'][i];
      });
      U.bind(el, 'th-n', v => { n = v; }, v => v + ' 層'); U.bind(el, 'th-w', v => { P = v; }, v => v + ' W');
      U.bind(el, 'th-d', v => { D = v; }, v => v + ' µm');
      const hbmd = Deck.slides.findIndex(s => s.id === 'hbmd'), go = U.$(el, '#th-go');
      if (hbmd < 0) go.hidden = true; else { go.textContent += `（第 ${hbmd + 1} 頁）`; go.onclick = () => Deck.goId('hbmd'); }
      // ③ 的按鈕
      const on = T2, btns = U.$$(el, '#t2-c0 [data-k]'); let lastK = -1;
      btns.forEach(b => { b.classList.toggle('primary', !!on[+b.dataset.k]); b.onclick = () => { const k = +b.dataset.k; on[k] = 1 - on[k]; lastK = k; if (on[k] && COOL[k].cold) { const o = k === 8 ? 9 : 8; on[o] = 0; btns[o].classList.remove('primary'); } b.classList.toggle('primary', !!on[k]); }; });
      U.$(el, '#t2-rs').onclick = () => { on.fill(0); lastK = -1; btns.forEach(b => b.classList.remove('primary')); };
      // 熱阻串聯模型（示意）：冷卻端 35°C → 散熱器 → 散熱蓋 → 導熱介面 → 最上層晶片 → 每道接合面 → 下層晶片；運算晶片另加熱點
      const model = o => {
        let ri = 0.025, tim = 0.04, lid = 0.03, sink = 0.08, hs = 15, top = 0;
        COOL.forEach((x, k) => { if (!o[k]) return; ri *= x.ri || 1; tim *= x.tim || 1; lid *= x.lid || 1; sink = x.cold ? Math.min(sink, x.cold) : sink * (x.sink || 1); hs *= x.hs || 1; if (x.top) top = 1; });
        const dies = top ? [['記憶體', 15], ['記憶體', 15], ['記憶體', 15], ['運算晶片', 400]] : [['運算晶片', 400], ['記憶體', 15], ['記憶體', 15], ['記憶體', 15]];
        const Pt = dies.reduce((a, d) => a + d[1], 0), temps = stackT(dies, ri, 35 + (tim + lid + sink) * Pt), ci = top ? 3 : 0; temps[ci] += hs;
        const mem = Math.max(...temps.filter((_, j) => j !== ci));
        return { dies, temps, comp: temps[ci], mem, ok: temps[ci] <= 105 && mem <= 95, top };
      };
      const H = U.$(el, '#th-h'), V = U.$(el, '#th-v'), Pp = U.$(el, '#th-p');
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        if (m === 0) {
          const dies = [['運算晶片', P], ...Array(n).fill(['記憶體／快取', 15])], tot = dies.reduce((a, d) => a + d[1], 0), dens = tot / 8;
          const temps = stackT(dies, 0.025, 35 + 0.15 * tot), sig = 0.06 + 0.22 * Math.sqrt(D / 775), peak = 12 * (0.35 / sig), extra = Math.max(0, peak - 15), hot = temps[0] + extra;
          // 左：② 剖面
          const SH = 74, L = 20, W = w * 0.33, dh = Math.min(46, (h - 120 - SH) / (dies.length + 1)), base = h - 30 - SH;
          U.txt(c, '② 熱要穿過每一層（剖面）', L, 20, { size: 15, w: 700, color: '#17202b' });
          dies.forEach(([nm, pw], j) => { const y = base - (j + 1) * dh; c.fillStyle = heatCol(temps[j]); c.fillRect(L, y, W, dh - 6); U.txt(c, `${nm}（${pw} W）`, L + 10, y + dh / 2 + 2, { size: 13.5, w: 700, color: '#fff' }); U.txt(c, `${Math.round(temps[j])}°C`, L + W + 8, y + dh / 2 + 2, { size: 15, w: 700, color: temps[j] > 105 ? '#b3261e' : '#17202b' }); if (j < dies.length - 1) { c.fillStyle = '#e8590c'; c.fillRect(L, y - 6, W, 3); } });
          const yTop = base - (dies.length + 1) * dh;
          c.fillStyle = '#7a8a9c'; c.fillRect(L - 10, yTop - 4, W + 20, dh - 8); for (let q = 0; q < 8; q++) c.fillRect(L - 4 + q * (W + 8) / 7, yTop - 22, 5, 18);
          U.txt(c, '散熱器', L + W / 2, yTop + dh / 2 - 4, { align: 'center', size: 14, w: 700, color: '#fff' });
          for (let q = 0; q < 3; q++) { const f = (t * 0.4 + q / 3) % 1, x = L + W * 0.7 + q * W * 0.08; U.arrow(c, x, base - f * (base - yTop), x, base - f * (base - yTop) - 12, 'rgba(232,89,12,.7)', 2); }
          U.txt(c, n ? '橘線：每一道接合面都是一道關卡' : '還沒疊：熱直接往上走', L, base + 20, { size: 13, color: n ? '#e8590c' : '#3e4b5b' });
          // 右上：① 同一塊面積的熱
          const rx = L + W + 64, rw = w - rx - 16, sc = v => Math.min(1, v / 70) * (rw - 120);
          U.txt(c, '① 熱變集中：同一塊 8 cm²，每平方公分要排掉的熱', rx, 20, { size: 15, w: 700, color: '#17202b' });
          [['電爐爐面', 10, '#9aa1a9'], ['這一疊', dens, '#e8590c']].forEach(([nm, v, col], k) => { const y = 38 + k * 40; U.txt(c, nm, rx, y + 19, { size: 14, w: 700, color: '#17202b' }); c.fillStyle = col; c.fillRect(rx + 70, y + 2, sc(v), 24); U.txt(c, `約 ${Math.round(v)} W/cm²`, rx + 76 + sc(v), y + 20, { size: 15, w: 700, color: col }); });
          // 右下：③ 熱點（上視）
          const gy = 140, gs = Math.min(rw * 0.42, h - gy - 40 - SH), N = 26;
          U.txt(c, '③ 熱點攤不開（運算晶片上視）', rx, gy - 12, { size: 15, w: 700, color: '#17202b' });
          for (let a2 = 0; a2 < N; a2++) for (let b2 = 0; b2 < N; b2++) { const u = a2 / (N - 1) - 0.5, v = b2 / (N - 1) - 0.5, dTq = peak * Math.exp(-(u * u + v * v) / (2 * sig * sig)); c.fillStyle = heatCol(50 + dTq * 1.2); c.fillRect(rx + a2 * gs / N, gy + b2 * gs / N, gs / N + 0.5, gs / N + 0.5); }
          c.strokeStyle = '#17202b'; c.strokeRect(rx, gy, gs, gs);
          const tx = rx + gs + 16;
          U.txt(c, `晶片厚 ${D} µm`, tx, gy + 22, { size: 15, w: 700, color: '#17202b' });
          U.txt(c, `熱點 約 ${Math.round(hot)}°C`, tx, gy + 48, { size: 17, w: 700, color: hot > 105 ? '#b3261e' : '#17202b' });
          U.txt(c, D > 400 ? '厚：熱往上走時順便攤開' : '薄：熱還沒攤開就到頂了', tx, gy + 74, { size: 14, color: D > 400 ? '#1f7a4d' : '#b3261e' });
          U.txt(c, '一般 775 µm；3D 疊之前', tx, gy + 98, { size: 13, color: '#3e4b5b' }); U.txt(c, '要磨到幾十 µm', tx, gy + 116, { size: 13, color: '#3e4b5b' }); U.txt(c, '顏色：比周圍高多少', tx, gy + 142, { size: 12.5, color: '#6a7888' });
          // 下：熱點這麼燙會怎樣（和 70°C 比，示意倍率）
          const freq = hot > 105 ? Math.max(0.5, 1 - (hot - 105) * 0.03) : 1, leak = Math.pow(2, (hot - 70) / 20), life = Math.pow(0.5, (hot - 70) / 10);
          const sy = h - SH + 4, cw3 = (w - 40) / 3;
          [['速度', freq, freq < 1 ? '超過上限，自動降頻' : '還不用降頻', freq < 1], ['漏電', leak, leak > 4 ? '越熱越漏、越漏越熱：熱失控' : '越熱越漏，漏電又變成熱', leak > 2.5], ['壽命', life, '每熱 10°C 約少一半', life < 0.3]].forEach(([nm, v, d, bad], k) => {
            const x = 20 + k * cw3; c.fillStyle = bad ? '#fdecea' : '#f4f6f9'; U.rrect(c, x, sy, cw3 - 12, SH - 10, 8); c.fill();
            U.txt(c, nm, x + 14, sy + 22, { size: 15, w: 700, color: '#17202b' });
            U.txt(c, d, x + cw3 - 24, sy + 22, { align: 'right', size: 12.5, color: '#3e4b5b' });
            U.txt(c, v < 0.1 ? `÷ ${Math.round(1 / v)}` : `× ${v.toFixed(1)}`, x + 14, sy + 54, { size: 24, w: 700, color: bad ? '#b3261e' : '#1f7a4d' });
          });
          U.txt(c, `熱點 ${Math.round(hot)}°C 會怎樣（和 70°C 比，示意）`, w - 20, sy - 8, { align: 'right', size: 13, color: '#6a7888' });
          H.textContent = '運算晶片最熱的地方';
          V.textContent = `約 ${Math.round(hot)}°C ${hot > 105 ? '✗' : '✓'}`; V.style.color = hot > 105 ? '#b3261e' : '';
          Pp.textContent = (n === 0 && D > 700 ? '還沒疊：一顆晶片，熱直接往上走。拖「疊幾層」看看。' : `疊 ${n} 層：每平方公分 ${Math.round(dens)} W，是電爐的 ${(dens / 10).toFixed(1)} 倍。`) + (hot > 105 ? '超過約 105°C 的上限，晶片得降速，或改設計。' : '還在上限以下。') + (D < 400 ? `磨薄後熱點多了約 ${Math.round(extra)}°C。` : '');
        } else {
          const base = model(COOL.map(() => 0)), cur = model(on), lim = 105;
          // 上：長條（最熱的地方，含熱點；從 20°C 起算）
          const L = 150, R = w - 220, y0 = 24, bh = 28, sc = v => U.clamp((v - 20) / (170 - 20), 0, 1) * (R - L);
          c.strokeStyle = '#b3261e'; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(L + sc(lim), y0 - 8); c.lineTo(L + sc(lim), y0 + 2 * (bh + 10) + 4); c.stroke(); c.setLineDash([]);
          U.txt(c, `上限約 ${lim}°C`, L + sc(lim) + 6, y0, { size: 13.5, color: '#b3261e' });
          [['什麼都不做', base, '#9aa1a9'], ['你選的組合', cur, cur.ok ? '#1f7a4d' : '#e03131']].forEach(([nm, s, col], k) => {
            const y = y0 + 8 + k * (bh + 10); U.txt(c, nm, L - 12, y + bh / 2 + 5, { align: 'right', size: 15, w: 700, color: '#17202b' });
            c.fillStyle = col; c.fillRect(L, y, sc(s.comp), bh); U.txt(c, `${Math.round(s.comp)}°C`, L + sc(s.comp) + 8, y + bh / 2 + 6, { size: 16, w: 700, color: col });
            U.txt(c, `記憶體 ${Math.round(s.mem)}°C`, R + 70, y + bh / 2 + 6, { size: 14, w: 700, color: s.mem > 95 ? '#e03131' : '#1f7a4d' });
          });
          U.txt(c, '記憶體上限約 95°C', R + 70, y0, { size: 13, color: '#b3261e' });
          // 下：剖面，選了哪一招就畫出來
          const top = y0 + 2 * (bh + 10) + 34, Hh = h - top - 8, X = 150, W = w * 0.48, lh = Math.min(30, Hh / 13);
          let y = top + Hh - 14;
          if (on[9]) { c.fillStyle = 'rgba(116,192,252,.25)'; c.fillRect(X - 30, top - 6, W + 60, Hh); U.txt(c, '不導電冷卻液', X - 24, top + 10, { size: 13, color: '#1971c2' }); }
          const layer = (hh, fill, label, col) => { y -= hh; c.fillStyle = fill; c.fillRect(X, y, W, hh - 2); if (label) U.txt(c, label, X - 10, y + hh / 2 + 4, { align: 'right', size: 13, color: col || '#3e4b5b' }); return y; };
          layer(lh, '#8fae7a', '封裝基板');
          cur.dies.forEach(([nm], j) => {
            if (j) { if (on[4]) { c.fillStyle = '#ced4da'; c.fillRect(X, y - 3, W, 3); y -= 3; } if (on[3]) { c.fillStyle = '#d9a35b'; c.fillRect(X, y - 2, W, 2); y -= 3; } else { for (let q = 0; q < 14; q++) U.dot(c, X + 8 + q * (W - 16) / 13, y - 3, 2.5, '#9aa1a9'); y -= 6; } if (on[2]) for (let q = 0; q < 7; q++) U.box(c, 'cu', X + 10 + q * (W - 20) / 6 - 3, y, 6, 6, { stroke: false }); }
            const yy = layer(lh * 1.05, heatCol(cur.temps[j]), nm === '運算晶片' ? '運算晶片' : (j === (cur.top ? 1 : 2) ? '記憶體 ×3' : ''));
            if (nm === '運算晶片') { if (on[5]) for (let q = 0; q < 6; q++) { const xx = X + 20 + q * (W - 40) / 5; c.fillStyle = '#e7f5ff'; c.fillRect(xx - 5, yy + 4, 10, lh - 10); U.dot(c, xx, yy + 4 + ((t * 30 + q * 7) % (lh - 10)), 2.5, '#1971c2'); } const hsx = X + W * (on[1] ? 0.75 : 0.5); c.fillStyle = `rgba(224,49,49,${on[1] ? .35 : .7})`; c.beginPath(); c.arc(hsx, yy + lh / 2, 7, 0, 7); c.fill(); }
          });
          layer(lh * 0.5, on[6] ? '#c9b8e8' : '#e4e9f0', '導熱介面', on[6] ? '#7c3aed' : '');
          layer(lh * 0.9, on[7] ? '#9fd3c7' : '#adb5bd', on[7] ? '均溫板（直接貼）' : '散熱蓋', on[7] ? '#0c8599' : '');
          if (on[8]) { const yy = layer(lh * 1.4, '#868e96', '冷板（液冷）', '#1971c2'); for (let q = 0; q < 3; q++) U.dot(c, X + ((t * 120 + q * W / 3) % W), yy + lh * 0.7, 3.5, '#74c0fc'); }
          else if (!on[9]) { const yy = layer(lh * 0.8, '#868e96', '散熱片＋風扇'); c.fillStyle = '#868e96'; for (let q = 0; q < 10; q++) c.fillRect(X + 6 + q * (W - 12) / 9, yy - lh, 4, lh); }
          // 右：四層清單
          const gx = X + W + 40; let gy = top - 6;
          ['設計', '晶片內', '封裝', '系統'].forEach(gn => { U.txt(c, gn, gx, gy + 14, { size: 14, w: 700, color: '#17202b' }); gy += 19; COOL.forEach((x2, k) => { if (x2.g !== gn) return; U.txt(c, (on[k] ? '● ' : '○ ') + x2.n, gx + 8, gy + 14, { size: 13.5, w: on[k] ? 700 : 500, color: on[k] ? '#1f7a4d' : '#8a97a8' }); gy += 19; }); gy += 5; });
          const sel = COOL.filter((_, k) => on[k]), last = COOL[lastK];
          H.textContent = '運算晶片／記憶體最熱的地方';
          V.textContent = `${Math.round(cur.comp)}°C／${Math.round(cur.mem)}°C ${cur.ok ? '✓' : '✗'}`; V.style.color = cur.ok ? '#1f7a4d' : '#b3261e';
          Pp.textContent = last && on[lastK] ? `${last.g} · ${last.n}：${last.d}` : '點上面的按鈕，一招一招加上去，看溫度降多少、剖面哪裡變了。';
          U.$(el, '#t2-cl').textContent = sel.length ? sel.map(x => `${x.n}：${x.cost}`).join('；') : '還沒選。每一招都有代價，實際上要看產品挑組合。';
        }
      });
    },
    notes: `【可略】時間緊可略過，但這一句一定要講：「疊起來最大的代價是熱：熱變集中、要穿過每一層、熱點攤不開；解法要從設計、晶片內、封裝到機房一層一層加，每一招都有代價。」

前面看的是怎麼疊，右上角的小地圖現在走到右半邊：疊了要付出什麼。第一個代價，也是最大的：熱。標題的 3DIC，就是把晶片上下疊起來、直接接通的 3D 積體電路，前面的 HBM、SoIC 都是。兩個分頁：為什麼熱、太熱會怎樣；怎麼解。

第一個分頁，為什麼熱。一張圖放了三個原因，下面的滑桿各管一個。現在還沒疊，只有一顆 400 瓦的運算晶片，大約 95 度，在 105 度的上限以下。
原因一，熱變集中：把「疊幾層」往右拖。疊起來佔的面積沒變，熱卻是好幾顆加在一起；右上角是每平方公分要排掉的熱，已經是電爐爐面的好幾倍。
原因二，熱要穿過每一層：看左邊的剖面。散熱器在最上面，電從最下面的封裝基板送進來。運算晶片放在最下面，離供電最近，可是它的熱要穿過上面每一道接合面，橘線就是一道道關卡。疊一層就超過上限，疊四層到一百四十幾度。也有產品反過來把熱的晶片放上面，第三個分頁會看到這招的代價。
原因三，熱點攤不開：把「晶片厚度」往左拖。一般晶片的矽大約 775 微米，像一塊鐵板，熱往上走時會順便往旁邊攤開；3D 疊之前要磨到幾十微米，熱還沒攤開就到頂了，右下角的熱點變得又小又燙。
太熱會怎樣？看最下面一排，跟著熱點溫度即時變，和 70 度相比。第一，速度：超過上限，晶片會自動降頻。第二，漏電：越熱越漏電，漏電又變成熱，失控就叫熱失控。第三，壽命：溫度越高，導線電遷移、絕緣層老化都加速，大約每熱 10 度壽命少一半。記憶體也怕熱：DRAM 超過大約 85 度要刷新兩倍快，HBM 專題講過，右邊按鈕可以跳回去看；而 HBM 正好貼在最熱的 GPU 旁邊。

第二個分頁，怎麼解。上面兩條長條是最熱的那一點，含熱點，所以起點比第一個分頁拉到三層時高一些；下面是從封裝基板一路到機房的剖面，右邊把十招分成四層。按鈕可以一招一招加上去。
第一層是設計，最便宜、也最先決定。熱的放上面：最耗電的運算晶片貼著散熱器，AMD 第二代 3D V-Cache 就是把快取改放到 CPU 下面；代價是電要穿過下面幾層才送得上來，下面的記憶體也被烤。熱點錯開加溫度感測：上下最熱的區塊不要疊在一起，哪裡太熱就調低那一區的速度。
第二層是晶片內。導熱銅柱：層和層之間多放不接電、專門導熱的銅柱，替熱開一條路，代價是佔面積。混合鍵合取代凸塊：銅對銅直接接、中間沒有填膠，接合面又薄又導熱，這是混合鍵合的隱藏好處。高導熱材料和晶片內微流道都還在研發，台積電等都發表過微流道的研究，難處是防漏、密封和泵浦。
第三層是封裝：導熱介面換成液態金屬、銦焊料或石墨片；均溫板或拿掉散熱蓋，代價是晶片直接受力。
第四層是系統：冷板液冷，新一代 AI 伺服器多半已經改用；或整台泡進不導電的冷卻液。這兩招要整個機房一起改，而且二選一，不能疊。
看長條：運算晶片 400 瓦，什麼都不做大約 148 度、記憶體 123 度。每一招單獨開，都還壓不到運算晶片 105 度、記憶體 95 度的上限；例如只開「熱的放上面」，運算晶片降到 117 度，但它下面的記憶體還是太熱。要好幾層一起疊，例如冷板加導熱介面加導熱銅柱，才壓得到上限以下。

右邊的「這裡要量什麼」：熱點多燙，用紅外線熱像和晶片裡的溫度感測器；熱好不好走，量每一層的熱阻；熱完會不會翹，量翹曲。所以散熱是 3DIC 一開始就要和設計、封裝、系統一起規劃的事，不是最後裝一個大風扇就好。數字都是示意。下一頁看第二個代價：設計與測試。`
  });

  /* ---------- 設計與測試：疊之前先確認是好的 ---------- */
  const DES = [
    { n: '接點對齊', ok: '上層的接點正好落在下層的接點上', bad: '沒對上：要整顆放進下層的接點區、對到格子', d: '接點要對齊：上下兩顆晶片的接點位置要一模一樣才疊得起來；上層晶片要整顆落在下層的接點區裡（放開時會自動對到最近的格子）。' },
    { n: '矽穿孔禁區', ok: '類比電路離矽穿孔夠遠', bad: '類比電路壓到矽穿孔的禁區', d: '矽穿孔的禁區：穿孔周圍的矽會被拉扯，電晶體特性會變，所以要留一圈禁區（keep-out zone）；最敏感的類比電路要離穿孔遠一點（示意）。' },
    { n: '電要穿過下層', ok: '供電接點正好在下層的供電穿孔上', bad: '供電接點沒落在下層的供電穿孔上', d: '電要穿過下層：上層晶片的電，要從下層晶片的供電穿孔送上來；上層的供電接點要正好落在那一排穿孔上。轉 90° 試試。' },
    { n: '熱點錯開', ok: '上下的熱點沒疊在一起', bad: '上下的熱點疊在一起，熱更難散', d: '熱點不要疊在一起：上下最熱的區塊正好疊在一起，熱集中、更難散（前一頁）。' }
  ];
  // 擺放拼圖的幾何（單位：格）：下層 10 × 7、上層 4 × 3；下層的供電穿孔在 x＝2.5、7.5 兩排，周圍是禁區
  const PZ = { BW: 10, BH: 7, TW: 4, TH: 3, tsv: [2.5, 7.5], tsvY: [1, 6], ko: 0.55, hotB: [5, 2, 1.2], pwr: { x: 0.45, y0: 0.4, y1: 2.6 }, ana: [3.1, 0.25, 3.85, 1.15], hotT: [2.0, 1.9, 0.9] };
  const pzTr = (z, lx, ly) => { const W = PZ.TW, H = PZ.TH; const [u, v] = [[lx, ly], [H - ly, lx], [W - lx, H - ly], [ly, W - lx]][z.r]; return [z.x + u, z.y + v]; };
  const pzRect = (z, [x0, y0, x1, y1]) => { const a = pzTr(z, x0, y0), b = pzTr(z, x1, y1); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]; };
  function pzCheck(z) {
    const [dw, dh] = z.r % 2 ? [PZ.TH, PZ.TW] : [PZ.TW, PZ.TH], on = v => Math.abs(v * 2 - Math.round(v * 2)) < 0.02;
    const pads = !z.drag && on(z.x) && on(z.y) && z.x >= 0.5 - 1e-6 && z.y >= 0.5 - 1e-6 && z.x + dw <= PZ.BW - 0.5 + 1e-6 && z.y + dh <= PZ.BH - 0.5 + 1e-6;
    const an = pzRect(z, PZ.ana), ko = PZ.tsv.every(tx => an[2] <= tx - PZ.ko || an[0] >= tx + PZ.ko || an[3] <= PZ.tsvY[0] - PZ.ko || an[1] >= PZ.tsvY[1] + PZ.ko);
    const p0 = pzTr(z, PZ.pwr.x, PZ.pwr.y0), p1 = pzTr(z, PZ.pwr.x, PZ.pwr.y1);
    const pwr = Math.abs(p0[0] - p1[0]) < 1e-6 && PZ.tsv.some(tx => Math.abs(p0[0] - tx) < 0.3) && Math.min(p0[1], p1[1]) >= PZ.tsvY[0] - 0.1 && Math.max(p0[1], p1[1]) <= PZ.tsvY[1] + 0.1;
    const ht = pzTr(z, PZ.hotT[0], PZ.hotT[1]), hot = Math.hypot(ht[0] - PZ.hotB[0], ht[1] - PZ.hotB[1]) > PZ.hotT[2] + PZ.hotB[2];
    return [pads, ko, pwr, hot];
  }
  const TFLOW = [
    { n: '① 晶圓針測', d: '還沒切開時先測每一顆。真正的接點太小太密（幾微米），探針扎不下去，所以要另外留比較大的測試墊，或在晶片裡做自我測試電路（BIST）。', who: '設計時預留測試墊與 BIST' },
    { n: '② 挑出好晶片', d: '把測過的晶片分好壞，只拿好的（KGD）去疊。分得越細（例如速度分級），疊起來的整組越平均。', who: '測試結果 → 挑片' },
    { n: '③ 疊上去', d: '一顆一顆放上去、接合。這一步本身也有良率：對偏、微粒、空洞都可能讓一組報廢。', who: '接合良率' },
    { n: '④ 接合後檢測', d: '疊完先不通電，先用「看」的：紅外線能穿透矽，量上下兩顆對得準不準；超音波掃描找接合面有沒有空洞；必要時用 X 光看接點。量到的偏差回饋給接合機台，修正下一批，就像第九章的 APC。', who: '量對準、找空洞' },
    { n: '⑤ 疊後測試', d: '中間那層摸不到，要靠設計時預埋的測試路徑，一層一層往上測（業界有 3D 測試的共同標準，IEEE 1838）。同時要測上下層之間的接點有沒有通。', who: 'DFT：預埋測試路徑' },
    { n: '⑥ 壞了能修嗎', d: '記憶體會多做幾排備用的格子，壞了就切換過去；HBM 也有備用的通道和穿孔。邏輯晶片裡的 SRAM 也有備用行列，或關掉壞的核心降級出貨；但接合本身壞了救不回來，所以前面的 KGD 更重要。', who: '備援設計' },
    { n: '⑦ 封裝後測', d: '整顆封裝好再做成品測試（FT）和燒機，確認速度、功耗、溫度都合格。', who: 'FT（第十章旅程第七站）' }
  ];
  A({
    id: 'dt3d', part: 3, minutes: 5.5, short: '3DIC 設計與測試（可略）', eyebrow: EP, map: { set: '3d', at: 'dt' },
    title: '設計與測試：一起設計，疊之前先確認是好的', en: '3DIC Design & Test',
    thesis: '疊起來的晶片要<b>一起設計</b>（接點、供電、散熱都要對齊），也要<b>一起測</b>：整片直接疊最快，但壞的會疊上去；<b>先測、只拿好晶片疊</b>良率高但慢；疊完還要<b>先量再測</b>。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('dt-t', ['① 疊法與良率', '② 一起設計', '③ 測試流程'], 0)}<span id="dt-sw">${U.seg('dt-m', ['晶圓對晶圓（W2W）', '晶片對晶圓（C2W＋KGD）'], 0)}</span><span id="dt-sw2" hidden style="display:inline-flex;gap:8px;align-items:center"><button class="btn" id="dt-rot" type="button">↻ 轉 90°</button><button class="btn" id="dt-rs" type="button">重來</button><span style="font-size:14px;color:var(--ink-3)">拖曳橘色的上層晶片</span></span><span id="dt-sw3" hidden>${U.seg('dt-f', TFLOW.map(x => x.n), 0)}</span></div>
        ${U.figHTML('dt-cv', '', '')}
        <div class="controls" id="dt-c1">${U.range('dt-y', '每一層晶片的良率', 70, 99, 1, 85, '%')}${U.range('dt-n', '疊幾層', 2, 4, 1, 2, ' 層')}</div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="dt-h"></h4><div class="bigword" id="dt-r"></div><p id="dt-p" style="font-size:16.5px;margin-bottom:6px"></p><button class="btn" type="button" id="dt-hc" hidden></button></div>`,
        extra: `<table class="t" id="dt-tb" style="font-size:14.5px"><thead><tr><th></th><th>W2W</th><th>C2W</th></tr></thead><tbody>
          <tr><td>怎麼疊</td><td>兩整片晶圓對疊</td><td>切好的晶片一顆顆放到晶圓上</td></tr>
          <tr><td>速度</td><td>快（一次整片）</td><td>慢（一顆一顆）</td></tr>
          <tr><td>壞的會疊上去嗎</td><td>會</td><td>不會（先挑 KGD）</td></tr>
          <tr><td>上下晶片大小</td><td>必須一樣大</td><td>可以不一樣</td></tr>
          <tr><td>例子</td><td>良率高的：3D NAND、影像感測器</td><td>大而貴的運算晶片</td></tr>
          <tr><td colspan="3" style="font-size:13.5px;color:var(--ink-3)">台積電 SoIC 兩種都有；HBM 是一顆顆疊，不是整片疊</td></tr></tbody></table>
          <div id="dt-ms" hidden>${U.measCard('<b>接合後、通電前</b>：紅外線穿透矽量上下對準、超音波掃描找空洞、必要時 X 光看接點（測試流程第 ④ 站）<span id="dt-hq"></span>')}</div>`,
        analogy: { icon: 'lego', t: '比喻', p: '像組裝雙層蛋糕：每一層先試吃再疊（C2W＋KGD）比較穩，但慢；整盤直接疊（W2W）快，一層壞了整個蛋糕都賣不出去。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#dt-cv'));
      const ft = U.$(el, '#dt-cv').closest('.fig').querySelector('.fig-title span');
      let tab = 0, m = 0, Y = 0.85, n = 2, fi = 0, g = 0;
      const pz = { x: 0.2, y: 0.2, r: 0, drag: null }, cv = U.$(el, '#dt-cv');
      // HBM 專題講過良率相乘：① 的按鈕跳回去
      const hc = U.$(el, '#dt-hc'), hcI = Deck.slides.findIndex(s => s.id === 'hbmc');
      if (hcI >= 0) { hc.textContent = `→ HBM 專題：為什麼又難又貴（第 ${hcI + 1} 頁）`; hc.onclick = () => Deck.goId('hbmc'); }
      // ② 擺放拼圖：拖曳、放開時對到最近的格子、轉 90°
      const pos = e => { const r = cv.getBoundingClientRect(), s = Deck.scale || 1; return [((e.clientX - r.left) / s - PZ.bx) / PZ.U, ((e.clientY - r.top) / s - PZ.by) / PZ.U]; };
      const dims = () => pz.r % 2 ? [PZ.TH, PZ.TW] : [PZ.TW, PZ.TH];
      cv.addEventListener('pointerdown', e => { if (tab !== 1 || !PZ.U) return; const [x, y] = pos(e), [dw, dh] = dims(); if (x < pz.x || x > pz.x + dw || y < pz.y || y > pz.y + dh) return; pz.drag = [x - pz.x, y - pz.y]; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
      cv.addEventListener('pointermove', e => { if (tab !== 1 || !PZ.U) return; const [x, y] = pos(e), [dw, dh] = dims(); if (!pz.drag) { cv.style.cursor = x >= pz.x && x <= pz.x + dw && y >= pz.y && y <= pz.y + dh ? 'grab' : ''; return; } pz.x = U.clamp(x - pz.drag[0], -dw / 2, PZ.BW - dw / 2); pz.y = U.clamp(y - pz.drag[1], -dh / 2, PZ.BH - dh / 2); });
      cv.addEventListener('pointerup', () => { if (!pz.drag) return; pz.drag = null; pz.x = Math.round(pz.x * 2) / 2; pz.y = Math.round(pz.y * 2) / 2; cv.style.cursor = 'grab'; });
      U.$(el, '#dt-rot').onclick = () => { const [dw, dh] = dims(), cx = pz.x + dw / 2, cy = pz.y + dh / 2; pz.r = (pz.r + 1) % 4; const [nw, nh] = dims(); pz.x = Math.round((cx - nw / 2) * 2) / 2; pz.y = Math.round((cy - nh / 2) * 2) / 2; };
      U.$(el, '#dt-rs').onclick = () => { Object.assign(pz, { x: 0.2, y: 0.2, r: 0, drag: null }); };
      const seed = Array.from({ length: 480 }, Math.random), seedB = Array.from({ length: 480 }, Math.random); // 固定的隨機數：拖滑桿時格子不會亂跳
      // HBM 專題的量測頁存在時，接合後檢測那張卡多一顆跳頁鈕
      if (Deck.slides.some(s => s.id === 'hbmq')) { const hq = U.$(el, '#dt-hq'); hq.innerHTML = ' <button class="btn" type="button" style="padding:1px 8px;font-size:13.5px">→ HBM 怎麼量</button>'; hq.querySelector('button').onclick = () => Deck.goId('hbmq'); }
      U.onSeg(el, 'dt-t', i => { tab = i; g = 0; U.$(el, '#dt-sw').hidden = i !== 0; U.$(el, '#dt-sw2').hidden = i !== 1; hc.hidden = i !== 0 || hcI < 0; U.$(el, '#dt-r').style.color = ''; U.$(el, '#dt-sw3').hidden = i !== 2; U.$(el, '#dt-c1').hidden = i !== 0; U.$(el, '#dt-tb').hidden = i !== 0; U.$(el, '#dt-ms').hidden = i === 0; ft.textContent = ['每一格是一組疊好的晶片（上視，示意）', '擺放拼圖：上層晶片要擺在下層晶片的哪裡？（上視，示意）', '3DIC 的測試流程：七站'][i]; });
      U.onSeg(el, 'dt-m', i => { m = i; });
      U.onSeg(el, 'dt-f', i => { fi = i; g = 0; });
      U.bind(el, 'dt-y', v => { Y = v / 100; }, v => v + '%'); U.bind(el, 'dt-n', v => { n = v; }, v => v + ' 層');
      const BOND = 0.99; // 每一道接合的良率（示意）
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h); g = Math.min(1, g + dt * 1.5);
        if (tab === 0) {
          const cols = 12, rows = 9, cs = Math.min((w - 60) / cols, (h - 70) / rows), x0 = (w - cs * cols) / 2, y0 = 16;
          let good = 0;
          for (let k = 0; k < cols * rows; k++) {
            // W2W：每一層各自隨機好壞，疊起來全部要好；C2W：每層都先挑好的，只剩接合良率
            let ok = true, badLayer = -1;
            for (let L = 0; L < n; L++) if (m === 0 && seed[L * 120 + k] > Y) { ok = false; badLayer = L; break; }
            if (ok) for (let L = 0; L < n - 1; L++) if (seedB[L * 120 + k] > BOND) { ok = false; badLayer = -2; } // 接合本身失敗
            if (ok) good++;
            const x = x0 + (k % cols) * cs, y = y0 + Math.floor(k / cols) * cs;
            c.fillStyle = ok ? '#cfe8d6' : '#f6c9c5'; c.fillRect(x + 2, y + 2, cs - 4, cs - 4);
            if (!ok) U.txt(c, badLayer >= 0 ? String(badLayer + 1) : '接', x + cs / 2, y + cs / 2 + 5, { align: 'center', size: 13, w: 700, color: '#b3261e' });
          }
          const tot = cols * rows, r = good / tot, formula = m === 0 ? Math.pow(Y, n) * Math.pow(BOND, n - 1) : Math.pow(BOND, n - 1);
          U.txt(c, m === 0 ? `紅格數字＝第幾層壞了、「接」＝接合失敗。公式：${Math.round(Y * 100)}% 的 ${n} 次方 × 接合 ≈ ${Math.round(formula * 100)}%` : `每層都先測過、只拿好的疊：剩下接合本身的損失 ≈ ${Math.round(formula * 100)}%`, w / 2, h - 14, { align: 'center', size: 15, w: 700, color: m === 0 ? '#b3261e' : '#1f7a4d' });
          U.$(el, '#dt-h').textContent = `怎麼選：${m === 0 ? '整片疊（W2W）' : '先挑好的再疊（C2W）'}　疊好之後能用的比例`;
          U.$(el, '#dt-r').textContent = `平均約 ${Math.round(formula * 100)}%`;
          U.$(el, '#dt-p').textContent = 'HBM 專題看過：疊越多層，良率相乘。3DIC 多一個選擇：' + (m === 0 ? '整片直接疊最快，但一層壞就整組報廢，層數越多掉越快；適合良率本來就很高的晶片。' : '每顆先經 CP 測過（KGD）才疊：良率高，代價是慢、對準難；適合又大又貴的運算晶片。') + `左圖這一批 ${good} / ${tot}（${Math.round(r * 100)}%）。`;
        } else if (tab === 1) {
          // 擺放拼圖：下層晶片固定（10 × 7 格），上層晶片可拖、可轉；四項檢查即時亮紅綠
          const S = PZ.U = Math.min((w * 0.64 - 30) / PZ.BW, (h - 70) / PZ.BH), bx = PZ.bx = 22, by = PZ.by = 34, X = v => bx + v * S, Y = v => by + v * S;
          const st = pzCheck(pz);
          U.txt(c, '下層晶片（固定）', bx, 22, { size: 14, w: 700, color: '#1f4fb5' });
          c.fillStyle = '#dbe6f7'; c.fillRect(X(0), Y(0), PZ.BW * S, PZ.BH * S); c.strokeStyle = '#1f4fb5'; c.lineWidth = 2; c.strokeRect(X(0), Y(0), PZ.BW * S, PZ.BH * S);
          c.fillStyle = 'rgba(31,79,181,.18)'; for (let a = 0.75; a < PZ.BW - 0.5; a += 0.5) for (let b = 0.75; b < PZ.BH - 0.5; b += 0.5) c.fillRect(X(a) - 1.5, Y(b) - 1.5, 3, 3); // 接點格子
          PZ.tsv.forEach(tx => { c.fillStyle = 'rgba(179,38,30,.10)'; c.fillRect(X(tx - PZ.ko), Y(PZ.tsvY[0] - PZ.ko), 2 * PZ.ko * S, (PZ.tsvY[1] - PZ.tsvY[0] + 2 * PZ.ko) * S); for (let yy = PZ.tsvY[0]; yy <= PZ.tsvY[1] + 1e-6; yy += 0.5) U.dot(c, X(tx), Y(yy), 3.2, '#5b6878'); });
          U.txt(c, '供電穿孔＋禁區', X(PZ.tsv[0]), Y(PZ.tsvY[1] + PZ.ko) + 16, { align: 'center', size: 12.5, w: 700, color: '#5b6878' });
          const [hx, hy, hr] = PZ.hotB, gr = c.createRadialGradient(X(hx), Y(hy), 2, X(hx), Y(hy), hr * S); gr.addColorStop(0, 'rgba(224,49,49,.55)'); gr.addColorStop(1, 'rgba(224,49,49,0)'); c.fillStyle = gr; c.beginPath(); c.arc(X(hx), Y(hy), hr * S, 0, 7); c.fill();
          U.txt(c, '下層熱點', X(hx), Y(hy) + 5, { align: 'center', size: 12.5, w: 700, color: '#b3261e' });
          // 上層晶片
          const [dw, dh] = pz.r % 2 ? [PZ.TH, PZ.TW] : [PZ.TW, PZ.TH], tr = (lx, ly) => pzTr(pz, lx, ly);
          c.fillStyle = 'rgba(232,140,60,.28)'; c.fillRect(X(pz.x), Y(pz.y), dw * S, dh * S); c.strokeStyle = st[0] ? '#c9793b' : '#b3261e'; c.lineWidth = 2.5; c.setLineDash(pz.drag ? [6, 4] : []); c.strokeRect(X(pz.x), Y(pz.y), dw * S, dh * S); c.setLineDash([]);
          U.txt(c, '上層晶片', X(pz.x + dw) - 6, Y(pz.y + dh) - 8, { align: 'right', size: 14, w: 700, color: '#8a4b12' });
          for (let ly = PZ.pwr.y0; ly <= PZ.pwr.y1 + 1e-6; ly += 0.44) { const [px, py] = tr(PZ.pwr.x, ly); c.fillStyle = st[2] ? '#b3541e' : '#e03131'; c.fillRect(X(px) - 4, Y(py) - 4, 8, 8); }
          const [p0x, p0y] = tr(PZ.pwr.x, PZ.pwr.y0); U.txt(c, '供電接點', X(p0x) + 8, Y(p0y) - 6, { size: 12, w: 700, color: '#b3541e' });
          const an = pzRect(pz, PZ.ana); c.fillStyle = 'rgba(124,58,237,.35)'; c.fillRect(X(an[0]), Y(an[1]), (an[2] - an[0]) * S, (an[3] - an[1]) * S); c.strokeStyle = st[1] ? '#7c3aed' : '#e03131'; c.lineWidth = 2; c.strokeRect(X(an[0]), Y(an[1]), (an[2] - an[0]) * S, (an[3] - an[1]) * S);
          U.txt(c, '類比', X((an[0] + an[2]) / 2), Y((an[1] + an[3]) / 2) + 4, { align: 'center', size: 12, w: 700, color: '#4c1d95' });
          const [tx2, ty2] = tr(PZ.hotT[0], PZ.hotT[1]), g2 = c.createRadialGradient(X(tx2), Y(ty2), 2, X(tx2), Y(ty2), PZ.hotT[2] * S); g2.addColorStop(0, `rgba(232,89,12,${st[3] ? .5 : .8})`); g2.addColorStop(1, 'rgba(232,89,12,0)'); c.fillStyle = g2; c.beginPath(); c.arc(X(tx2), Y(ty2), PZ.hotT[2] * S, 0, 7); c.fill();
          U.txt(c, '上層熱點', X(tx2), Y(ty2) + 4, { align: 'center', size: 12, w: 700, color: '#8a3a0c' });
          // 右：四項檢查
          const rx = X(PZ.BW) + 26; let ry = 40, pass = 0;
          U.txt(c, '四項檢查', rx, 22, { size: 15, w: 700, color: '#17202b' });
          DES.forEach((d, k) => { const ok = st[k]; if (ok) pass++; U.dot(c, rx + 10, ry + 12, 9 + (ok ? 0 : Math.sin(t * 6)), ok ? '#2f9e44' : '#e03131'); U.txt(c, d.n, rx + 28, ry + 17, { size: 15.5, w: 700, color: '#17202b' }); U.txt(c, ok ? d.ok : d.bad, rx + 28, ry + 38, { size: 12.5, color: ok ? '#1f7a4d' : '#b3261e' }); ry += 66; });
          if (pass === 4) U.tag(c, '四項全綠：這樣擺可以疊 ✓', rx, ry + 10, { size: 15, color: '#1f7a4d' });
          const bad = st.findIndex(x => !x);
          U.$(el, '#dt-h').textContent = '一起設計：上層晶片擺哪裡？'; U.$(el, '#dt-r').textContent = `通過 ${pass} / 4`; U.$(el, '#dt-r').style.color = pass === 4 ? '#1f7a4d' : '#b3261e';
          U.$(el, '#dt-p').textContent = pass === 4 ? '接點、禁區、供電、熱點都對上了。實際設計時，兩顆晶片要一起規劃位置、一起模擬時序、電壓降、溫度和應力（業界有共同的描述格式，例如台積電的 3Dblox）。' : DES[bad].d;
        } else {
          // 測試流程：七站，第一排 4 站往右、第二排 3 站往左（蛇形），亮目前這一站
          const N = TFLOW.length, PR = 4, bw = (w - 40) / PR, bh = (h - 70) / 2;
          TFLOW.forEach((s, k) => {
            const col = k % PR, row = Math.floor(k / PR), x = 20 + (row ? PR - 1 - col : col) * bw, y = 20 + row * (bh + 30), onn = k === fi, done = k < fi;
            c.fillStyle = onn ? '#1f4fb5' : done ? '#eef3fc' : '#fff'; U.rrect(c, x + 8, y, bw - 16, bh, 10); c.fill(); c.strokeStyle = onn ? '#1f4fb5' : k === 3 ? '#e8590c' : '#c3ccd6'; c.lineWidth = onn ? 2.5 : k === 3 ? 2 : 1.2; c.stroke();
            U.txt(c, s.n, x + bw / 2, y + 30, { align: 'center', size: 18, w: 700, color: onn ? '#fff' : '#17202b' });
            U.txt(c, s.who, x + bw / 2, y + 56, { align: 'center', size: 13.5, color: onn ? '#dbe6fb' : '#5b6878' });
            // 小圖
            const ix = x + bw / 2, iy = y + bh * 0.68;
            const ink = onn ? '#fff' : '#7a8a9c';
            if (k === 0) { c.strokeStyle = ink; c.lineWidth = 2; c.strokeRect(ix - 40, iy - 14, 80, 28); for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(ix - 20 + q * 20, iy - 34); c.lineTo(ix - 20 + q * 20, iy - 14); c.stroke(); } }
            if (k === 1) for (let q = 0; q < 5; q++) { c.fillStyle = q === 2 ? '#e03131' : '#40c057'; c.fillRect(ix - 50 + q * 21, iy - 10, 16, 16); }
            if (k === 2) { U.box(c, 'si', ix - 40, iy, 80, 14); U.box(c, 'si', ix - 26, iy - 18 + 6 * Math.sin(t * 3) * (onn ? 1 : 0), 52, 14); }
            if (k === 3) { // 接合後檢測：掃描線掃過兩層，紅點是空洞
              U.box(c, 'si', ix - 40, iy, 80, 14); U.box(c, 'si', ix - 40, iy - 14, 80, 14);
              const sx2 = ix - 40 + ((onn ? t * 40 : 30) % 80); c.strokeStyle = '#ffd43b'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx2, iy - 24); c.lineTo(sx2, iy + 18); c.stroke();
              U.dot(c, ix + 14, iy, 3.5, '#e03131');
            }
            if (k === 4) { for (let q = 0; q < 3; q++) U.box(c, 'si', ix - 40 + q * 4, iy + 12 - q * 16, 80 - q * 8, 13); if (onn) { c.strokeStyle = '#ffd43b'; c.lineWidth = 2; c.beginPath(); c.moveTo(ix + 30, iy + 25); c.lineTo(ix + 30, iy - 22); c.stroke(); } }
            if (k === 5) { for (let q = 0; q < 4; q++) { c.fillStyle = q === 1 ? '#e03131' : ink; c.fillRect(ix - 40, iy - 18 + q * 9, 70, 6); } c.fillStyle = '#40c057'; c.fillRect(ix - 40, iy + 18, 70, 6); }
            if (k === 6) { c.fillStyle = onn ? '#fff' : '#3e4b5b'; U.rrect(c, ix - 30, iy - 18, 60, 36, 6); c.fill(); U.txt(c, 'FT', ix, iy + 6, { align: 'center', size: 15, w: 700, color: onn ? '#1f4fb5' : '#fff' }); }
            if (k < N - 1) { const nx = x + bw / 2, ny = y + bh / 2; if (k === PR - 1) U.arrow(c, nx, y + bh + 4, nx, y + bh + 26, '#9aa8b8', 2); else if (row) U.arrow(c, x + 6, ny, x - 6, ny, '#9aa8b8', 2); else U.arrow(c, x + bw - 6, ny, x + bw + 6, ny, '#9aa8b8', 2); }
          });
          U.$(el, '#dt-h').textContent = `測試流程 · ${TFLOW[fi].n}`; U.$(el, '#dt-r').textContent = ''; U.$(el, '#dt-p').textContent = TFLOW[fi].d;
        }
      });
    },
    notes: `【可略】整頁時間緊可略過，只講一句：「疊之前要先確認每一層都是好的，不然一層壞，整組報廢；疊完先量對準和空洞，再通電測；所以設計時就要預留測試的路。」

第二個代價：疊起來的晶片，設計和測試都要換一套想法。三個分頁依序看。

第一個分頁，疊法與良率。HBM 專題講過：疊越多層，良率相乘，這是 HBM 又難又貴的原因之一，右邊按鈕可以跳回去看。3DIC 多了一個選擇：怎麼疊。疊法有兩種。第一種，晶圓對晶圓，英文 W2W：兩整片晶圓直接面對面疊。最快、也對得最準，但上面那片的壞晶片會疊到下面那片的好晶片上。拖「每一層晶片的良率」和「疊幾層」：良率會相乘，85% 疊兩層只剩七成多，疊四層剩一半。紅格裡的數字是第幾層壞了，寫「接」的是接合本身失敗。切到第二種，晶片對晶圓，英文 C2W：每一顆先經第九章的 CP 測過，只拿好的、也就是 Known Good Die 來疊，良率幾乎只剩接合的損失。右邊的表格比一比：W2W 快，但上下晶片要一樣大，適合良率本來就很高的 3D NAND、影像感測器；C2W 慢，但上下可以不一樣大、不會疊到壞的，適合又大又貴的運算晶片，MI300 就是這種。台積電的 SoIC 兩種都有；HBM 則是一顆一顆疊上去，不是整片晶圓疊。另外 KGD 也不是百分之百，CP 會有少數漏網的壞晶片。

第二個分頁，一起設計，做成一個擺放拼圖。藍色是下層晶片，固定不動；橘色是上層晶片，可以拖、也可以按「轉 90°」。右邊四項檢查即時亮紅綠。第一，接點對齊：上下兩顆的接點位置要一模一樣，上層要整顆落在下層的接點區裡，放開時會自動對到最近的格子。第二，矽穿孔禁區：下層那兩排灰點是供電用的矽穿孔，周圍的矽會被拉扯、電晶體特性會變，所以留一圈禁區；上層最敏感的類比電路，紫色那塊，要離遠一點。第三，電要穿過下層：上層的電要從下層的供電穿孔送上來，上層左邊那排供電接點，要正好落在一排穿孔上。第四，熱點錯開：上層的熱點不要正好疊在下層的熱點上，上一頁的散熱問題才不會更糟。
請台下的人試試看：現在是兩紅兩綠。拖到左邊那排穿孔、熱點往下躲開，就四項全綠；也可以轉 180 度，換靠右邊那排。重點是四項會互相牽制：供電要靠近穿孔，類比又要離穿孔遠；所以兩顆晶片不能各畫各的，要一起規劃、一起模擬時序、電壓降、溫度和應力。業界有共同的描述格式，例如台積電推的 3Dblox，讓不同公司的設計工具看得懂同一個 3D 設計。

第三個分頁，測試流程，七站。第一站晶圓針測：真正的接點只有幾微米，探針扎不下去，所以要另外留比較大的測試墊，或在晶片裡做自我測試電路。第二站挑出好晶片，只拿 KGD 去疊，分得越細，整組越平均。第三站疊上去，接合本身也有良率。
第四站，橘框這一站，接合後檢測，這是量測的工作：疊完先不通電，先用看的。矽對紅外線是透明的，所以可以用紅外線穿過上面那顆，量上下兩顆對得準不準；用超音波掃描，找接合面有沒有空洞，混合鍵合那頁放灰塵撐出來的空洞，就是在這裡抓；必要時再用 X 光看接點。量到的偏差回饋給接合機台，修正下一批，就像第九章的 APC。
第五站疊後測試：中間那層摸不到，要靠第十章講過的 DFT，設計時預埋測試路徑，一層一層往上測，業界有 3D 測試的共同標準，也要測上下層的接點有沒有通。第六站，壞了能修嗎：記憶體會多做幾排備用格子，壞了就切過去，HBM 也有備用通道；邏輯晶片裡的 SRAM 也有備用行列，或者關掉壞的核心、降級出貨；但接合本身壞了救不回來，所以 KGD 更重要。第七站，封裝後做成品測試和燒機，就是第十章旅程的第七站。數字都是示意。

熱、設計、測試這三個代價看完了，下一頁把 3D 這一段收起來。`
  });

  /* ---------- 3D 小結：換到什麼、付出什麼、值不值得（③ 選產品看天平往哪邊倒） ---------- */
  const GAIN = [['頻寬更大', 'HBM 一疊上千條線'], ['距離更短', '上下只隔幾微米，耗電省百倍'], ['面積更小', '快取疊上去，佔地不變']];
  const COST = [['熱', '熱被關在一起，要一層一層解'], ['測試', '中間那層摸不到，要先挑好晶片'], ['設計綁在一起', '接點、供電、熱點都要對齊']];
  const WRAP = [
    { h: '換到什麼', p: '頻寬更大（HBM 一疊上千條線）、距離更短（上下只隔幾微米，每位元耗電比走電路板省約百倍）、面積更小（快取疊上去，佔地不變）。下面三張卡可以跳回去複習。' },
    { h: '付出什麼', p: '熱被關在一起（要從設計一路解到機房）、中間那層摸不到（要先挑好晶片、預埋測試路徑）、兩顆晶片綁在一起設計（接點、供電、熱點都要對齊）。' },
    { h: '值不值得', p: '' }
  ];
  // 「在哪一頁看過」：[標題, 一句話, 跳到哪一頁]
  const WR_LN = [
    [['頻寬更大', 'HBM 一疊上千條線', 'hbm1'], ['距離更短', '上下疊比走電路板省約百倍', 'why3d'], ['面積更小', '快取 32 → 96 MB，佔地不變', 'soic']],
    [['熱', '熱點、一層一層穿上去', 'therm3d'], ['測試', '先挑好晶片、疊完先量再測', 'dt3d'], ['設計綁在一起', '接點、禁區、供電、熱點', 'dt3d']]
  ];
  // ③ 各產品有多在乎每一項（0–3，示意）：g＝[頻寬, 距離, 面積]、c＝[熱, 測試, 設計]
  const PROD = [
    { n: 'AI 加速器', g: [3, 3, 2], c: [3, 2, 1], v: '值得：HBM＋SoIC 都用', d: '頻寬和耗電最值錢，一顆賣上萬美元，付得起散熱和測試的代價：HBM 疊記憶體、SoIC 疊運算，再放上 CoWoS（例：MI300）。' },
    { n: '高階 CPU', g: [1, 2, 3], c: [2, 2, 1], v: '值得，但只做部分型號', d: '要大快取、又不想晶片變大：3D V-Cache 把快取疊上去。熱會讓時脈低一點，所以只做部分型號（X3D）。' },
    { n: '手機晶片', g: [1, 2, 2], c: [3, 2, 2], v: '晶片疊晶片還不划算', d: '手機沒有風扇、很怕熱，又要便宜：記憶體用封裝疊封裝（PoP）放在上面，但晶片直接疊晶片（SoIC）還不划算。' },
    { n: 'IoT 小晶片', g: [0, 1, 1], c: [1, 2, 3], v: '不值得：2D 就夠', d: '量大、便宜最重要，效能要求低：一顆 2D 晶片、成熟製程就夠，疊起來只會多花設計和測試的錢。' }
  ];
  A({
    id: 'wrap3d', part: 3, minutes: 1.5, short: '3D 小結：換到什麼、付出什麼', eyebrow: EP, map: { set: '3d', at: 'wrap' },
    title: '3D 小結：疊起來換到什麼、付出什麼', en: '3D Trade-offs',
    thesis: '往上疊換到<b>頻寬、距離、面積</b>，也付出<b>熱、測試、設計綁在一起</b>的代價。所以 3D 不是每顆晶片都要用，<b>看產品值不值得</b>。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('wr-m', ['① 換到什麼', '② 付出什麼', '③ 值不值得'], 0)}<span id="wr-pk" hidden>${U.seg('wr-p', PROD.map(x => x.n), 0)}</span></div>${U.figHTML('wr-cv', '3D 的天平（示意）', '')}
        <div id="wr-ln" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px"></div></div>
      ${U.side({
        top: `<div class="card key"><h4 id="wr-h"></h4><div class="bigword" id="wr-b"></div><p id="wr-p0" style="font-size:17px;margin:4px 0 0"></p></div>`,
        meas: '3D 這一段一路要量：<b>厚度與翹曲</b> → <b>矽穿孔與空洞</b> → <b>銅墊凹陷、微粒</b> → <b>上下對準、接合空洞</b> → <b>熱點溫度、熱阻</b>',
        analogy: { icon: 'stack', t: '比喻', p: '蓋大樓：省地、上下樓快；但電梯、消防、空調都得從一開始就一起設計，不能蓋好再補。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#wr-cv'));
      let m = 0, pk = 0, ang = 0;
      const LN = U.$(el, '#wr-ln'), B = U.$(el, '#wr-b'), P0 = U.$(el, '#wr-p0');
      const sum = a => a.reduce((x, y) => x + y, 0), net = () => sum(PROD[pk].g) - sum(PROD[pk].c);
      const say = () => {
        U.$(el, '#wr-h').textContent = m === 2 ? `值不值得 · ${PROD[pk].n}` : WRAP[m].h;
        B.textContent = m === 2 ? PROD[pk].v : ''; B.style.color = m === 2 ? (net() > 0 ? '#1f7a4d' : '#b3261e') : '';
        P0.textContent = m === 2 ? PROD[pk].d : WRAP[m].p;
      };
      U.onSeg(el, 'wr-m', i => {
        m = i; U.$(el, '#wr-pk').hidden = i !== 2; LN.hidden = i === 2;
        if (i < 2) {
          LN.innerHTML = WR_LN[i].map(([a, b, go]) => {
            const to = Deck.slides.findIndex(s => s.id === go), nm = to < 0 ? '' : String(Deck.slides[to].short || '').replace(/（.*?）/g, '');
            return `<button class="btn" type="button" data-go="${go}" style="padding:8px 12px;font-size:14.5px;line-height:1.4"${to < 0 ? ' hidden' : ''}><span style="display:block;text-align:left"><b style="color:${i ? '#b3261e' : '#1f7a4d'}">${a}</b>　${b}<br><span style="color:var(--accent)">→ 第 ${to + 1} 頁：${nm}</span></span></button>`;
          }).join('');
          U.$$(LN, '[data-go]').forEach(b => { b.onclick = () => Deck.goId(b.dataset.go); });
        }
        say();
      });
      U.onSeg(el, 'wr-p', i => { pk = i; say(); });
      ctx.raf(dt => {
        c.clearRect(0, 0, w, h);
        const pr = PROD[pk], target = m === 0 ? 0.16 : m === 1 ? 0.04 : U.clamp(net() * 0.06, -0.2, 0.2); // 正值＝左邊（換到）比較重
        ang += (target - ang) * Math.min(1, dt * 4);
        const drop = 64, bh = 46, H0 = drop + 3 * (bh + 6) + 100, cy = Math.max(46, (h - H0 - (m === 2 ? 80 : 0)) / 2 + 10); // 天平放在畫面中間
        const cx = w / 2, L = Math.min(w * 0.33, 330), bw = Math.min(250, w * 0.3), foot = Math.min(h - 60, cy + H0 - 10);
        // 柱子與底座
        c.fillStyle = '#7a8a9c'; c.fillRect(cx - 5, cy, 10, foot - cy); c.fillRect(cx - 60, foot, 120, 10);
        const ends = [[cx - L * Math.cos(ang), cy + L * Math.sin(ang)], [cx + L * Math.cos(ang), cy - L * Math.sin(ang)]];
        c.strokeStyle = '#3e4b5b'; c.lineWidth = 6; c.beginPath(); c.moveTo(ends[0][0], ends[0][1]); c.lineTo(ends[1][0], ends[1][1]); c.stroke();
        U.dot(c, cx, cy, 9, '#3e4b5b');
        [[GAIN, '換到', '#1f7a4d', '#dff3e6', 1, pr.g], [COST, '付出', '#b3261e', '#fbe3e0', m >= 1 ? 1 : 0, pr.c]].forEach(([items, lab, col, bg, show, wt], s) => {
          const [ex, ey] = ends[s], top = ey + drop, py = top + 4 + 3 * (bh + 6) + 2, pw = bw + 28;
          // 吊線：從秤桿端點拉到秤盤兩角，秤盤才像掛在桿上
          c.strokeStyle = '#8a97a8'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(ex - pw / 2, py); c.lineTo(ex, ey); c.lineTo(ex + pw / 2, py); c.stroke();
          U.txt(c, lab, ex, top - 10, { align: 'center', size: 17, w: 700, color: col, bg: 'rgba(255,255,255,.9)' });
          items.forEach(([a, b], k) => {
            const y = top + 4 + k * (bh + 6);
            if (!show) { c.save(); c.setLineDash([6, 5]); c.fillStyle = 'rgba(255,255,255,.92)'; U.rrect(c, ex - bw / 2, y, bw, bh, 8); c.fill(); c.strokeStyle = '#c3ccd6'; c.lineWidth = 1.5; c.stroke(); c.restore(); U.txt(c, '？', ex, y + 30, { align: 'center', size: 20, w: 700, color: '#b6c0cc' }); return; }
            const wk = m === 2 ? wt[k] : 3;
            c.save(); c.globalAlpha = m === 2 ? 0.35 + 0.65 * wk / 3 : 1;
            c.fillStyle = bg; U.rrect(c, ex - bw / 2, y, bw, bh, 8); c.fill(); c.strokeStyle = col; c.lineWidth = 1.5; c.stroke(); U.txt(c, a, ex, y + 20, { align: 'center', size: 16, w: 700, color: col }); U.txt(c, b, ex, y + 38, { align: 'center', size: 12.5, color: '#3e4b5b' });
            c.restore();
            if (m === 2) for (let q = 0; q < 3; q++) U.dot(c, ex + bw / 2 - 12 - q * 11, y + 12, 4, q < wk ? col : '#d5dbe2');
          });
          c.fillStyle = '#9aa8b8'; c.fillRect(ex - pw / 2, py, pw, 6);
          if (!show) U.txt(c, '切到 ② 看付出什麼', ex, py + 28, { align: 'center', size: 14, color: '#8a97a8' });
        });
        if (m === 2) {
          U.txt(c, `${pr.n}：${pr.v}`, w / 2, foot + 40, { align: 'center', size: 19, w: 700, color: net() > 0 ? '#1f7a4d' : '#b3261e' });
          U.txt(c, `換到 ${sum(pr.g)} 分 vs 付出 ${sum(pr.c)} 分（點點＝這個產品有多在乎這一項，示意）`, w / 2, foot + 66, { align: 'center', size: 14, color: '#6a7888' });
        }
      });
    },
    notes: `這一頁把 3D 這一段收起來，不要略過，大約一分半。

天平左邊是換到的：頻寬更大，HBM 一疊上千條線；距離更短，上下只隔幾微米，每傳一個位元的耗電比走電路板省大約一百倍；面積更小，快取疊上去，佔地不變。下面三張卡各對應前面哪一頁，被問到可以直接跳回去。

切到第二個分頁，右邊是付出的：熱被關在一起，要從設計一路解到機房；中間那層摸不到，要先挑好晶片、預埋測試路徑，疊完先量對準和空洞；兩顆晶片綁在一起，要一起設計，就是剛剛的擺放拼圖。天平幾乎平了。

第三個分頁：值不值得，看產品。上面四個按鈕切產品，每一項旁邊的點點是這個產品有多在乎它，天平跟著倒。AI 加速器：頻寬和耗電最值錢，一顆賣上萬美元，付得起散熱和測試，所以 HBM 和 SoIC 都用，天平往換到那邊倒。高階 CPU：要大快取又不想晶片變大，值得，但熱會讓時脈低一點，所以 AMD 只做部分型號，叫 X3D。手機晶片：沒有風扇、很怕熱，又要便宜，記憶體是用封裝疊封裝放在上面，但晶片直接疊晶片還不划算，天平往付出那邊倒。IoT 小晶片：便宜最重要，2D 就夠。點點的分數是示意，重點是同一套技術，產品不同答案就不同。

右邊是 3D 這一段一路上要量的東西：從厚度、翹曲，到矽穿孔和空洞、銅墊凹陷和微粒，再到上下對準，最後是熱點溫度。

最後留一個問題：封裝裡面，晶片已經接得夠近了；可是訓練 AI 要上萬顆 GPU 一起算，封裝和封裝之間呢？下一段看光。`
  });
})();
