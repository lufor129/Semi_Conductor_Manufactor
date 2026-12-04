/* 第三部分 ① 先進封裝：HBM 專題（11 頁，3D 段的開頭：接在 2.5D 最後一頁 cowcmp 之後、3DIC 開頭 why3d 之前；頁序在 index.html 用 Deck.move 調整）
   主軸：HBM 的目的是「快」。① hbm1 為了快 → ② pkg4 疊起來為什麼就快（五步因果鏈）→ ③ hbm2 誰賺錢
   技術：④ hbmx 拆開看（全貌樞紐）→ ⑤ hbmd DRAM（可略）→ ⑥ pkg4b 矽穿孔 → ⑦ hbmc 難又貴 → ⑧ hbmm 怎麼疊 → ⑨ hbmq 要量什麼
   未來：⑩ hbm4 HBM4 → ⑪ hbmf 下一步（結尾接 3DIC）
   ②④⑥⑩ 共用 js/widgets/hbm3d.js 的 3D 模型；每頁 s-body 上方有自己的 11 格路線條，右上角另有 3D 段小地圖（亮在 HBM） */
(function () {
  const A = Deck.add.bind(Deck);
  const EP = '第三部分 · HBM 專題';
  const ROUTE = [['hbm1', '為了快'], ['pkg4', '疊了為何快'], ['hbm2', '誰賺錢'], ['hbmx', '拆開看'], ['hbmd', 'DRAM', 1], ['pkg4b', '矽穿孔'], ['hbmc', '難又貴'], ['hbmm', '怎麼疊'], ['hbmq', '要量什麼'], ['hbm4', 'HBM4'], ['hbmf', '下一步']];
  const NUM = '①②③④⑤⑥⑦⑧⑨⑩⑪';
  const routeHTML = id => `<nav class="hroute" aria-label="HBM 專題路線"><b>HBM 專題</b>${ROUTE.map(([k, n, opt], i) =>
    `<span class="${k === id ? 'on' : ''}"${k === id ? '' : ` data-go="${k}" title="跳到：${n}"`}>${NUM[i]} ${n}${opt ? '<i>（可略）</i>' : ''}</span>`).join('')}</nav>`;
  const goBtn = (id, t) => `<button type="button" class="btn" data-go="${id}">${t} →</button>`;
  const wireGo = box => U.$$(box, '[data-go]').forEach(b => { b.onclick = () => Deck.goId(b.dataset.go); });
  /* 每頁共用：路線條、3D 小地圖、⌂ 回全貌（④ 之後）、跳頁按鈕 */
  function P(o) {
    const n = ROUTE.findIndex(r => r[0] === o.id), r = o.render, ini = o.init;
    Object.assign(o, { part: 3, eyebrow: EP, map: { set: '3d', at: 'hbm', sub: `${n + 1}／11 ${ROUTE[n][1]}` } });
    if (n > 3) o.hub = 'hbmx';
    o.render = i => routeHTML(o.id) + r(i);
    o.init = (el, ctx) => { wireGo(el); ini && ini(el, ctx); };
    A(o);
  }
  const fig3d = (id, title, right) => `<div class="fig grow"><div class="fig-title"><span id="${id}-t">${title || ''}</span><span>${right || '拖曳旋轉 · 滾輪縮放 · 厚度放大示意'}</span></div><div class="fig-canvas" id="${id}"></div></div>`;
  const nice = r => r >= 1000 ? Math.round(r / 100) * 100 : r >= 100 ? Math.round(r / 10) * 10 : Math.round(r);
  const K = { core: '#f2cf8f', core2: '#e6bd70', tsv: '#c9793b', fill: '#f1e3a8', base: '#b7c3d6', baseL: '#5f8fe0', gpu: '#9fb5e3', intp: '#a9bcd0', sub: '#6f8f5a', bump: '#8c939b', good: '#1f7a4d', bad: '#b3261e', warn: '#a8660a' };

  /* ======================= ① 為了快：打字速度 ======================= */
  const MODEL = 70; // 中模型 70 GB（約 700 億個參數）；假設三種記憶體都裝得下，只比「快」
  const MEMS = [
    { n: '一般顯示卡記憶體', s: 'GDDR7', bw: 1.79, d: '高階顯示卡（16 顆 GDDR7）每秒搬 1.8 TB' },
    { n: 'HBM3E × 8 疊', s: 'HBM3E', bw: 8, d: 'NVIDIA B200（8 疊 HBM3E）每秒搬 8 TB' },
    { n: 'HBM4 × 8 疊', s: 'HBM4', bw: 19.2, d: 'NVIDIA Rubin（8 疊 HBM4）每秒搬 19.2 TB' }
  ];
  const SENT = '晶片越做越小，資料卻越搬越多；記憶體夠快，AI 才打得快。';
  const SLOW = 30; // 慢動作倍數：每「掃完一遍」＝打出一個字
  P({
    id: 'hbm1', minutes: 3, short: 'HBM 只為一件事：快（HBM 專題開頭）',
    title: 'HBM 只為一件事：快', en: 'Why HBM: Speed',
    thesis: 'HBM 是<b>往上疊最成熟的例子</b>，而它疊起來只為一件事：<b>快</b>。大型語言模型每打出一個字，都要把整個模型從記憶體讀一遍給 GPU：記憶體<b>每秒搬多少</b>，決定 AI 打字多快。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('h1-mm', MEMS.map(m => m.n), 0)}</div>${U.figHTML('h1-cv', `左：記憶體裡的模型（${MODEL} GB，一格 2 GB）　右：GPU`, `慢動作：放慢 ${SLOW} 倍`)}</div>
      ${U.side({
        top: `<div class="card key"><h4>每秒最多打幾個字（一個人用、理想上限）</h4><div class="bigword" id="h1-r"></div><p id="h1-d" style="font-size:16px;margin:4px 0 0"></p></div>`,
        meters: [['h1-m1', '打字速度'], ['h1-m2', 'GPU 真的在算']],
        points: ['AI 打字的速度卡在記憶體<b>每秒搬多少</b>：GPU 大部分時間都在等資料', '同一個模型換成 HBM，打字<b>快 4–11 倍</b>：HBM 的目的就是<b>快</b>'],
        fact: { v: '每 2 年：算力 ×3、頻寬 ×1.6', d: '過去 20 年伺服器的運算能力長得比記憶體頻寬快很多，這就是「記憶體牆」（Gholami 等，2024）' },
        analogy: { icon: 'stack', t: '比喻', p: '每寫一個字，都要把整套百科全書翻一遍：書搬得越快，字寫得越快。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#h1-cv'));
      let mm = 0, ph = 0, typed = 0, cur = { bw: 1.79 };
      const upd = () => {
        const R = MEMS[mm], rate = R.bw * 1000 / MODEL;
        U.$(el, '#h1-r').innerHTML = `約 ${nice(rate).toLocaleString()} 字／秒`;
        U.$(el, '#h1-d').textContent = `${R.d}：每秒能把 ${MODEL} GB 的模型讀 ${nice(rate)} 遍，每讀一遍打出一個字。`;
        U.setMeter(el, 'h1-m1', rate / 280, nice(rate).toLocaleString(), mm ? 'good' : 'warn');
        U.setMeter(el, 'h1-m2', 0.012, '<1%', 'warn');
        typed = 0;
      };
      U.onSeg(el, 'h1-mm', i => { mm = i; upd(); });
      const L = 16, RW = w * 0.6, top = 44, rows = 5, cols = 7, cells = MODEL / 2, cs = Math.min((RW - L) / cols, (h - top - 64) / rows), gx = w * 0.72, gw = w - 16 - gx;
      ctx.raf((dt, t) => {
        const R = MEMS[mm];
        cur.bw = U.lerp(cur.bw, R.bw, Math.min(1, dt * 6));
        ph += dt * (R.bw * 1000 / MODEL) / SLOW; while (ph >= 1) { ph -= 1; typed = (typed + 1) % (SENT.length + 6); }
        c.clearRect(0, 0, w, h);
        U.txt(c, `${R.s}　模型：${MODEL} GB（黃格）`, L, 22, { size: 15, w: 700, color: '#17202b' });
        for (let k = 0; k < cells; k++) {
          const x = L + (k % cols) * cs, y = top + Math.floor(k / cols) * cs;
          c.fillStyle = '#fff'; c.fillRect(x + 1, y + 1, cs - 3, cs - 3); c.strokeStyle = '#b8c4d2'; c.lineWidth = 1; c.strokeRect(x + 1.5, y + 1.5, cs - 4, cs - 4);
          c.fillStyle = k % 2 ? K.core : K.core2; c.fillRect(x + 4, y + 4, cs - 9, cs - 9);
          if (k === Math.floor(ph * cells)) { c.fillStyle = 'rgba(31,79,181,.55)'; c.fillRect(x + 2, y + 2, cs - 5, cs - 5); }
        }
        U.txt(c, '藍色方塊：正在讀的那一格；掃完一遍 → 打出一個字', L, top + rows * cs + 24, { size: 14.5, color: '#3e4b5b' });
        U.txt(c, '假設三種記憶體都裝得下這個模型（一般顯示卡其實只有 32 GB，要拆到好幾張卡）', L, top + rows * cs + 48, { size: 13, color: '#6a7888' });
        // 記憶體到 GPU 的路：寬度跟頻寬成正比
        const py = top + rows * cs / 2, pw = 4 + cur.bw * 1.6, x0 = L + cols * cs + 6;
        c.fillStyle = 'rgba(201,121,59,.25)'; c.fillRect(x0, py - pw / 2, gx - x0, pw);
        for (let k = 0; k < Math.round(cur.bw * 1.2) + 2; k++) { const f = (t * 0.8 + k / (cur.bw * 1.2 + 2)) % 1; U.dot(c, U.lerp(x0, gx, f), py + ((k * 37) % 9 - 4) / 9 * pw * 0.7, 3, '#f2a93b'); }
        U.txt(c, `每秒 ${R.bw} TB`, (x0 + gx) / 2, py - pw / 2 - 8, { align: 'center', size: 14, w: 700, color: '#b3541e' });
        // GPU 與打出來的字
        U.box(c, K.gpu, gx, top, gw, rows * cs); U.txt(c, 'GPU', gx + gw / 2, top + 24, { align: 'center', size: 17, w: 700, color: '#17202b' });
        const s = SENT.slice(0, Math.min(typed, SENT.length)), per = Math.max(4, Math.floor((gw - 20) / 19));
        for (let r = 0; r * per < s.length; r++) U.txt(c, s.slice(r * per, (r + 1) * per), gx + 10, top + 58 + r * 26, { size: 17, color: '#17202b' });
        if (t % 1 < .5) { const r = Math.floor(s.length / per), x = gx + 10 + (s.length % per) * 17.5; c.fillStyle = '#17202b'; c.fillRect(x, top + 42 + r * 26, 2, 20); }
      });
    },
    src: 'NVIDIA B200／Rubin、RTX 5090 規格頁；Databricks〈LLM Inference Performance Engineering〉（2023）；字／秒＝頻寬 ÷ 模型大小，單人使用的理想上限，不含其他開銷',
    notes: `HBM 專題開頭。2.5D 看完，接下來換 3D，也就是往上疊。最成熟的例子就在 2.5D 那張圖裡：GPU 旁邊那幾疊 HBM，是記憶體一層一層疊起來的。整個專題先記住一句話：HBM 疊起來，只為一件事，就是快。

為什麼 AI 這麼需要快？先講大型語言模型怎麼「打字」。它每次只打出一個字，正式名稱叫 token，大致就是一個字。每打一個字，都要把整個模型，也就是幾百億個參數，從記憶體讀一遍給 GPU 算。模型存成每個參數 1 個位元組的話，700 億個參數就是 70 GB，畫面左邊的黃格子就是這 70 GB。

所以記憶體每秒能搬多少，決定每秒能讀幾遍，也就是每秒能打幾個字。算法很簡單：每秒能搬的量除以模型大小。

現在畫面是最基本的狀態：一般顯示卡記憶體。高階顯示卡用 16 顆 GDDR7，每秒搬 1.8 TB，所以每秒最多把 70 GB 讀二十幾遍，打二十幾個字。畫面是放慢 30 倍的慢動作，藍色方塊掃完一遍黃格子，右邊就多一個字。下面小字要講一下：一般顯示卡其實只有 32 GB，裝不下這個模型；這裡先假設都裝得下，只比快慢。

換成 B200 的 8 疊 HBM3E，每秒 8 TB，大約每秒一百多個字，快了 4 倍多。再換成 Rubin 的 HBM4，每秒 19.2 TB，大約每秒兩百七十個字，是一般顯示卡記憶體的 11 倍。中間那條路變寬，就是頻寬變大。

這裡的「快」是指每秒搬得多，不是單趟比較快。HBM 每取一筆資料要等的時間，其實和一般記憶體差不多；它快在同時開上千條線一起搬，像把小路拓寬成上千線道，車速沒變，但每秒通過的車多很多。

看右邊第二個量表：不管換哪種記憶體，GPU 真正在算的時間都不到 1%，其他時間都在等資料。這就是所謂的「記憶體牆」：GPU 的算力這 20 年長得比記憶體頻寬快很多。實際上服務很多人時會把很多人的問題一起算，讀一遍可以服務很多人，但「搬得夠不夠快」仍然是上限。

所以 AI 晶片旁邊一定圍著 HBM。那為什麼把記憶體疊起來，就能這麼快？下一頁一步一步看。`
  });

  /* ======================= ③ 財報：記憶體三家 vs 台積電 ======================= */
  const CO = [['台積電', '#1f4fb5'], ['SK 海力士', '#e8590c'], ['三星半導體部門', '#7a52c7'], ['美光', '#1f7a4d']];
  // 單位：十億美元、%；[Revenue, Operating Income, Operating Margin]
  const FIN = {
    y: { lab: ['2023', '2024', '2025'], d: [
      [[69.3, 29.5, 42.6], [90.1, 41.1, 45.7], [122.4, 62.2, 50.8]],
      [[25.1, -5.9, -24], [48.5, 17.2, 35], [68.3, 33.2, 49]],
      [[51.0, -11.4, -22], [81.5, 11.1, 14], [91.5, 17.5, 19]],
      [[15.5, -5.7, -37], [25.1, 1.3, 5], [37.4, 9.8, 26]]] },
    q: { lab: ['2026 Q1', '2026 Q2', '2026 Q3'], d: [
      [[35.9, 20.9, 58.1], [40.2, 24.3, 60.3], [46.7, 27.4, 58.7]],
      [[35.9, 25.7, 72], [52.9, 40.3, 76], [73.9, 58.8, 80]],
      [[55.8, 36.7, 66], [85.0, 59.4, 70], [103.9, 75.2, 72]],
      [[23.9, 16.1, 68], [41.5, 33.3, 80], [54.2, 43.8, 81]]] }
  };
  const METRIC = ['Revenue', 'Operating Income', 'Operating Margin'];
  const HEAD = {
    y: [['2023 → 2025：大家都在長', 'Revenue：台積電約 1.8 倍、SK 海力士約 2.7 倍、美光約 2.4 倍、三星半導體約 1.8 倍。'],
      ['2023 年，三家記憶體廠都虧錢', '記憶體景氣循環很大：2023 年供過於求、價格崩跌；2024 年起 AI 伺服器和 HBM 帶動，三家轉虧為盈。台積電每年都穩穩賺。'],
      ['台積電穩在 40–50%', '記憶體廠大起大落：SK 海力士從 −24% 一路到 49%，美光從 −37% 到 26%。']],
    q: [['2026 Q3：三星半導體約 1,039 億美元', '單季 Revenue，三星半導體部門和 SK 海力士都超過台積電（約 467 億美元）。'],
      ['2026 Q2 起，三家單季 Operating Income 都超過台積電', 'Q3：三星半導體約台積電的 2.7 倍、SK 海力士約 2.1 倍、美光約 1.6 倍。'],
      ['記憶體廠 Operating Margin 70–80%', '比台積電（約 60%）還高：記憶體嚴重缺貨，一般 DRAM 和 HBM 價格都大漲。']]
  };
  P({
    id: 'hbm2', minutes: 2.5, short: '記憶體三家 vs 台積電：財報',
    title: '記憶體三家 vs 台積電：AI 讓記憶體廠從虧錢到賺翻', en: 'Memory Makers vs TSMC',
    thesis: '只看全公司財報。2023 年三家記憶體廠都<b>虧錢</b>；2024 年起 HBM 和 AI 伺服器帶動，到 <b>2026 年第二季起，三家的單季 Operating Income 都超過台積電</b>。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('h2-p', ['年度 2023–2025', '2026 每一季'], 0)}${U.seg('h2-k', METRIC, 0)}</div>${U.figHTML('h2-cv', '', '單位：億美元（依各期平均匯率換算）')}</div>
      ${U.side({
        top: `<div class="card key"><h4 id="h2-h">重點</h4><div class="bigword" id="h2-t" style="font-size:25px"></div><p id="h2-d" style="font-size:16px;margin:4px 0 0"></p></div>`,
        extra: `<div class="card alt"><h4>怎麼比才公平</h4><p style="font-size:14.5px;margin:0"><b>三星</b>只看半導體部門，裡面也含晶圓代工（沒有單獨公布記憶體）。<b>美光</b>的會計季比日曆早約一個月（「2026 Q1」欄是 2025 年 12 月到 2026 年 2 月）。<b>匯率</b>：韓元、新台幣依各期平均匯率換成美元。<b>2026 的暴增不只靠 HBM</b>：一般 DRAM 也因為缺貨大漲。</p></div>`,
        points: ['記憶體是景氣循環產業：缺貨大賺、過剩大虧', 'HBM 是記憶體廠這波最重要的產品之一'],
        analogy: { icon: 'money', t: '比喻', p: '記憶體像蔬果批發：缺貨時價格一飛衝天，盛產時血本無歸。晶圓代工比較像訂做西裝：先談好價格，比較穩。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#h2-cv'));
      let pv = 'y', k = 0; const cur = CO.map(() => [0, 0, 0]);
      const upd = () => {
        const H = HEAD[pv][k]; U.$(el, '#h2-h').textContent = (pv === 'y' ? '年度' : '2026 每季') + ' · ' + METRIC[k];
        U.$(el, '#h2-t').textContent = H[0]; U.$(el, '#h2-d').textContent = H[1];
      };
      U.onSeg(el, 'h2-p', i => { pv = i ? 'q' : 'y'; upd(); });
      U.onSeg(el, 'h2-k', i => { k = i; upd(); });
      const fmt = v => k === 2 ? `${Math.round(v)}%` : Math.round(v * 10).toLocaleString();
      ctx.raf(dt => {
        const F = FIN[pv], all = F.d.flat().map(x => x[k]);
        const vmax = k === 2 ? 90 : Math.ceil(Math.max(...all) / 20) * 20, vmin = k === 2 ? -40 : Math.min(0, Math.floor(Math.min(...all) / 10) * 10);
        const L = 56, R = w - 12, T = 46, B = h - 40, y = v => T + (vmax - v) / (vmax - vmin) * (B - T), gw = (R - L) / 3, bw = gw / 6;
        c.clearRect(0, 0, w, h);
        CO.forEach(([n, col], ci) => { c.fillStyle = col; c.fillRect(L + ci * 190, 10, 14, 14); U.txt(c, n + (ci === 3 && pv === 'q' ? '（會計季）' : ''), L + ci * 190 + 20, 22, { size: 14.5, color: '#17202b' }); });
        const step = k === 2 ? 20 : vmax > 80 ? 20 : 10;
        for (let v = Math.ceil(vmin / step) * step; v <= vmax; v += step) {
          c.strokeStyle = v === 0 ? '#17202b' : '#e3e8ef'; c.lineWidth = v === 0 ? 1.5 : 1; c.beginPath(); c.moveTo(L, y(v)); c.lineTo(R, y(v)); c.stroke();
          U.txt(c, k === 2 ? v + '%' : (v * 10).toLocaleString(), L - 6, y(v) + 5, { align: 'right', size: 13, color: '#6a7888' });
        }
        F.lab.forEach((lb, pi) => {
          U.txt(c, lb, L + gw * (pi + .5), B + 26, { align: 'center', size: 16, w: 700, color: '#17202b' });
          CO.forEach(([, col], ci) => {
            const v = F.d[ci][pi][k], key = pi; cur[ci][key] = U.lerp(cur[ci][key], v, Math.min(1, dt * 7));
            const cv = cur[ci][key], x = L + gw * pi + bw * (ci + 1), y0 = y(0), y1 = y(cv);
            c.fillStyle = col; c.globalAlpha = cv < 0 ? .55 : 1; c.fillRect(x, Math.min(y0, y1), bw - 6, Math.abs(y1 - y0)); c.globalAlpha = 1;
            if (cv < 0) { c.strokeStyle = K.bad; c.lineWidth = 1.5; c.strokeRect(x + .5, y0, bw - 7, y1 - y0); }
            U.txt(c, fmt(v), x + (bw - 6) / 2, cv < 0 ? y1 + 16 : y1 - 6, { align: 'center', size: 13, w: 700, color: cv < 0 ? K.bad : '#17202b' });
          });
        });
        // 台積電當參考線
        if (k === 1 && pv === 'q') F.lab.forEach((_, pi) => { const v = F.d[0][pi][1], yy = y(v); c.strokeStyle = '#1f4fb5'; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(L + gw * pi + bw * .6, yy); c.lineTo(L + gw * (pi + 1) - bw * .4, yy); c.stroke(); c.setLineDash([]); });
      });
    },
    src: '台積電、SK 海力士、三星電子（半導體部門 DS）財報新聞稿；美光 SEC 8-K（會計年度 FY2023–FY2026）；韓元、新台幣依各期平均匯率換算美元',
    notes: `前兩頁看到：AI 要快，HBM 靠疊起來做到快。這麼重要的東西，做 HBM 的公司賺了多少？這一頁只看全公司的財報：Revenue、Operating Income、Operating Margin，拿三家記憶體廠和台積電比。

先看年度 Revenue。2023 到 2025 年，四家都在長，其中 SK 海力士長最快，大約 2.7 倍。切到 Operating Income：2023 年三家記憶體廠全部虧錢，紅框的長條在零以下。記憶體是景氣循環很大的產業，2023 年供過於求，價格崩跌。2024 年起，AI 伺服器和 HBM 帶動，三家轉虧為盈。台積電則是每一年都穩穩賺。切到 Operating Margin：台積電穩在 40 到 50%；記憶體廠大起大落，SK 海力士從負 24% 一路到 49%。

切到 2026 每一季，再看 Operating Income，虛線是台積電。第一季，SK 海力士和三星半導體已經超過台積電；第二季起，三家都超過；第三季，三星半導體大約是台積電的 2.7 倍，SK 海力士 2.1 倍，美光 1.6 倍。Operating Margin 也到 70、80%，比台積電還高。

右邊橘色卡片要講清楚，比較才公平。三星沒有單獨公布記憶體的數字，只能用整個半導體部門，裡面也包含晶圓代工。美光的會計季比日曆早大約一個月。韓元、新台幣都依各期平均匯率換成美元，匯率一動，數字也會動。最重要的一點：2026 年的暴增不只是 HBM，一般 DRAM 也因為產能被 HBM 排擠、嚴重缺貨而大漲。

所以 HBM 是記憶體廠這波最重要的產品之一，也是台積電的合作夥伴：GPU 和中介層是台積電做的，旁邊的 HBM 是記憶體廠做的。那一疊 HBM 裡面到底長什麼樣？下一頁把它拆開來看。`
  });

  /* ======================= ② 疊起來為什麼就快（五步因果鏈，3D stepper） ======================= */
  // 每一步：3D 場景 set、鏡頭 view、圖標題 ft、資料線量表 ln、記憶體容量量表 gb（[比例, 文字, 色]）
  const P4S = [
    { t: '電路板：線粗，只拉得出 512 條', d: '一般顯示卡把 16 顆記憶體攤在電路板上，離 GPU 好幾公分。每顆 32 條線，共 512 條。每條線已經跑得很快，再快就太耗電；電路板的線和接點又粗，512 條差不多到頂。',
      set: { mode: 'board', flow: true, cut: false }, view: { th: .55, ph: .9, d: 140, tx: 0, ty: 0, tz: 0 }, ft: '一般顯示卡：16 顆記憶體攤在電路板上（示意）',
      ln: [512 / 8192, '512', 'warn'], gb: [32 / 192, '32 GB', 'warn'] },
    { t: '搬上矽中介層：線細約 100 倍', d: '把記憶體搬到 GPU 旁邊的矽中介層上，只隔 1–2 mm。中介層的線比電路板細約 100 倍，每個位置都拉得出 1,024 條線。問題來了：GPU 旁邊只有 8 個位置，每個位置平放一片，只有約 3 GB。',
      set: { mode: 'flat', flatN: 1, flow: true, cut: false }, view: { th: .5, ph: .95, d: 80, tx: 0, ty: 3, tz: 0 }, ft: '記憶體搬上矽中介層，緊貼 GPU（只畫兩個位置，實際 8 個）',
      ln: [1, '8,192', 'good'], gb: [24 / 192, '24 GB', 'warn'] },
    { t: '要更多容量？攤平放不下', d: '每個位置要 8 片才有 24 GB。攤平排開要 8 倍面積：中介層只放得下 2 片，其他都掉到外面（紅色）；就算把中介層做大，外圈離 GPU 也遠了，線又變長。',
      set: { mode: 'flat', flatN: 8, flow: true, cut: false }, view: { th: .45, ph: .72, d: 135, tx: 0, ty: 2, tz: 0 }, ft: '每個位置攤平放 8 片：中介層放不下',
      ln: [1, '8,192', 'good'], gb: [1, '放不下', 'bad'] },
    { t: '往上疊：一小塊地方 24 GB', d: '把 8 片疊成一疊，只佔一片的面積，一樣緊貼 GPU。8 個位置 × 24 GB＝192 GB，8,192 條線一起搬，每秒 8 TB：這就是 B200。',
      set: { mode: 'cowos', stacks: 2, layers: 8, flow: true, cut: false }, view: { th: .5, ph: .95, d: 78, tx: 0, ty: 3, tz: 0 }, ft: '疊成 HBM：每疊 8 層，緊貼 GPU（只畫兩疊，實際 8 疊）',
      ln: [1, '8,192', 'good'], gb: [1, '192 GB', 'good'] },
    { t: '上下怎麼接？矽穿孔', d: '疊起來之後，每一片都打上千個矽穿孔，上下用很短的直線接通；不用像傳統疊晶片那樣從邊緣拉線繞下來（線少又長）。⑥ 會細看怎麼做。',
      set: { mode: 'cowos', stacks: 1, layers: 8, flow: false, cut: true }, view: { th: .15, ph: 1.15, d: 42, tx: 8, ty: 6, tz: 0 }, ft: '切一刀：橘色細柱就是矽穿孔',
      ln: [1, '8,192', 'good'], gb: [1, '192 GB', 'good'] }
  ];
  P({
    id: 'pkg4', minutes: 3.5, short: '疊起來為什麼就快：因為才拉得出上千條線',
    title: '疊起來為什麼就快？因為才拉得出上千條線', en: 'Why Stacking Makes HBM Fast',
    thesis: '疊起來本身不會讓資料跑得更快，<b>快來自線多</b>。線要多，就得用矽中介層上的細線、<b>貼著 GPU</b>；GPU 旁邊位置很少，記憶體只好<b>往上疊</b>，再用矽穿孔上下接通。按下一步，一步一步看。',
    render: () => `<div class="s-body">
      <div class="col">${fig3d('p4-host', '')}${U.stepperHTML('p4-st')}</div>
      ${U.side({
        top: `<div class="card key"><h4>每秒搬多少 ＝ 線有幾條 × 每條線多快</h4>
          <table class="t" style="font-size:14.5px;margin:2px 0"><thead><tr><th></th><th>線有幾條</th><th>每條線每秒</th><th>每秒搬</th></tr></thead>
          <tbody><tr><td>顯示卡 RTX 5090</td><td>512</td><td>280 億個 0／1</td><td>1.8 TB</td></tr>
          <tr><td>AI 晶片 B200</td><td><b>8,192</b></td><td>約 80 億個</td><td><b>8 TB</b></td></tr></tbody></table>
          <p style="font-size:15px;margin:2px 0 0">HBM 每條線反而<b>慢 3 倍多</b>，贏在線<b>多 16 倍</b>。</p></div>`,
        meters: [['p4-ln', '資料線（條）'], ['p4-gb', '記憶體容量']],
        extra: `<div style="display:flex;gap:8px;flex-wrap:wrap">${goBtn('pkg4b', '⑥ 矽穿孔怎麼做')}</div>`,
        analogy: { icon: 'stack', t: '比喻', p: '書桌旁只有一小塊地：要放很多書、又要拿得快，只好把書架往上疊，再開上千扇小門。' }
      })}</div>`,
    init(el, ctx) {
      const m3 = window.HBM3D && HBM3D.mount(U.$(el, '#p4-host'), ctx, Object.assign({ base: 'std', layers: 8 }, P4S[0].set, { view: P4S[0].view }));
      U.stepper(el, 'p4-st', P4S, k => {
        const s = P4S[k];
        U.$(el, '#p4-host-t').textContent = s.ft;
        U.setMeter(el, 'p4-ln', ...s.ln); U.setMeter(el, 'p4-gb', ...s.gb);
        if (m3) { m3.set(s.set); m3.view(s.view); }
      }, ctx, { interval: 3800 });
    },
    src: 'NVIDIA B200 規格頁；RTX 5090 規格（512 條資料線、每條每秒 28 Gb）；JEDEC HBM3E／GDDR7 規格；SK 海力士 Newsroom；「細約 100 倍」「8 倍面積」為量級示意',
    notes: `上一頁說 HBM 的目的是快。那為什麼把記憶體疊起來，就能快？先講結論：疊起來本身不會讓資料跑得更快；快來自線多，而疊起來，才拉得出這麼多線。這一頁分五步看，畫面是 3D 模型，可以拖曳旋轉。

先看右上角的公式：每秒搬多少，等於線有幾條乘上每條線多快。一般顯示卡 RTX 5090 有 512 條線，每條線每秒傳 280 億個 0 或 1，合起來每秒 1.8 TB。AI 晶片 B200 的 HBM，每條線其實比較慢，每秒大約 80 億個，慢了 3 倍多；但它有 8,192 條線，多了 16 倍，所以每秒 8 TB。HBM 走的是「線多」這條路。

第一步，電路板。一般顯示卡把 16 顆記憶體攤在電路板上，圍著 GPU，離好幾公分。每顆 32 條線，共 512 條。想再快有兩條路：一是每條線再跑更快，但已經很快了，再快就太耗電、訊號也會失真；二是拉更多線，可是電路板上的線和接點都很粗，512 條差不多到頂。

第二步，搬上矽中介層。2.5D 講過，矽中介層上的線是用晶圓廠的方法做的，比電路板細大約 100 倍，所以每個位置拉得出 1,024 條線。記憶體也緊貼 GPU，只隔一兩毫米，線短、省電。但問題來了：GPU 旁邊只有 8 個位置，每個位置平放一片記憶體，一片只有大約 3 GB，8 個位置加起來才 24 GB，連上一頁的中模型都裝不下。畫面為了清楚，只畫兩個位置。

第三步，攤平放不下。每個位置要 8 片才有 24 GB。攤平排開，要 8 倍的面積：中介層只放得下 2 片，其他紅色的都掉到外面。就算把中介層做得更大，外圈的記憶體離 GPU 也遠了，線又變長，回到電路板的老問題。

第四步，往上疊。把 8 片疊成一疊，只佔一片的面積，一樣緊貼 GPU。8 個位置、每個 24 GB，共 192 GB；8,192 條線一起搬，每秒 8 TB。這就是 B200。

第五步，上下怎麼接？疊起來之後，上面幾片的資料要傳到最下面。傳統疊晶片是從邊緣拉細金屬線繞下來，線少又長；HBM 在每一片晶片上打上千個矽穿孔，上下用很短的直線直接接通。橘色細柱就是矽穿孔，後面第六頁會細看怎麼做。

所以一句話：快來自線多；線多要靠中介層的細線，貼著 GPU 的位置很少，只好往上疊；疊起來，再用矽穿孔接通。HBM 這麼關鍵，做它的公司賺了多少？下一頁看財報。`
  });

  /* ======================= ④ 拆開看（全貌樞紐） ======================= */
  const PART = {
    mold: { t: '封膠', d: '包住整疊記憶體，保護晶片、幫忙把熱傳出去。', w: '記憶體廠', go: ['hbmm', '⑧ 怎麼疊、怎麼填膠'] },
    core: { t: 'DRAM 核心晶片', d: '真正存資料的地方。每片約 3 GB，磨到只剩 30–50 µm，比頭髮還薄。', w: '記憶體廠（SK 海力士、三星、美光）', go: ['hbmd', '⑤ DRAM 怎麼存資料'] },
    tsv: { t: '矽穿孔', d: '穿過每一片晶片的細銅柱，上下層直接相通；每片上千個。切半就看得到。', w: '記憶體廠', go: ['pkg4b', '⑥ 矽穿孔怎麼做'] },
    bump: { t: '微凸塊＋底部填膠', d: '層和層之間的小銅柱（頂端帶一點錫）把訊號接起來，縫隙再填膠。填膠的方法不同，就是 MR-MUF 和 TC-NCF 的差別。', w: '記憶體廠', go: ['hbmm', '⑧ MR-MUF vs TC-NCF'] },
    base: { t: '底層晶片', d: '整疊 HBM 的「總機」：管理訊號、測試和修補，再接到中介層。HBM4 起改用邏輯製程。', w: 'HBM3E：記憶體廠自己做；HBM4 起：多交給台積電等晶圓代工', go: ['hbm4', '⑩ HBM4 底層換邏輯製程'] },
    gpu: { t: 'GPU 運算晶片', d: '負責計算；旁邊的 HBM 負責餵資料。', w: '客戶設計、台積電代工', go: ['pkg', 'AI 晶片封裝拆解'] },
    bump0: { t: '微凸塊（晶片到中介層）', d: 'GPU 和 HBM 底層晶片，用微凸塊焊在矽中介層上。', w: '台積電・先進封裝廠（CoW）', go: ['asm', 'CoWoS 怎麼組起來'] },
    intp: { t: '矽中介層', d: '一片薄矽，上面有很細的銅線，讓 GPU 和 HBM 之間拉出上千條線。', w: '台積電（CoWoS）', go: ['intp', '中介層怎麼變大'] },
    ball: { t: '凸塊', d: '中介層和封裝基板之間的接點，比微凸塊大。', w: '台積電・先進封裝廠（oS）', go: ['asm', 'CoWoS 怎麼組起來'] },
    sub: { t: '封裝基板', d: '玻璃纖維布＋樹脂的硬核心，上下疊多層樹脂薄膜和銅線；把細線轉成粗接腳，接到主機板。', w: '載板廠（Ibiden、欣興等）', go: ['asm', 'CoWoS 怎麼組起來（基板從哪來）'] }
  };
  const PLIST = ['mold', 'core', 'tsv', 'bump', 'base', 'gpu', 'bump0', 'intp', 'ball', 'sub'];
  P({
    id: 'hbmx', minutes: 3, short: '★ HBM 拆開看（全貌）', hubShort: 'HBM 拆開全貌',
    title: 'HBM 拆開看：一疊記憶體，從上到下是什麼', en: 'HBM Exploded View',
    thesis: '把滑桿往右拉，整個封裝一層層拆開。點任何一個零件看它是什麼、誰做的，再跳到那一頁細看；後面每一頁都可以按「⌂」回到這裡。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.range('hx-e', '合起來 ↔ 拆開', 0, 1, 0.05, 0)}${U.seg('hx-n', ['8 層', '12 層', '16 層'], 0)}</div>
        <div class="controls">${U.seg('hx-c', ['完整', '切半看矽穿孔'], 0)}${U.seg('hx-w', ['結構', '誰做的'], 0)}</div>
        ${fig3d('hx-host', '一疊 HBM＋旁邊的 GPU，放在矽中介層和封裝基板上', '拖曳旋轉 · 點零件看說明 · 厚度放大示意')}</div>
      <div class="col">
        <div class="card key" id="hx-info"><h4 id="hx-w0">點零件看說明</h4><div class="bigword" id="hx-t" style="font-size:25px">從上到下 10 種零件</div><p id="hx-d" style="font-size:16px;margin:4px 0 0">在 3D 圖上點，或點下面的名字。</p><p id="hx-who" style="font-size:15px;margin:6px 0 0;color:var(--ink-2)"></p><div id="hx-go" style="margin-top:8px"></div></div>
        <div class="card"><h4>零件（由上到下）</h4><div class="hparts">${PLIST.map(k => `<button type="button" class="btn" data-p="${k}">${PART[k].t}</button>`).join('')}</div></div>
        <div class="card" id="hx-leg" hidden><h4>誰做的</h4><p style="font-size:15.5px;margin:0"><span style="color:#e39b2f">■</span> 記憶體廠（SK 海力士、三星、美光）<br><span style="color:#2f6fd6">■</span> 台積電（GPU、底層晶片、中介層、組裝）<br><span style="color:#3f9a5a">■</span> 載板廠（封裝基板）</p></div>
        <div class="fact"><div class="v">11 × 11 mm</div><div class="d">一疊 HBM 的大小；整疊高度上限 775 µm（不到 1 mm），裡面疊 8–16 片晶片</div></div>
      </div></div>`,
    init(el, ctx) {
      let m3 = null;
      const show = k => {
        const p = PART[k]; if (!p) return;
        U.$(el, '#hx-w0').textContent = '零件'; U.$(el, '#hx-t').textContent = p.t; U.$(el, '#hx-d').textContent = p.d;
        U.$(el, '#hx-who').innerHTML = `<b>誰做的：</b>${p.w}`;
        const g = U.$(el, '#hx-go'); g.innerHTML = goBtn(p.go[0], '看 ' + p.go[1]); wireGo(g);
        U.$$(el, '.hparts .btn').forEach(b => b.classList.toggle('on', b.dataset.p === k));
        if (m3) m3.highlight(k === 'bump' ? ['bump', 'fill'] : k);
      };
      m3 = window.HBM3D && HBM3D.mount(U.$(el, '#hx-host'), ctx, { mode: 'cowos', stacks: 1, layers: 8, base: 'std', view: { th: .62, ph: 1.0, d: 66, tx: 1, ty: 6, tz: 0 },
        onPick: k => show(k === 'fill' ? 'bump' : k === 'baseD' ? 'base' : k) });
      const cutSeg = U.onSeg(el, 'hx-c', i => { m3 && m3.set({ cut: !!i }); if (i && m3) m3.view({ th: .25, ph: 1.15 }); });
      U.$$(el, '.hparts .btn').forEach(b => { b.onclick = () => { const k = b.dataset.p; if (k === 'tsv' && m3 && !m3.get().cut) cutSeg.set(1); show(k); }; });
      U.bind(el, 'hx-e', v => { m3 && m3.set({ explode: v }); if (m3) m3.view({ ty: 6 + v * 16, d: 66 + v * 46, ph: 1.0 + v * .22 }); }, v => v < .05 ? '合起來' : v > .95 ? '全部拆開' : '拆開中');
      U.onSeg(el, 'hx-n', i => { m3 && m3.set({ layers: [8, 12, 16][i] }); });
      U.onSeg(el, 'hx-w', i => { m3 && m3.set({ who: !!i }); U.$(el, '#hx-leg').hidden = !i; });
    },
    src: 'JEDEC HBM4（JESD270-4）；SK 海力士 Newsroom；台積電 CoWoS 公開資料；尺寸與厚度為示意',
    notes: `這一頁是 HBM 專題的全貌。畫面是一疊 HBM 加上旁邊的 GPU，放在矽中介層上，再放在封裝基板上。可以拖曳旋轉。

把上面的滑桿往右拉，整個封裝一層一層拆開。由上到下：最外面包著封膠；裡面是一片一片的 DRAM 核心晶片，真正存資料的地方；晶片和晶片之間是微凸塊和底部填膠；最底下是底層晶片，像整疊 HBM 的總機；再往下是把 GPU 和 HBM 焊上去的微凸塊、矽中介層、凸塊，最後是封裝基板。

按「切半看矽穿孔」，模型從中間切開，可以看到橘色的細柱一路從上通到底層晶片，那就是矽穿孔。層數可以切 8、12、16 層：注意整疊高度不變，層數越多，每一片就越薄，後面「又難又貴」那一頁會講這帶來的問題。

切到「誰做的」，顏色變成公司：橘色是記憶體廠，藍色是台積電，綠色是載板廠。可以看到一顆 AI 晶片是很多公司合作的成果：GPU、中介層、組裝是台積電；整疊 HBM 是記憶體廠；到了 HBM4，最底下的底層晶片也開始交給台積電做。

點任何一個零件，右邊會說明它是什麼、誰做的，再按按鈕跳到那一頁細看。後面每一頁左上角都有「⌂」可以回到這裡。接下來依序往下看：先看 DRAM 核心晶片怎麼存資料。`
  });

  /* ======================= ⑤ DRAM 怎麼存資料（可略） ======================= */
  const BITS = [1, 0, 1, 1, 0, 1, 0, 0];
  const TAU = T => 125 * Math.pow(2, -(T - 85) / 15); // 示意：85°C 時 64 毫秒後剩六成
  P({
    id: 'hbmd', minutes: 2.5, short: 'DRAM 怎麼存資料（可略）',
    title: 'DRAM 怎麼存資料：一個水龍頭＋一個會漏的水桶', en: 'How DRAM Stores a Bit',
    thesis: 'DRAM 的每一個位元，就是一顆<b>電晶體</b>（水龍頭）加一顆<b>電容</b>（水桶）。電會慢慢漏掉，所以要<b>定期補滿</b>（刷新）；越熱漏得越快。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('hd-m', ['① 存、讀、漏', '② DRAM 和邏輯製程差在哪'], 0)}</div>${U.figHTML('hd-cv', '', '示意')}
        <div class="controls" id="hd-c0">${U.range('hd-t', '溫度', 25, 95, 5, 45, '°C')}${U.seg('hd-r', ['自動刷新', '停止刷新會怎樣？'], 0)}</div></div>
      <div class="col">
        <div id="hd-s0" class="col" style="flex:1">
          <div class="card key"><h4>刷新</h4><div class="bigword" id="hd-big" style="font-size:25px"></div><p id="hd-bd" style="font-size:16px;margin:4px 0 0"></p></div>
          <ul class="points simple"><li>水桶（電容）有電＝1、沒電＝0</li><li>水龍頭（電晶體）打開才能存、讀</li><li>電會慢慢漏：每 64 毫秒要全部補一次；<b>超過 85°C</b> 漏得快，改成每 32 毫秒</li></ul>
          <div class="fact"><div class="v">HBM 常常偏熱</div><div class="d">疊在發熱的 GPU 旁邊、熱又要穿過好幾層 → 刷新更頻繁、更耗電、能用來讀寫的時間變少</div></div>
          <div class="analogy" style="margin-top:auto"><div class="ic">${U.icon('faucet')}</div><div><h4>比喻</h4><p>一排會漏水的水桶：管理員每隔一段時間巡一遍，把有水的桶加滿；天氣越熱漏得越快，就要巡得越勤。</p></div></div>
        </div>
        <div id="hd-s1" class="col" hidden style="flex:1">
          <table class="t"><tr><th></th><th>DRAM 製程</th><th>邏輯製程</th></tr>
            <tr><td><b>最拿手</b></td><td>又高又細的電容：存電</td><td>又快又省電的電晶體：運算</td></tr>
            <tr><td><b>電容</b></td><td>深寬比幾十比一（像蝕刻那章的深洞）</td><td>幾乎用不到</td></tr>
            <tr><td><b>電晶體</b></td><td>求「不漏電」，速度普通</td><td>求「快」，漏一點沒關係</td></tr>
            <tr><td><b>金屬線</b></td><td>約 3–4 層</td><td>十幾層</td></tr></table>
          <div class="card alt"><h4>為什麼重要</h4><p style="font-size:15.5px">HBM 最底下的底層晶片，要推 1,000–2,000 條高速資料線，這是<b>邏輯電路</b>的工作。用 DRAM 製程做邏輯，就像用存錢的保險箱來跑步。HBM4 起，底層晶片改用邏輯製程。</p></div>
          <div class="controls">${goBtn('etch3', '又深又窄的洞（蝕刻）')}${goBtn('hbm4', '⑩ HBM4 換底層')}</div>
        </div>
      </div></div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#hd-cv'));
      const ft = U.$(el, '#hd-cv').closest('.fig').querySelector('.fig-title span');
      let tab = 0, T = 45, stop = false, simT = 0, last = 0, lvl = BITS.map(b => b), lost = BITS.map(() => false), sweep = -1;
      const k = BITS.map((_, i) => 0.85 + ((i * 37) % 7) / 20); // 每個水桶漏的快慢略有不同
      const per = () => T > 85 ? 32 : 64;
      const upd = () => {
        U.$(el, '#hd-big').textContent = stop ? '停止刷新：資料會慢慢消失' : `每 ${per()} 毫秒補一次`;
        U.$(el, '#hd-bd').textContent = stop ? '水桶的電漏到虛線以下，就分不出是 1 還是 0 了。' : (T > 85 ? '超過 85°C，漏得快：刷新加倍，更耗電，讀寫要讓路的時間也變多。' : '每一列輪流刷新，在 64 毫秒內全部補完一輪。');
      };
      U.onSeg(el, 'hd-m', i => { tab = i; U.$(el, '#hd-s0').hidden = !!i; U.$(el, '#hd-s1').hidden = !i; U.$(el, '#hd-c0').hidden = !!i; ft.textContent = i ? '剖面示意：左 DRAM、右 邏輯晶片' : '一排 8 個位元：上面是水龍頭（電晶體），下面是水桶（電容）'; });
      U.bind(el, 'hd-t', v => { T = v; upd(); }, v => `${v}°C${v > 85 ? '（超過 85°C）' : ''}`);
      U.onSeg(el, 'hd-r', i => { stop = !!i; lvl = BITS.map(b => b); lost = BITS.map(() => false); simT = 0; last = 0; upd(); });
      const drawCells = (t) => {
        const n = BITS.length, L = 30, R = w - 30, cw = (R - L) / n, bt = 120, bb = h - 50, thr = bb - (bb - bt) * 0.5;
        U.txt(c, stop ? `經過 ${Math.round(simT)} 毫秒（快轉）` : `經過 ${Math.round(simT)} 毫秒（放慢約 30 倍）　下次刷新：${Math.max(0, Math.round(per() - (simT - last)))} 毫秒後`, L, 24, { size: 15, w: 700, color: '#17202b' });
        c.strokeStyle = '#3e4b5b'; c.lineWidth = 3; c.beginPath(); c.moveTo(L - 10, 66); c.lineTo(R + 10, 66); c.stroke();
        U.txt(c, '控制線：一次打開一整排水龍頭', R, 56, { align: 'right', size: 13, color: '#6a7888' });
        BITS.forEach((b, i) => {
          const cx = L + cw * (i + .5), bw = cw * .5, open = sweep >= 0 && Math.abs(sweep - i) < .6;
          c.fillStyle = open ? '#2f9e44' : '#6a7888'; c.fillRect(cx - 9, 76, 18, 22); c.fillRect(cx - 2, 66, 4, 10);
          c.strokeStyle = '#9aa1a9'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, 98); c.lineTo(cx, bt - 4); c.stroke();
          c.strokeStyle = '#17202b'; c.lineWidth = 2; c.strokeRect(cx - bw / 2, bt, bw, bb - bt);
          const lv = U.clamp(lvl[i], 0, 1), wy = bb - (bb - bt) * lv;
          c.fillStyle = lost[i] ? 'rgba(179,38,30,.35)' : '#5b9bd5'; c.fillRect(cx - bw / 2 + 2, wy, bw - 4, bb - wy - 1);
          if (b && !lost[i] && lv > .02) for (let q = 0; q < 2; q++) { const f = (t * .7 + q * .5 + i * .13) % 1; U.dot(c, cx + (q ? 6 : -6), bb + 6 + f * 22, 2.5, 'rgba(91,155,213,' + (1 - f) + ')'); }
          U.txt(c, lost[i] ? '✗' : (b ? '1' : '0'), cx, bb + 40, { align: 'center', size: 20, w: 700, color: lost[i] ? K.bad : '#17202b' });
        });
        c.strokeStyle = K.bad; c.setLineDash([6, 4]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(L, thr); c.lineTo(R, thr); c.stroke(); c.setLineDash([]);
        U.tag(c, '低於這條線，就讀不出是 1', R, thr - 8, { align: 'right', size: 13, color: K.bad });
      };
      const drawProc = () => {
        const mid = w / 2, bot = h - 30, top = 40;
        U.txt(c, 'DRAM：電容又高又細', mid / 2, 24, { align: 'center', size: 16, w: 700, color: '#8a6a2e' });
        U.txt(c, '邏輯：金屬線十幾層', mid * 1.5, 24, { align: 'center', size: 16, w: 700, color: '#1f4fb5' });
        // DRAM
        c.fillStyle = '#d9dde3'; c.fillRect(20, bot - 40, mid - 40, 40);
        for (let i = 0; i < 9; i++) { const x = 40 + i * (mid - 80) / 8; c.fillStyle = '#c9793b'; c.fillRect(x - 5, top + 110, 10, bot - 40 - top - 110); c.strokeStyle = '#8a4f1e'; c.strokeRect(x - 5, top + 110, 10, bot - 40 - top - 110); }
        U.tag(c, '電容：深寬比幾十比一', mid / 2, top + 100, { align: 'center', size: 14, color: '#8a6a2e' });
        for (let k2 = 0; k2 < 3; k2++) { c.fillStyle = '#b87333'; c.fillRect(30, top + 20 + k2 * 26, mid - 60, 8); }
        U.tag(c, '金屬線約 3–4 層', mid / 2, top + 14, { align: 'center', size: 13 });
        // 邏輯
        c.fillStyle = '#d9dde3'; c.fillRect(mid + 20, bot - 40, mid - 40, 40);
        for (let i = 0; i < 6; i++) { const x = mid + 50 + i * (mid - 100) / 5; c.fillStyle = '#5f8fe0'; c.fillRect(x - 10, bot - 56, 20, 16); }
        for (let k2 = 0; k2 < 13; k2++) { const y = bot - 70 - k2 * ((bot - 70 - top - 20) / 13), th = 3 + k2 * .6; c.fillStyle = '#b87333'; c.fillRect(mid + 30, y - th, mid - 60, th); }
        U.tag(c, '電晶體小又快', mid * 1.5, bot - 6, { align: 'center', size: 13, color: '#1f4fb5' });
      };
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        if (tab) { drawProc(); return; }
        const sp = stop ? 250 : 30; simT += dt * sp;
        BITS.forEach((b, i) => { if (b && !lost[i]) lvl[i] *= Math.exp(-dt * sp / (TAU(T) * k[i])); if (lvl[i] < .5 && b && stop) lost[i] = true; });
        if (!stop && simT - last >= per()) { last = simT; sweep = 0; }
        if (sweep >= 0) { sweep += dt * 14; const j = Math.floor(sweep); if (j < BITS.length && BITS[j]) lvl[j] = lvl[j] >= .5 ? 1 : lvl[j]; if (sweep > BITS.length) sweep = -1; }
        drawCells(t);
      });
    },
    src: 'JEDEC DDR／HBM 規格（85°C 以上刷新加倍）；漏電速度為示意',
    notes: `【可略】時間緊時只講一句：DRAM 每個位元是一個水龍頭加一個會漏的水桶，要定期補，越熱補得越勤；HBM 疊在 GPU 旁邊、常常偏熱，所以更吃力。

DRAM 怎麼存資料？每一個位元由兩樣東西組成：一顆電晶體，像水龍頭；一顆電容，像水桶。水桶裡有電就是 1，沒電就是 0。上面那條控制線一打開，整排水龍頭一起開，就可以把資料存進去或讀出來。

問題是水桶會漏。看畫面，存 1 的水桶，水位慢慢往下掉，掉到紅色虛線以下，就分不出是 1 還是 0 了。所以 DRAM 要定期把每一個水桶補滿，這叫刷新：規格是每 64 毫秒全部補一輪。綠色的水龍頭一路掃過去，就是在刷新。

把溫度往上拉，水漏得更快。超過 85 度，規格要求刷新加倍，改成每 32 毫秒一輪。刷新要耗電，而且刷新的時候不能讀寫，等於能用的時間變少。HBM 疊在發熱的 GPU 旁邊，熱又要穿過好幾層才散得出去，所以常常偏熱，這是 HBM 的一大難題。

按「停止刷新」，畫面快轉，水桶一個個掉到虛線以下，資料就不見了。

切到第二個分頁：DRAM 製程和邏輯製程差在哪？DRAM 最拿手的是又高又細的電容，深寬比幾十比一，就是蝕刻那一章講的又深又窄的洞；電晶體求的是不漏電，速度普通；金屬線只有三四層。邏輯製程正好相反：電晶體求快，金屬線十幾層。這點很重要：HBM 最底下的底層晶片，要推一兩千條高速資料線，是邏輯電路的工作，所以 HBM4 起改用邏輯製程，這就是台積電加入的地方。`
  });

  /* ======================= ⑥ 矽穿孔 ======================= */
  const TSTEPS = [
    { t: '切一刀看裡面', d: '把整疊 HBM 從中間切開：橘色細柱就是矽穿孔，每一層上下對齊，一路通到底層晶片。可以拖曳旋轉。' },
    { t: '深蝕刻挖孔', d: '在晶圓廠做晶片的中途，用蝕刻挖出又細又深的孔：孔徑只有幾微米，深約 50 微米。' },
    { t: '鋪絕緣層＋阻障層', d: '孔壁先鋪絕緣層（不讓銅和矽導通），再鋪阻障層（不讓銅跑進矽）和薄薄的銅晶種。' },
    { t: '電鍍銅填滿', d: '把銅從孔底往上長滿，再用 CMP 磨掉表面多餘的銅。' },
    { t: '背面磨薄、露出', d: '正面先黏在暫時的托盤（承載晶圓）上，從背面磨薄到接近孔底，再用蝕刻讓銅露出來：從約 775 微米變成 30–50 微米。' },
    { t: '一層層疊起來', d: '每片晶片用微凸塊（銅柱頂端帶一點錫）對齊接起來，中間再填膠。' }
  ];
  function tsvDraw(c, w, h, i, p, t) {
    const L = 60, R = w - 60, W = R - L, y0 = 50, H = h - 100, D = H * 0.55, holes = [0.25, 0.5, 0.75].map(f => L + W * f), hw = 16;
    U.txt(c, `${i + 1}. ${TSTEPS[i].t}`, w / 2, 24, { align: 'center', size: 17, w: 700, color: '#17202b' });
    if (i < 5) {
      const thin = i === 4 ? (H - D - 6) * U.ease(p) : 0, bot = y0 + H - thin;
      U.box(c, K.core, L, y0, W, bot - y0); U.txt(c, '一片記憶體晶片（剖面）', L, y0 - 8, { size: 13, color: '#3e4b5b' });
      holes.forEach(x => {
        const d = i === 1 ? D * U.ease(p) : D;
        c.fillStyle = '#fbfcfd'; c.fillRect(x - hw / 2, y0, hw, d);
        if (i === 1) for (let k = 0; k < 3; k++) { const f = (t * 1.2 + k / 3) % 1; U.dot(c, x + (k - 1) * 3, y0 - 20 + f * (d + 16), 2, '#c0392b'); }
        if (i >= 2) { const a = i === 2 ? p : 1; c.globalAlpha = a; c.strokeStyle = '#e8d27a'; c.lineWidth = 3; c.strokeRect(x - hw / 2 + 1.5, y0, hw - 3, d - 1.5); c.strokeStyle = '#4a5560'; c.lineWidth = 1.5; c.strokeRect(x - hw / 2 + 3.5, y0, hw - 7, d - 3.5); c.globalAlpha = 1; }
        if (i >= 3) { const f = i === 3 ? U.ease(p) : 1, ch = (D - 4) * f; U.box(c, K.tsv, x - hw / 2 + 4, y0 + D - 4 - ch, hw - 8, ch, { stroke: false }); }
      });
      if (i === 1) U.tag(c, '孔徑幾微米、深約 50 微米：又細又深', w / 2, y0 + D + 26, { align: 'center', size: 14, color: '#b3541e' });
      if (i === 2) U.tag(c, '淡黃：絕緣層　深灰：阻障層', w / 2, y0 + D + 26, { align: 'center', size: 14 });
      if (i === 3) U.tag(c, '橘色＝銅（和 3D 圖一樣的顏色）', w / 2, y0 + D + 26, { align: 'center', size: 14, color: '#b3541e' });
      if (i === 4) {
        c.fillStyle = '#9aa1a9'; c.fillRect(L - 10, bot + 2, W + 20, 14); for (let k = 0; k < 20; k++) { const x = L - 10 + ((k * 23 + t * 120) % (W + 20)); c.fillStyle = '#6f7780'; c.fillRect(x, bot + 4, 6, 10); }
        if (p <= 0.9) U.txt(c, '先磨薄、再用蝕刻讓銅露出（正面黏在暫時的托盤上）', R, bot + 36, { align: 'right', size: 14, color: '#3e4b5b' });
        if (p > 0.9) U.tag(c, '銅柱從背面露出來了：上下都能接', w / 2, y0 + D + 44, { align: 'center', size: 14, color: K.good });
      }
    } else {
      const n = 5, dh = 28, gap = 12, base = h - 26; let y = base;
      U.box(c, K.base, L, base - 30, W, 30); U.txt(c, '底層晶片', L + 8, base - 10, { size: 13, w: 700, color: '#17202b' }); y = base - 30;
      holes.forEach(x => U.box(c, K.tsv, x - 3, base - 30, 6, 30, { stroke: false }));
      for (let k = 0; k < n; k++) {
        const f = U.clamp(p * n - k, 0, 1); if (f <= 0) break;
        const yy = y - gap - dh - (1 - U.ease(f)) * 40;
        c.globalAlpha = f;
        c.fillStyle = 'rgba(241,227,168,.8)'; c.fillRect(L, yy + dh, W, gap);
        holes.forEach(x => { U.dot(c, x, yy + dh + gap / 2, 5.5, K.bump); });
        c.fillStyle = k % 2 ? K.core : K.core2; c.fillRect(L, yy, W, dh);
        if (k < n - 1) holes.forEach(x => U.box(c, K.tsv, x - 3, yy, 6, dh, { stroke: false }));
        c.globalAlpha = 1; y = yy;
      }
      U.tag(c, '灰點＝微凸塊，間距約 25–50 µm；淡黃＝填膠（顏色和 3D 圖一樣）', w / 2, 46, { align: 'center', size: 14 });
      if (p > 0.9) U.tag(c, '疊得越多層，微凸塊和填膠佔的高度越多 → 後面再談', w / 2, 70, { align: 'center', size: 14, color: '#b3541e' });
    }
  }
  P({
    id: 'pkg4b', minutes: 3, short: '矽穿孔：上下打通',
    title: '矽穿孔：在每一片記憶體晶片上，打上千條垂直通道', en: 'Through-Silicon Via',
    thesis: '每一片記憶體晶片都有上千個<b>矽穿孔</b>：在晶圓廠做晶片的<b>中途</b>就蝕刻出細孔、灌銅，最後<b>磨薄</b>才穿透。先切一刀看它在哪，再一步步看怎麼做。',
    render: () => `<div class="s-body">
      <div class="col"><div class="fig grow"><div class="fig-title"><span id="p4b-ft">切一刀：3D 剖面</span><span>顏色和「拆開看」那頁一樣</span></div><div class="fig-canvas"><div id="p4b-host" style="position:absolute;inset:0"></div><canvas id="p4b-cv"></canvas></div></div>${U.stepperHTML('p4b-st')}</div>
      ${U.side({
        top: `<div class="card alt"><h4>在記憶體上挖洞，不會弄壞嗎？</h4><p style="font-size:15px">不會，因為洞不是事後亂鑽的：<br><b>⓪ 不是用鑽頭鑽</b>：在晶圓廠做晶片的中途就用蝕刻挖好<br><b>① 專用區域</b>：設計時留一條「矽穿孔區」，周圍一圈不放電晶體<br><b>② 先絕緣</b>：孔壁先長絕緣層，銅和矽不會導通<br><b>③ 留安全距離</b>：銅受熱會膨脹、擠壓旁邊的矽<br><b>④ 先測再疊</b>：壞的不用，還有備用孔可以替換<br>代價是每片都要犧牲一點面積。</p></div>`,
        meas: '孔挖多深、孔壁好不好；銅有沒有填滿（空洞）；磨薄後剩多厚、厚度均不均勻；整片翹不翹',
        analogy: { icon: 'stack', t: '比喻', p: '蓋大樓時，每層樓板都先預留好電梯井、對齊；最後蓋起來，電梯一路從頂樓通到地下室。' }
      })}</div>`,
    init(el, ctx) {
      const host = U.$(el, '#p4b-host'), cvEl = U.$(el, '#p4b-cv');
      const { c, w, h } = U.canvas(cvEl);
      let i = 0, p = 1, m3 = null;
      U.stepper(el, 'p4b-st', TSTEPS, k => {
        i = k; p = 0; host.style.display = k ? 'none' : ''; cvEl.style.display = k ? '' : 'none';
        U.$(el, '#p4b-ft').textContent = k ? '一片記憶體晶片的剖面（示意）' : '切一刀：3D 剖面';
        if (!k && !m3 && window.HBM3D) m3 = HBM3D.mount(host, ctx, { mode: 'cowos', stacks: 1, layers: 8, base: 'std', cut: true, explode: .25, view: { th: .15, ph: 1.15, d: 44, tx: 6, ty: 6, tz: 0 } });
        if (m3) m3.pause(!!k);
      }, ctx, { interval: 3200 });
      ctx.raf((dt, t) => { if (!i) return; p = Math.min(1, p + dt / 1.3); c.clearRect(0, 0, w, h); tsvDraw(c, w, h, i, U.ease(p), t); });
    },
    src: 'SK 海力士 Newsroom；Yole／TechInsights 公開 TSV 製程說明；尺寸為量級',
    notes: `上一站知道 HBM 把好幾層晶片疊起來，上下怎麼相通？靠矽穿孔。第一步先切一刀：把整疊 HBM 從中間切開，橘色的細柱就是矽穿孔，每一層上下對齊，一路通到底層晶片。可以拖曳轉一下。

先講一個常見的誤會：矽穿孔不是拿鑽頭在做好的晶片上鑽洞，而是在晶圓廠做晶片的中途就用蝕刻挖好。按下一步，換成一片晶片的剖面，顏色和 3D 圖一樣。

第二步，用第二部分的蝕刻，挖出又細又深的孔，孔徑只有幾微米、深約 50 微米。第三步，孔壁先鋪一層絕緣層，不讓銅和矽導通，再鋪阻障層和一層薄薄的銅晶種，這就是第二部分的沉積。第四步，電鍍銅把孔填滿，再用 CMP 磨平。第五步，正面先黏在暫時的托盤上撐著，從背面磨薄到接近孔底，再用蝕刻讓銅露出來，從大約 775 微米變成 30 到 50 微米，比頭髮還薄。前面 CoWoS 怎麼組起來那一頁，矽中介層也有矽穿孔，也是這樣磨薄露出來的。第六步，一片一片疊起來，層與層之間用微凸塊對齊接起來，中間再填膠。

右邊的卡片回答一個常見問題：在記憶體上挖洞，不會弄壞嗎？不會。孔在設計好的專用區域，周圍一圈不放電晶體；孔壁先絕緣；銅受熱會膨脹，所以留安全距離；每一片疊上去之前都先測，還有備用孔可以替換。

這裡要量什麼：孔挖多深、銅有沒有填滿、磨完剩多厚、整片翹不翹，後面「要量什麼」那一頁會串起來。下一頁看：這麼多步驟，為什麼 HBM 又難又貴。`
  });

  /* ======================= ⑦ 為什麼又難又貴 ======================= */
  const HT = { 8: 72, 12: 79, 16: 87, 20: 95 }; // 最底下的溫度（示意）
  P({
    id: 'hbmc', minutes: 3, short: 'HBM 為什麼又難又貴',
    title: 'HBM 為什麼又難又貴：疊越多層，越容易壞、越薄、越熱', en: 'Why HBM Is Hard and Expensive',
    thesis: '<b>貴</b>：一層出錯整疊報廢，而且同樣的容量要吃掉約 <b>3 倍晶圓</b>。<b>難</b>：整疊高度有上限，層數越多每片越薄、越容易翹，熱也越難散。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('hc-m', ['貴：良率與晶圓', '難：高度與散熱'], 0)}</div>${U.figHTML('hc-cv', '', '示意')}
        <div class="controls" id="hc-c0">${U.range('hc-p', '每一層疊成功的機率', 95, 99.9, 0.1, 99, '%')}${U.seg('hc-n', ['8 層', '12 層', '16 層'], 0)}</div>
        <div class="controls" id="hc-c1" hidden>${U.seg('hc-n2', ['8 層', '12 層', '16 層', '20 層（未來）'], 0)}</div></div>
      <div class="col">
        <div class="card key"><h4 id="hc-h"></h4><div class="bigword" id="hc-t" style="font-size:26px"></div><p id="hc-d" style="font-size:16px;margin:4px 0 0"></p></div>
        <div id="hc-s0" class="col"><ul class="points simple"><li>HBM 晶片比同容量的一般 DRAM 大 <b>35–45%</b>：矽穿孔佔面積</li><li>疊完、測完，良率再打折；生產多花 <b>1.5–2 個月</b></li></ul>
          <div class="fact"><div class="v">約 3 倍</div><div class="d">同樣多的容量，HBM3E 吃掉的晶圓約是一般 DDR5 的 3 倍（美光）；據業界分析，到 HBM4E 接近 4 倍</div></div></div>
        <div id="hc-s1" class="col" hidden><ul class="points simple"><li>整疊高度上限 <b>775 µm</b>（HBM4 從 720 放寬）：層數多，每片只能更薄</li><li>越薄越容易<b>翹、裂</b>，拿取也難</li><li>熱要穿過每一層才散得掉：<b>最底下最熱</b>；超過 85°C 要加倍刷新</li></ul>
          <div class="controls">${goBtn('hbmd', '⑤ 刷新是什麼')}${goBtn('therm3d', '3D 的散熱')}</div></div>
        <div class="analogy" style="margin-top:auto"><div class="ic">${U.icon('stack')}</div><div><h4>比喻</h4><p>疊撲克牌塔：層數越多，只要一張放歪就全倒；房子高度又有限，每層只好越做越薄。</p></div></div>
      </div></div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#hc-cv'));
      const ft = U.$(el, '#hc-cv').closest('.fig').querySelector('.fig-title span');
      let tab = 0, p = 99, n = 8, n2 = 8, seed = [];
      for (let k = 0; k < 100; k++) seed.push(((k * 7919) % 100 + 0.5) / 100);
      const upd = () => {
        if (!tab) {
          const y = Math.pow(p / 100, n), good = Math.round(y * 100);
          U.$(el, '#hc-h').textContent = `每層 ${p.toFixed(1)}% × ${n} 層`; U.$(el, '#hc-t').textContent = `100 疊裡，約 ${good} 疊全好`;
          U.$(el, '#hc-d').textContent = '只要有一層出錯，整疊報廢，已經疊上去的好晶片也一起丟掉。';
        } else {
          const th = Math.round(704 / n2 - 14), tb = HT[n2];
          U.$(el, '#hc-h').textContent = `${n2} 層，整疊高度不變`; U.$(el, '#hc-t').textContent = `每片約 ${th} µm、最底下約 ${tb}°C`;
          U.$(el, '#hc-d').textContent = tb > 85 ? '超過 85°C：刷新加倍，更耗電；晶片也更薄、更容易翹（溫度為示意）。' : '頭髮約 70 µm。層數再多，每片就比頭髮還薄（溫度為示意）。';
        }
      };
      U.onSeg(el, 'hc-m', i => { tab = i; ['hc-c0', 'hc-s0'].forEach(id => U.$(el, '#' + id).hidden = !!i); ['hc-c1', 'hc-s1'].forEach(id => U.$(el, '#' + id).hidden = !i); ft.textContent = i ? '左：一疊 HBM 的剖面（高度固定 775 µm）　右：溫度' : '左：100 疊 HBM 的結果　右：同樣多的容量要幾片晶圓'; upd(); });
      U.bind(el, 'hc-p', v => { p = v; upd(); }, v => v.toFixed(1) + '%');
      U.onSeg(el, 'hc-n', i => { n = [8, 12, 16][i]; upd(); });
      U.onSeg(el, 'hc-n2', i => { n2 = [8, 12, 16, 20][i]; upd(); });
      const wafer = (x, y, r, col, lab) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.stroke(); c.fillStyle = '#fff'; c.fillRect(x - 4, y + r - 3, 8, 4); if (lab) U.txt(c, lab, x, y + 5, { align: 'center', size: 13, w: 700, color: '#17202b' }); };
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        if (!tab) {
          const y = Math.pow(p / 100, n), gw = w * 0.56, cs = Math.min((gw - 20) / 10, (h - 40) / 10);
          for (let k = 0; k < 100; k++) {
            const x = 10 + (k % 10) * cs, yy = 30 + Math.floor(k / 10) * cs, ok = seed[k] < y;
            for (let q = 0; q < 5; q++) { c.fillStyle = ok ? (q % 2 ? K.core : K.core2) : (q % 2 ? '#e9a59f' : '#d98a83'); c.fillRect(x + cs * .2, yy + cs * .15 + q * cs * .13, cs * .6, cs * .11); }
            if (!ok) U.txt(c, '✗', x + cs * .5, yy + cs * .62, { align: 'center', size: cs * .5, w: 700, color: K.bad });
          }
          U.txt(c, `${n} 層疊完：黃＝好、紅＝報廢`, 10, 20, { size: 14.5, w: 700, color: '#17202b' });
          const rx = gw + 30, rw = w - rx - 10, r = Math.min(rw / 7, 46);
          U.txt(c, '同樣多的容量', rx, 20, { size: 15, w: 700, color: '#17202b' });
          U.txt(c, '一般 DRAM（DDR5）', rx, 60, { size: 14.5, color: '#3e4b5b' }); wafer(rx + r + 4, 70 + r, r, '#b8c4d2', '1 片');
          U.txt(c, 'HBM3E', rx, 110 + 2 * r, { size: 14.5, color: '#3e4b5b' });
          for (let k = 0; k < 3; k++) wafer(rx + r + 4 + k * (2 * r + 10), 120 + 3 * r, r, K.core2, k === 1 ? '約 3 片' : '');
          U.txt(c, '晶片較大＋疊完良率打折', rx, 150 + 4 * r, { size: 13.5, color: '#6a7888' });
        } else {
          const n0 = n2, top = 40, bot = h - 30, H = bot - top, sx = 60, sw = w * 0.42, th = 704 / n0 - 14, sc = H / 775;
          c.strokeStyle = K.bad; c.setLineDash([6, 4]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(sx - 20, top); c.lineTo(sx + sw + 20, top); c.stroke(); c.setLineDash([]);
          U.tag(c, '高度上限 775 µm', sx + sw + 24, top + 5, { size: 14, color: K.bad });
          const tb = HT[n0], ttop = tb - 6 - n0 * .4, col = T => { const f = U.clamp((T - 60) / 40, 0, 1); return `rgb(${Math.round(242 + 13 * f)},${Math.round(207 - 140 * f)},${Math.round(143 - 100 * f)})`; };
          let y = bot; U.box(c, K.base, sx, y - 60 * sc, sw, 60 * sc); y -= 60 * sc;
          const warp = Math.min(8, 160 / th);
          for (let k = 0; k < n0; k++) {
            const f = k / Math.max(1, n0 - 1), T = U.lerp(tb, ttop, f);
            c.fillStyle = K.fill; c.fillRect(sx, y - 14 * sc, sw, 14 * sc); y -= 14 * sc;
            c.fillStyle = col(T); c.beginPath(); const d = th * sc, bend = warp * Math.sin(t * 1.5 + k) * .5;
            c.moveTo(sx, y); c.quadraticCurveTo(sx + sw / 2, y - bend * 2, sx + sw, y); c.lineTo(sx + sw, y - d); c.quadraticCurveTo(sx + sw / 2, y - d - bend * 2, sx, y - d); c.closePath(); c.fill();
            c.strokeStyle = 'rgba(0,0,0,.18)'; c.stroke(); y -= d;
          }
          U.txt(c, `每片約 ${Math.round(th)} µm`, sx + sw + 24, (y + bot) / 2, { size: 16, w: 700, color: '#17202b' });
          U.txt(c, '（頭髮約 70 µm）', sx + sw + 24, (y + bot) / 2 + 22, { size: 13.5, color: '#6a7888' });
          // 溫度計
          const tx = w - 70, tH = H - 20, tT = v => bot - 10 - (v - 40) / 60 * tH;
          c.fillStyle = '#eef1f5'; c.fillRect(tx, top + 10, 22, tH); c.fillStyle = col(tb); c.fillRect(tx, tT(tb), 22, bot - 10 - tT(tb));
          c.strokeStyle = K.bad; c.beginPath(); c.moveTo(tx - 10, tT(85)); c.lineTo(tx + 32, tT(85)); c.stroke();
          U.txt(c, '85°C', tx - 14, tT(85) + 5, { align: 'right', size: 13, color: K.bad });
          U.txt(c, `最底下約 ${tb}°C`, tx + 11, top + 2, { align: 'center', size: 13.5, w: 700, color: tb > 85 ? K.bad : '#17202b' });
        }
      });
    },
    src: '美光 FQ2-FY24、FQ3-FY26 法說會；TrendForce（2024-03，晶片面積與良率）；JEDEC HBM4 高度 775 µm；溫度與良率為示意',
    notes: `HBM 這麼好，為什麼又難又貴？分兩個分頁。

第一個分頁，貴。左邊是 100 疊 HBM。假設每一層疊上去成功的機率是 99%，疊 8 層，整疊全好的機率是 0.99 的 8 次方，大約 92%，100 疊裡約 8 疊報廢。換成 16 層，只剩約 85 疊是好的。重點是：只要有一層出錯，整疊報廢，已經疊上去的好晶片也一起丟掉。把滑桿往左拉到 97%，16 層只剩六成多。

右邊是晶圓：同樣多的容量，一般 DDR5 用 1 片晶圓，HBM3E 大約要 3 片，這是美光公開講的數字。原因有三個：HBM 晶片比同容量的一般 DRAM 大三到四成，因為矽穿孔要佔面積；疊完、測完，良率再打折；生產時間也多一兩個月。據業界分析，到 HBM4E 會接近 4 倍。HBM 吃掉越多晶圓，一般 DRAM 能分到的就越少，這也是 2026 年一般記憶體缺貨的原因之一。

第二個分頁，難。整疊 HBM 的高度有上限，JEDEC 規定 775 微米，HBM4 才從 720 放寬。高度固定，層數越多，每一片就越薄：8 層每片大約 74 微米，16 層只剩約 30 微米，比頭髮還薄得多。越薄越容易翹、容易裂，搬運都很難。

再看溫度：熱要穿過每一層才能散出去，所以最底下最熱。層數越多，最底下越熱，16 層可能超過 85 度，就要像前面講的加倍刷新，更耗電。這裡的溫度是示意，實際看設計和散熱。

那怎麼把這麼薄的晶片疊好、又把熱散掉？三家用的方法不一樣，下一頁比一比。`
  });

  /* ======================= ⑧ MR-MUF vs TC-NCF ======================= */
  const TL = [
    ['2013–15', 'SK 海力士和 AMD 做出第一代 HBM；2015 年 AMD 顯示卡第一次用上 HBM'],
    ['2016', '三星量產 HBM2；NVIDIA P100 用三星 HBM2，HBM 進入 AI 晶片'],
    ['2019–20', 'SK 海力士在 HBM2E 改用 MR-MUF，第一家量產 HBM2E'],
    ['2022', 'SK 海力士第一家量產 HBM3，供應 NVIDIA H100，成為主要供應商'],
    ['2024', 'SK 海力士、美光量產 HBM3E（美光跳過 HBM3）；據報導，三星 HBM3E 的 NVIDIA 驗證一再延後'],
    ['2025', 'SK 海力士完成 HBM4 開發；三星 12 層 HBM3E 據報導通過 NVIDIA 驗證'],
    ['2026', '三星 HBM4 量產，供應 NVIDIA Rubin；三家都在出貨 HBM4']
  ];
  const MM = [['散熱', .8, .55], ['產量', .85, .5], ['壓住翹曲', .6, .85]];
  P({
    id: 'hbmm', minutes: 3, short: '怎麼疊：MR-MUF vs TC-NCF',
    title: '怎麼疊：MR-MUF（一次焊好再灌膠）vs TC-NCF（一層一層熱壓）', en: 'MR-MUF vs TC-NCF',
    thesis: '同樣是疊 12 層，SK 海力士用 <b>MR-MUF</b>：先疊好、<b>一次</b>回焊、再灌膠填縫；三星、美光用 <b>TC-NCF</b>：每層貼一張膜、<b>一層一層</b>熱壓。業界普遍認為，這是 SK 海力士這幾年領先的原因之一。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('hm-m', ['並排看兩種疊法', '時間軸（可略）'], 0)}<button type="button" class="btn" id="hm-re">↺ 重播</button></div>
        <div class="fig grow"><div class="fig-title"><span id="hm-ft">同時開始疊 12 層</span><span>示意</span></div><div class="fig-canvas"><canvas id="hm-cv"></canvas><div class="htl" id="hm-tl" hidden style="position:absolute;inset:0">${TL.map(([y, d]) => `<div><b>${y}</b><span>${d}</span></div>`).join('')}</div></div></div></div>
      ${U.side({
        top: `<div class="card"><h4>比一比（業界普遍看法，示意）</h4><div class="hbar2">${MM.map(([n, a, b]) => `<span>${n}</span><span class="b"><i style="width:${a * 100}%;background:#e8590c"></i><i style="width:${b * 100}%;background:#7a52c7"></i></span>`).join('')}</div><p style="font-size:13.5px;margin:6px 0 0"><span style="color:#e8590c">■</span> MR-MUF（SK 海力士）　<span style="color:#7a52c7">■</span> TC-NCF（三星、美光）</p></div>`,
        points: ['MR-MUF：一次回焊、膠填得滿，<b>散熱較好、產量較高</b>', 'TC-NCF：每層都壓著，較能<b>壓住變薄晶片的翹曲</b>', '各家說法不一；SK 海力士已改良出更薄晶片用的版本'],
        meas: '每層對準、接點有沒有接好；填膠有沒有空洞；整疊高度與翹曲',
        analogy: { icon: 'stack', t: '比喻', p: '做三明治：MR-MUF 像整疊放進烤箱一次烤好，再淋醬把縫填滿；TC-NCF 像帕尼尼機，一層一層壓。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#hm-cv'));
      let tab = 0, T0 = 0, now = 0;
      U.onSeg(el, 'hm-m', i => { tab = i; U.$(el, '#hm-tl').hidden = !i; U.$(el, '#hm-cv').style.display = i ? 'none' : ''; U.$(el, '#hm-re').hidden = !!i; U.$(el, '#hm-ft').textContent = i ? 'HBM 大事記（依各公司公告與媒體報導）' : '同時開始疊 12 層'; });
      U.$(el, '#hm-re').onclick = () => { T0 = now; };
      const N = 12, U1 = 0.75; // 一個單位的秒數
      const panel = (x0, pw, name, col, who, tt) => {
        const base = h - 40, dh = Math.min(18, (h - 170) / N), sw = pw * .6, sx = x0 + (pw - sw) / 2;
        U.txt(c, name, x0 + pw / 2, 24, { align: 'center', size: 18, w: 700, color: col });
        U.txt(c, who, x0 + pw / 2, 46, { align: 'center', size: 14, color: '#3e4b5b' });
        U.box(c, K.base, sx, base - 14, sw, 14);
        return { base: base - 14, dh, sw, sx };
      };
      ctx.raf(dt => {
        now += dt; const t = (now - T0) / U1; c.clearRect(0, 0, w, h);
        if (tab) return;
        const pw = w / 2 - 10;
        // 左：TC-NCF（每層：貼膜 0.35 → 放晶片 0.3 → 熱壓 0.35）
        { const P0 = panel(0, pw, 'TC-NCF', '#7a52c7', '三星、美光：每層貼膜、熱壓'), done = Math.min(N, Math.floor(t)), f = t - Math.floor(t);
          let y = P0.base;
          for (let k = 0; k < N; k++) {
            if (k > done || (k === done && done >= N)) break;
            const cur = k === done, ph = cur ? f : 1, gap = 5;
            if (!cur || ph > 0) { c.fillStyle = 'rgba(220,205,240,.95)'; c.fillRect(P0.sx, y - gap, P0.sw, gap); }
            if (!cur || ph > .35) { const drop = cur ? Math.max(0, 1 - (ph - .35) / .3) * 30 : 0; c.fillStyle = k % 2 ? K.core : K.core2; c.fillRect(P0.sx, y - gap - P0.dh - drop, P0.sw, P0.dh); }
            if (cur && ph > .65) { const pr = Math.sin((ph - .65) / .35 * Math.PI); c.fillStyle = '#5a6470'; c.fillRect(P0.sx - 10, y - gap - P0.dh - 26 + pr * 10 - 12, P0.sw + 20, 14); c.fillStyle = `rgba(255,120,40,${.5 * pr})`; c.fillRect(P0.sx, y - gap - P0.dh, P0.sw, P0.dh); }
            y -= gap + P0.dh;
          }
          U.tag(c, `熱壓 ${Math.min(N, Math.floor(t + .35))} / ${N} 次`, pw / 2, 74, { align: 'center', size: 15, color: '#7a52c7' });
          if (t >= N) U.tag(c, '完成', pw / 2, 100, { align: 'center', size: 15, color: K.good }); }
        // 右：MR-MUF（放 12 片 3 單位 → 回焊 2 → 灌膠 2）
        { const x0 = w / 2 + 10, P0 = panel(x0, pw, 'MR-MUF', '#e8590c', 'SK 海力士：一次回焊、再灌膠'), gap = 5;
          const placed = Math.min(N, Math.floor(t * 4)), rf = U.clamp((t - 3) / 2, 0, 1), mf = U.clamp((t - 5) / 2, 0, 1);
          let y = P0.base;
          for (let k = 0; k < placed; k++) {
            c.fillStyle = mf > 0 ? `rgba(70,80,92,${.25 + .5 * mf})` : 'rgba(255,255,255,0)'; if (mf > 0 && (k / N) < mf) c.fillRect(P0.sx - 6, y - gap, P0.sw + 12, gap);
            for (let q = 0; q < 6; q++) U.dot(c, P0.sx + P0.sw * (q + .5) / 6, y - gap / 2, 2, K.bump);
            c.fillStyle = k % 2 ? K.core : K.core2; c.fillRect(P0.sx, y - gap - P0.dh, P0.sw, P0.dh); y -= gap + P0.dh;
          }
          if (mf > 0) { c.fillStyle = `rgba(70,80,92,${.35 * mf})`; c.fillRect(P0.sx - 8, y, 8, P0.base - y); c.fillRect(P0.sx + P0.sw, y, 8, P0.base - y); }
          if (rf > 0 && rf < 1) { c.fillStyle = `rgba(255,120,40,${.35 * Math.sin(rf * Math.PI)})`; c.fillRect(P0.sx - 20, y - 10, P0.sw + 40, P0.base - y + 10); }
          const st = t < 3 ? `先暫時疊好 ${placed} / ${N} 片` : t < 5 ? '整疊一起回焊：1 次' : t < 7 ? '灌膠：把縫填滿、包起來' : '完成';
          U.tag(c, st, x0 + pw / 2, 74, { align: 'center', size: 15, color: t >= 7 ? K.good : '#e8590c' }); }
        c.strokeStyle = '#e3e8ef'; c.beginPath(); c.moveTo(w / 2, 10); c.lineTo(w / 2, h - 10); c.stroke();
        if (t > N + 3) T0 = now; // 自動重播
      });
    },
    src: 'SK 海力士 Newsroom〈MR-MUF〉（2024-07）；TrendForce；Hot Chips 2026 報導（各家說法不一）；時間軸依各公司公告與媒體報導',
    notes: `上一頁說疊越多層越難，那三家怎麼疊？主要有兩種方法，畫面左右同時開始疊 12 層。

左邊是 TC-NCF，三星和美光用的。每一層先貼一張不導電的薄膜，放上晶片，再用熱壓頭加熱加壓，把這一層焊好，然後下一層，重複 12 次。

右邊是 MR-MUF，SK 海力士從 HBM2E 開始用的。先把 12 片晶片暫時疊好，整疊一起送去回焊，所有接點一次焊好；最後灌入液態的膠，把層和層之間的縫填滿、整疊包起來。可以看到右邊早早就完成了。

右上角是業界普遍的看法，數字是示意。MR-MUF 一次回焊，產量較高；膠填得滿、又可以多放一些散熱用的假凸塊，散熱較好。TC-NCF 每一層都被壓著，比較能壓住變薄晶片的翹曲。各家說法不一，SK 海力士也改良了版本來處理更薄的晶片。業界普遍認為，這是 SK 海力士這幾年在 HBM 領先的原因之一，但良率、客戶驗證、產能也都有關係。

【可略】時間軸分頁：2013 到 2015 年 SK 海力士和 AMD 做出第一代 HBM；2016 年三星量產 HBM2，NVIDIA P100 用上，HBM 進入 AI 晶片；2022 年 SK 海力士第一家量產 HBM3，供應 H100；2024 年 HBM3E 量產，據報導三星的 NVIDIA 驗證一再延後；2026 年三家都在出貨 HBM4。

不管哪一種疊法，每一步都要量、要檢查。下一頁跟著一疊 HBM 走一遍，看要量什麼。`
  });

  /* ======================= ⑨ HBM 要量什麼 ======================= */
  const QS = [
    { t: '挖完孔', what: '孔挖多深、孔壁好不好', how: '光學量測：從上面打光，看反射回來的干涉', miss: '孔太淺，磨薄後銅露不出來，這一片整片不通' },
    { t: '磨薄之後', what: '剩多厚、厚度均不均勻、整片翹不翹', how: '紅外線：矽對紅外線是透明的，可以穿過去量厚度', miss: '太薄或不均：疊的時候裂、翹，接點對不上' },
    { t: '長好微凸塊', what: '每一顆凸塊高度一不一致（共平面度）', how: '雷射或白光 3D 掃描', miss: '高低不一：矮的那顆接不到，整排斷線' },
    { t: '疊好、填好膠', what: '對準、填膠有沒有空洞、接點有沒有裂', how: '超音波掃描找空洞；必要時用 X 光看接點', miss: '空洞：熱散不掉、接點慢慢裂開' },
    { t: '整疊測試', what: '每一個記憶體位元好不好、跑不跑得到速度', how: '探針卡電性測試；壞的列換成備用列（修補）', miss: '壞的 HBM 焊上 GPU 後，整顆 AI 晶片一起報廢' }
  ];
  P({
    id: 'hbmq', minutes: 2.5, short: 'HBM 要量什麼（跟著一疊走 5 站）',
    title: 'HBM 要量什麼：跟著一疊 HBM 走 5 站', en: 'Metrology & Inspection for HBM',
    thesis: '一顆 AI 晶片旁邊有 8 疊 HBM，<b>任何一疊壞掉，整顆一起報廢</b>，而且越後面才發現越貴。所以每一站都要先量、先抓。',
    render: () => `<div class="s-body">
      <div class="col">${U.figHTML('hq-cv', '', '示意')}${U.stepperHTML('hq-st')}</div>
      <div class="col">
        <div class="card key"><h4 id="hq-n"></h4><table class="t" style="font-size:16px"><tr><td style="width:6.5em"><b>量什麼</b></td><td id="hq-w"></td></tr><tr><td><b>用什麼看</b></td><td id="hq-h"></td></tr><tr><td><b>沒抓到會怎樣</b></td><td id="hq-m" style="color:var(--accent-2)"></td></tr></table></div>
        <ul class="points simple"><li>越早抓到越便宜：疊上去、焊上 GPU 後才發現，損失好幾倍</li><li>量測資料回饋給前面的機台，就是第二部分講的 APC</li></ul>
        <div class="controls">${goBtn('insp', '檢測：缺陷地圖')}${goBtn('dt3d', '3D 的接合後檢測')}</div>
        <div class="analogy" style="margin-top:auto"><div class="ic">${U.icon('target')}</div><div><h4>比喻</h4><p>蓋大樓每一層都要驗收：等整棟蓋好才發現三樓歪了，就只能整棟拆掉。</p></div></div>
      </div></div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#hq-cv'));
      let i = 0, p = 1;
      U.stepper(el, 'hq-st', QS, k => {
        i = k; p = 0; const q = QS[k];
        U.$(el, '#hq-n').textContent = `第 ${k + 1} 站：${q.t}`; U.$(el, '#hq-w').textContent = q.what; U.$(el, '#hq-h').textContent = q.how; U.$(el, '#hq-m').textContent = q.miss;
      }, ctx, { interval: 3200 });
      ctx.raf((dt, t) => {
        p = Math.min(1, p + dt / 1.2); c.clearRect(0, 0, w, h);
        const L = 60, R = w - 60, W = R - L, mid = h * .55;
        // 站點小路線
        QS.forEach((q, k) => { const x = L + W * k / 4; c.fillStyle = k === i ? '#b3541e' : k < i ? '#1f7a4d' : '#c9d3df'; c.beginPath(); c.arc(x, 26, 9, 0, 7); c.fill(); U.txt(c, q.t, x, 52, { align: 'center', size: 13.5, w: k === i ? 700 : 500, color: k === i ? '#b3541e' : '#3e4b5b' }); });
        c.strokeStyle = '#c9d3df'; c.beginPath(); c.moveTo(L, 26); c.lineTo(R, 26); c.stroke();
        const holes = [0.2, 0.4, 0.6, 0.8].map(f => L + W * f);
        if (i === 0) {
          U.box(c, K.core, L, mid - 30, W, 120);
          holes.forEach((x, k) => { const d = k === 2 ? 50 : 80; c.fillStyle = '#fbfcfd'; c.fillRect(x - 8, mid - 30, 16, d); if (k === 2) U.tag(c, '太淺！', x, mid + 40, { align: 'center', size: 14, color: K.bad }); });
          const bx = holes[Math.floor(t) % 4], a = .4 + .3 * Math.sin(t * 6);
          c.strokeStyle = `rgba(47,111,214,${a})`; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, mid - 120); c.lineTo(bx, mid - 30); c.stroke();
          U.tag(c, '光從上面打下去，看反射', bx, mid - 128, { align: 'center', size: 14, color: '#2f6fd6' });
        } else if (i === 1) {
          c.fillStyle = '#9aa1a9'; c.fillRect(L, mid + 30, W, 24); U.txt(c, '暫時的托盤', L + 8, mid + 47, { size: 13, color: '#fff', w: 700 });
          c.fillStyle = K.core; c.beginPath(); c.moveTo(L, mid + 30); for (let x = 0; x <= W; x += 10) c.lineTo(L + x, mid + 2 + 6 * Math.sin(x / W * Math.PI)); c.lineTo(R, mid + 30); c.closePath(); c.fill();
          const sx = L + ((t * 120) % W); c.strokeStyle = 'rgba(192,57,43,.55)'; c.lineWidth = 4; c.beginPath(); c.moveTo(sx, mid - 100); c.lineTo(sx, mid + 30); c.stroke();
          U.tag(c, '紅外線穿過矽，量剩多厚', sx, mid - 108, { align: 'center', size: 14, color: '#c0392b' });
          U.tag(c, '中間比較薄 → 不均勻', w / 2, mid + 84, { align: 'center', size: 14, color: K.bad });
        } else if (i === 2) {
          U.box(c, K.core, L, mid, W, 60);
          for (let k = 0; k < 14; k++) { const x = L + W * (k + .5) / 14, hh = k === 9 ? 10 : 22; c.fillStyle = '#c9793b'; c.fillRect(x - 6, mid - hh, 12, hh); c.fillStyle = '#c8ccd2'; c.fillRect(x - 6, mid - hh - 6, 12, 6); }
          const sx = L + ((t * 0.25) % 1) * W; c.fillStyle = 'rgba(31,122,77,.18)'; c.fillRect(sx - 3, mid - 90, 6, 90);
          c.strokeStyle = 'rgba(31,122,77,.8)'; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(L, mid - 28); c.lineTo(R, mid - 28); c.stroke(); c.setLineDash([]);
          U.tag(c, '這顆比較矮 → 接不到', L + W * 9.5 / 14, mid + 90, { align: 'center', size: 14, color: K.bad });
          U.tag(c, '雷射／白光掃過去，量每顆高度', w / 2, mid - 100, { align: 'center', size: 14, color: K.good });
        } else if (i === 3) {
          let y = mid + 70; for (let k = 0; k < 6; k++) { c.fillStyle = K.fill; c.fillRect(L + 60, y - 6, W - 120, 6); y -= 6; c.fillStyle = k % 2 ? K.core : K.core2; c.fillRect(L + 60, y - 18, W - 120, 18); y -= 18; }
          c.fillStyle = '#fbfcfd'; c.beginPath(); c.ellipse(L + W * .62, mid + 70 - 3 * 24 - 3, 18, 3, 0, 0, 7); c.fill(); c.strokeStyle = K.bad; c.stroke();
          U.tag(c, '空洞', L + W * .62 + 26, mid + 70 - 3 * 24 + 2, { size: 14, color: K.bad });
          const sx = L + 60 + ((t * 0.3) % 1) * (W - 120); c.fillStyle = '#5a6470'; c.fillRect(sx - 14, y - 40, 28, 18);
          for (let r = 1; r < 4; r++) { c.strokeStyle = `rgba(47,111,214,${.5 - r * .12})`; c.beginPath(); c.arc(sx, y - 22, r * 10 + (t * 30) % 10, .2 * Math.PI, .8 * Math.PI); c.stroke(); }
          U.tag(c, '超音波探頭掃過去，空洞會反射', sx, y - 50, { align: 'center', size: 14, color: '#2f6fd6' });
        } else {
          let y = mid + 70; U.box(c, K.base, L + 60, y - 16, W - 120, 16); y -= 16;
          for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? K.core : K.core2; c.fillRect(L + 60, y - 14, W - 120, 12); y -= 14; }
          const pr = Math.sin(Math.min(1, p) * Math.PI / 2); c.fillStyle = '#3e4b5b'; c.fillRect(L + 40, mid + 70 + 50 - pr * 40, W - 80, 14);
          for (let k = 0; k < 16; k++) { const x = L + 70 + (W - 140) * k / 15; c.strokeStyle = '#3e4b5b'; c.beginPath(); c.moveTo(x, mid + 70 + 50 - pr * 40); c.lineTo(x, mid + 70 + 4 + (1 - pr) * 40); c.stroke(); }
          U.tag(c, '探針卡從底下接觸，通電測每一個位元', w / 2, mid + 120, { align: 'center', size: 14, color: '#17202b' });
          if (p > .9) U.tag(c, '壞的那一列 → 換成備用列', w / 2, y - 16, { align: 'center', size: 14, color: K.good });
        }
      });
    },
    src: 'KLA、Onto、Camtek 等設備商公開應用說明；SK 海力士 Newsroom；示意',
    notes: `前面每一頁都有一張「這裡要量什麼」小卡，這一頁把它串起來：跟著一疊 HBM 走 5 站。為什麼這麼重要？一顆 AI 晶片旁邊有 8 疊 HBM，任何一疊壞掉，整顆一起報廢，而且越後面才發現，損失越大。

第一站，挖完孔：量孔挖多深、孔壁好不好。用光學量測，從上面打光，看反射回來的干涉。沒抓到的話，孔太淺，磨薄後銅露不出來，這一片就不通。

第二站，磨薄之後：量剩多厚、厚度均不均勻、整片翹不翹。矽對紅外線是透明的，所以可以用紅外線穿過去量厚度。太薄或不均勻，疊的時候就會裂、翹，接點對不上。

第三站，長好微凸塊：量每一顆凸塊的高度一不一致，叫做共平面度，用雷射或白光 3D 掃描。只要有一顆比較矮，就接不到。

第四站，疊好、填好膠：檢查對準、填膠有沒有空洞。用超音波掃描，空洞會把聲波反射回來；必要時用 X 光看接點。空洞會讓熱散不掉、接點慢慢裂開。

第五站，整疊測試：用探針卡通電，測每一個記憶體位元好不好、跑不跑得到速度。壞的那一列，可以換成事先留好的備用列，這叫修補。

這些量測資料會回饋給前面的機台自動修正，就是第二部分講的 APC。下一頁看 HBM 的下一代：HBM4。`
  });

  /* ======================= ⑩ HBM4：[① 有什麼不同｜② 底層為什麼換邏輯製程（四步因果鏈＋好處＋代價）] ======================= */
  const HBMROWS = [['資料線', '1,024 條', '2,048 條（加倍）'], ['每疊頻寬', '約 1.2 TB/s', '約 2 TB/s 以上'], ['疊幾層', '8–12 層', '12–16 層'], ['每疊容量', '最多約 36 GB', '36–48 GB（規格上限 64 GB）'], ['底層晶片', '記憶體廠自家 DRAM 製程', '多家改用邏輯製程（可客製）']];
  // 為什麼換：每一步在 3D 圖上亮哪些零件（base＝HBM4 邏輯底層、baseD＝HBM3E DRAM 底層、trace＝中介層裡的資料線）
  const H4S = [
    { t: '底層晶片是整疊的「總機」', d: '最底下那一片不存資料：它把 GPU 送來的訊號分給每一層、把資料收齊送回去，還負責測試、修補壞掉的位置、分配電力。這些幾乎都是<b>邏輯電路</b>的工作。', hi: ['base', 'baseD'] },
    { t: 'HBM4：總機的工作量加倍', d: '資料線從 1,024 條加倍到 <b>2,048 條</b>，獨立通道從 16 個加倍到 <b>32 個</b>，每條線還要跑更快。可是整疊大小不變，一樣擠在約 11 × 11 mm 底下。', hi: ['base', 'baseD', 'trace'] },
    { t: 'DRAM 製程做不來', d: 'DRAM 製程是為了存資料而生：電晶體為了<b>不漏電</b>做得比較慢，金屬線只有 <b>3–4 層</b>。要在同樣大小裡拉兩千多條高速線：線拉不開、跑不快、還耗電。', hi: ['baseD'] },
    { t: '換成邏輯製程', d: '邏輯製程的電晶體<b>又快又省電</b>，金屬線可以疊<b>十幾層</b>，線拉得開。SK 海力士交給台積電 12 奈米級、三星用自家 4 奈米：從這一代起，HBM 最底下是一顆邏輯晶片。', hi: ['base'] }
  ];
  const H4V = { th: .3, ph: 1.08, d: 54, tx: 0, ty: 4, tz: 0 }, H4VB = { th: .3, ph: 1.32, d: 40, tx: 0, ty: 3.2, tz: 0 };
  P({
    id: 'hbm4', minutes: 4, short: 'HBM4：底層換邏輯製程（為什麼、好處）',
    title: 'HBM4：資料線加倍，底層晶片交給邏輯製程', en: 'HBM4 & the Logic Base Die',
    thesis: 'HBM4 的資料線從 1,024 條<b>加倍到 2,048 條</b>，最底下的底層晶片也改用<b>邏輯製程</b>，交給台積電等晶圓代工。第二個分頁看：<b>為什麼要換、換了有什麼好處</b>。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('h4-t', ['① HBM4 有什麼不同', '② 底層為什麼換邏輯製程'], 0)}${U.seg('h4-n', ['12 層', '16 層'], 0)}</div>${fig3d('h4-host', '左：HBM3E　中：GPU　右：HBM4（藍色＝邏輯製程的底層晶片）')}
        <div id="h4-a"><table class="t" style="font-size:15px"><tr><th>項目</th><th>HBM3E</th><th style="color:#1f4fb5">HBM4</th></tr>${HBMROWS.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td style="color:#1f4fb5;font-weight:600">${r[2]}</td></tr>`).join('')}</table></div>
        <div id="h4-b" hidden>${U.stepperHTML('h4-st')}</div></div>
      <div class="col">
        <div id="h4-r0" style="display:flex;flex-direction:column;gap:12px">
          <div class="card key"><h4>三家的 HBM4 底層晶片誰做</h4><table class="t" style="font-size:15.5px"><tr><td><b>SK 海力士</b></td><td>台積電 12 奈米級；據報導 HBM4E 考慮 3 奈米</td></tr><tr><td><b>三星</b></td><td>自家晶圓代工 4 奈米（記憶體＋代工一條龍）</td></tr><tr><td><b>美光</b></td><td>HBM4 用自家製程；HBM4E 起交給台積電</td></tr></table></div>
          <div class="controls">${goBtn('hbmd', '⑤ DRAM 和邏輯製程差在哪')}</div>
        </div>
        <div id="h4-r1" style="display:none;flex-direction:column;gap:12px">
          <div class="card key"><h4>換成邏輯製程，好在哪？</h4><p style="font-size:15.5px;margin:0"><b>① 跑得更快</b>：撐得起 2,048 條高速線；三星 4 奈米底層，每條線跑到約 11.7 Gb/s（規格 8）<br><b>② 更省電</b>：搬同樣的資料，介面耗電更少；據報導台積電 3 奈米客製底層，目標效率約翻倍<br><b>③ 放得下更多功能</b>：電路更密，測試、修補、糾錯都放得進來<br><b>④ 可以客製</b>：把原本在 GPU 裡的部分電路搬進來（⑪ 細講）</p></div>
          <div class="card alt"><h4>代價</h4><p style="font-size:15px;margin:0"><b>變貴</b>：據報導，台積電做的底層晶片一片約是 DRAM 核心晶片的 3–4 倍<br><b>多一家合作</b>：記憶體廠要和晶圓代工一起設計、排產能、分利潤</p></div>
          <div class="controls">${goBtn('hbmd', '⑤ DRAM 和邏輯製程差在哪')}${goBtn('hbmf', '⑪ 客製 HBM')}</div>
        </div>
        <div class="analogy" style="margin-top:auto"><div class="ic">${U.icon('stack')}</div><div><h4>比喻</h4><p>大樓的一樓大廳改請專業團隊設計：電梯和門變多、動線更快，樓上的住戶（記憶體）不用動。</p></div></div>
      </div></div>`,
    init(el, ctx) {
      const m3 = window.HBM3D && HBM3D.mount(U.$(el, '#h4-host'), ctx, { mode: 'compare', layers: 12, layersR: 12, view: H4V });
      let tab = 0, step = 0;
      const apply = () => {
        if (!m3) return;
        m3.highlight(tab ? H4S[step].hi : null, tab ? 0xff2a10 : null); m3.view(tab ? H4VB : H4V);
      };
      U.stepper(el, 'h4-st', H4S, k => { step = k; apply(); }, ctx, { interval: 4200 });
      U.onSeg(el, 'h4-t', i => {
        tab = i; U.$(el, '#h4-a').hidden = !!i; U.$(el, '#h4-b').hidden = !i;
        U.$(el, '#h4-r0').style.display = i ? 'none' : 'flex'; U.$(el, '#h4-r1').style.display = i ? 'flex' : 'none';
        apply();
      });
      U.onSeg(el, 'h4-n', i => { m3 && m3.set({ layersR: i ? 16 : 12 }); });
    },
    src: 'JEDEC JESD270-4（2025-04）；台積電技術論壇（N12／N5 底層晶片）；Samsung FY25 財報新聞稿（HBM4 11.7 Gbps、4 奈米底層）；美光 FQ4-FY25 法說會；TrendForce（2025-12 C-HBM4E N3P、2026-03）；底層晶片成本為據報導',
    notes: `HBM 的下一代：HBM4，2026 年開始量產。畫面左邊是 HBM3E，中間是 GPU，右邊是 HBM4。

先看第一個分頁，HBM4 有什麼不同。第一個變化：資料線從 1,024 條加倍到 2,048 條，看中介層裡的小點，右邊明顯更密，所以每一疊的頻寬從大約 1.2 TB/s 提高到 2 TB/s 以上。層數也增加，可以切到 16 層。第二個變化，和台積電直接相關：看最底下那一片。左邊 HBM3E 的底層晶片是黃褐色，由記憶體廠用自家的 DRAM 製程做；右邊 HBM4 的底層晶片是藍色，改用邏輯製程。右上的表：SK 海力士交給台積電 12 奈米級，據報導下一代考慮 3 奈米；三星用自家晶圓代工的 4 奈米，主打記憶體加代工一條龍；美光 HBM4 用自家製程，HBM4E 起交給台積電。

為什麼要換？切到第二個分頁，分四步看，3D 圖會把講到的地方亮起來。

第一步，底層晶片在做什麼。它不存資料，是整疊 HBM 的總機：把 GPU 送來的訊號分給每一層，把資料收齊送回去，還負責測試、修補壞掉的位置、分配電力。這些幾乎都是邏輯電路的工作。

第二步，HBM4 讓總機的工作量加倍。資料線從 1,024 條變 2,048 條，獨立通道從 16 個變 32 個，每條線還要跑更快。可是整疊的大小不變，一樣擠在大約 11 乘 11 毫米底下。

第三步，DRAM 製程做不來。DRAM 製程是為了存資料而生的：電晶體為了不漏電，做得比較慢；金屬線只有三、四層。要在同樣大小裡拉兩千多條高速線，線拉不開、跑不快，還耗電。

第四步，換成邏輯製程。邏輯製程的電晶體又快又省電，金屬線可以疊十幾層，線拉得開。所以從這一代起，HBM 最底下是一顆邏輯晶片。

右邊是換了之後的四個好處。第一，跑得更快：撐得起 2,048 條高速線，三星用 4 奈米底層，每條線跑到大約 11.7 Gb/s，比規格的 8 還快。第二，更省電：搬同樣的資料，介面耗電更少；據報導，台積電 3 奈米的客製底層晶片，目標是效率大約翻倍。第三，放得下更多功能：電路更密，測試、修補、糾錯都放得進來。第四，可以客製：把原本在 GPU 裡的部分電路搬進 HBM 底下，下一頁細講。

也有代價：據報導，台積電做的底層晶片，一片大約是 DRAM 核心晶片的三到四倍貴；記憶體廠也要和晶圓代工一起設計、排產能、分利潤。記憶體廠和晶圓代工廠，從這一代開始變成合作夥伴，對台積電來說，就是底層晶片加上 CoWoS 封裝兩門生意。下一頁看再往後會怎麼走。`
  });

  /* ======================= ⑪ 下一步 ======================= */
  const GEN = [['HBM3', '2022', 0.8, '1,024 條・8–12 層'], ['HBM3E', '2024', 1.2, '1,024 條・8–12 層'], ['HBM4', '2026', 2.0, '2,048 條・12–16 層・底層邏輯製程'], ['HBM4E', '約 2027', 3.0, '更快・客製底層晶片（規劃）'], ['HBM5', '約 2029–30', 0, '預計改用混合鍵合（規劃）']];
  const GPU = [['H100', '2022', 80, 3.35], ['B200', '2024', 192, 8], ['Rubin', '2026', 288, 19.2]];
  const ALT = [
    ['GDDR7：先讀長文件的那一段', 'NVIDIA Rubin CPX 用 128 GB GDDR7，專門處理「先把整份長文件讀進來」的階段：這一段比較吃算力、不那麼吃頻寬，用便宜的記憶體就好（預計 2026 年底）。'],
    ['LPDDR 模組（SOCAMM2）：給 CPU', 'AI 伺服器裡的 CPU 用手機那種省電記憶體做成模組，Vera CPU 配到 1.5 TB；容量大、便宜，但頻寬比 HBM 低很多。'],
    ['高頻寬快閃記憶體（HBF）', '把 NAND 快閃記憶體像 HBM 一樣疊起來，每疊最多 512 GB，適合只讀不寫的模型資料；SK 海力士與 SanDisk 推動，樣品約 2027 年。'],
    ['CXL 記憶體擴充', '透過標準介面，在伺服器裡多插一大塊 DRAM，當作「慢一點但很大」的第二層記憶體。'],
    ['SPHBM4：放在一般封裝基板上', 'JEDEC 2026 年的新標準：同樣的 HBM4 記憶體晶片，改成較少條、較快的線，可以不用矽中介層，成本較低。']
  ];
  P({
    id: 'hbmf', minutes: 3, short: 'HBM 下一步：路線、客製、替代',
    title: 'HBM 下一步：更多層、客製底層、也不一定都用 HBM', en: 'What Comes Next',
    thesis: '每一代 HBM 都更快、更多層；底層晶片開始<b>客製</b>，HBM 不再是人人一樣的通用品。疊到 16 層、20 層以上，<b>微凸塊佔掉太多高度</b>，下一步要換接法。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('hf-m', ['① 路線', '② 客製 HBM', '③ 不一定都用 HBM（可略）'], 0)}</div>
        <div class="fig grow"><div class="fig-title"><span id="hf-ft"></span><span id="hf-fr">示意</span></div><div class="fig-canvas"><canvas id="hf-cv"></canvas><div class="hcards" id="hf-alt" hidden style="position:absolute;inset:0">${ALT.map(([t, d]) => `<div class="card"><h4>${t}</h4><p>${d}</p></div>`).join('')}</div></div></div></div>
      <div class="col">
        <div class="card key"><h4 id="hf-h"></h4><div class="bigword" id="hf-t" style="font-size:24px"></div><p id="hf-d" style="font-size:16px;margin:4px 0 0"></p></div>
        <ul class="points simple"><li>頻寬：每一代每疊再快 1.5 倍左右</li><li>底層晶片：從記憶體廠自己做 → 交給晶圓代工 → <b>客製</b></li><li>接法：微凸塊 → 混合鍵合（約 HBM5）</li></ul>
        <div class="card alt"><h4>留一個問題給 3DIC</h4><p style="font-size:16px">疊到 16、20 層以上，微凸塊和填膠佔掉太多高度、散熱也卡住。<b>能不能不要微凸塊，銅對銅直接接？</b></p><div class="controls" style="margin-top:8px">${goBtn('pkg3', '混合鍵合')}</div></div>
      </div></div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#hf-cv'));
      let tab = 0, p = 0;
      const HD = [['路線', 'H100 → Rubin：頻寬約 5.7 倍', '四年內，每顆 GPU 旁的記憶體容量從 80 GB 到 288 GB，頻寬從 3.35 到 19.2 TB/s。'],
        ['客製 HBM', '把 GPU 的部分電路搬進 HBM 底層', '台積電推出客製底層晶片（3 奈米級，據報導效率約 2 倍）；美光和 NVIDIA 合作客製 HBM4E；SK 海力士推「Custom HBM」。代價：每個客戶一種，記憶體不再是通用品。'],
        ['不一定都用 HBM', 'HBM 貴又缺：分工用不同記憶體', '比較不吃頻寬的工作，改用便宜、容量大的記憶體；HBM 留給最吃頻寬的地方。']];
      U.onSeg(el, 'hf-m', i => {
        tab = i; p = 0; U.$(el, '#hf-alt').hidden = i !== 2; U.$(el, '#hf-cv').style.display = i === 2 ? 'none' : '';
        U.$(el, '#hf-h').textContent = HD[i][0]; U.$(el, '#hf-t').textContent = HD[i][1]; U.$(el, '#hf-d').textContent = HD[i][2];
        U.$(el, '#hf-ft').textContent = ['上：每一代、每一疊的頻寬　下：每顆 GPU 旁的 HBM', '客製底層晶片：原本在 GPU 裡的電路，搬進 HBM 最底下', '其他記憶體選項（依公開發表與報導）'][i];
        U.$(el, '#hf-fr').textContent = i === 2 ? '' : '示意';
      });
      ctx.raf((dt, t) => {
        p = Math.min(1, p + dt / 1.2); const e = U.ease(p); c.clearRect(0, 0, w, h);
        if (tab === 0) {
          const L = 130, R = w * .55, top = 18, rh = (h * .5 - top) / GEN.length;
          GEN.forEach(([n, y, bw, d], k) => {
            const yy = top + k * rh, bl = bw ? (R - L) * bw / 3.3 * e : 0;
            U.txt(c, n, L - 10, yy + rh * .55, { align: 'right', size: 16, w: 700, color: k === 2 ? '#1f4fb5' : '#17202b' });
            U.txt(c, y, L - 10, yy + rh * .55 + 16, { align: 'right', size: 12.5, color: '#6a7888' });
            if (bw) { c.fillStyle = k >= 3 ? 'rgba(31,79,181,.35)' : k === 2 ? '#1f4fb5' : '#9fb5e3'; c.fillRect(L, yy + 6, bl, rh - 14); U.txt(c, `約 ${bw} TB/s`, L + bl + 8, yy + rh * .55, { size: 14.5, w: 700, color: '#17202b' }); }
            else U.txt(c, '還沒定', L + 6, yy + rh * .55, { size: 14.5, color: '#6a7888' });
            U.txt(c, d, R + 105, yy + rh * .55, { size: 13.5, color: '#3e4b5b' });
          });
          const y0 = h * .56, gh = (h - y0 - 10) / 3;
          U.txt(c, '每顆 GPU 旁的 HBM：容量（黃）與頻寬（藍）', 10, y0 + 4, { size: 14.5, w: 700, color: '#17202b' });
          GPU.forEach(([n, y, cap, bw], k) => {
            const yy = y0 + 14 + k * gh;
            U.txt(c, `${n}（${y}）`, L - 10, yy + gh * .45, { align: 'right', size: 14.5, w: 700, color: '#17202b' });
            const cl = (R - L) * cap / 300 * e, bl = (R - L) * bw / 20 * e;
            c.fillStyle = K.core2; c.fillRect(L, yy + 4, cl, gh * .36); U.txt(c, `${cap} GB`, L + cl + 6, yy + 4 + gh * .3, { size: 13.5, color: '#17202b' });
            c.fillStyle = '#5f8fe0'; c.fillRect(L, yy + 6 + gh * .38, bl, gh * .36); U.txt(c, `${bw} TB/s`, L + bl + 6, yy + 6 + gh * .7, { size: 13.5, color: '#17202b' });
          });
        } else {
          const gx = 40, gw2 = w * .42, gy = 60, gh2 = h - 160, hx = w * .62, hw = w * .3, base = h - 60;
          U.box(c, K.gpu, gx, gy, gw2, gh2); U.txt(c, 'GPU', gx + gw2 / 2, gy + 26, { align: 'center', size: 17, w: 700, color: '#17202b' });
          for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? K.core : K.core2; c.fillRect(hx, base - 64 - (k + 1) * 22, hw, 20); }
          U.box(c, '#5f8fe0', hx, base - 64, hw, 64); U.txt(c, '底層晶片（邏輯製程）', hx + hw / 2, base - 46, { align: 'center', size: 14, w: 700, color: '#fff' });
          U.txt(c, 'HBM4E（客製）', hx + hw / 2, base - 64 - 8 * 22 - 10, { align: 'center', size: 15, w: 700, color: '#17202b' });
          const blocks = [['記憶體控制', '#e8590c'], ['客戶自己的電路', '#7a52c7']];
          blocks.forEach(([n, col], k) => {
            const f = U.ease(U.clamp((((t * .35) % 1.4) - k * .15) / .7, 0, 1));
            const x0 = gx + 30, y0 = gy + 70 + k * 70, x1 = hx + 10 + k * (hw / 2 - 5), y1 = base - 36;
            const x = U.lerp(x0, x1, f), y = U.lerp(y0, y1, f), bw = U.lerp(gw2 - 60, hw / 2 - 15, f), bh = U.lerp(52, 30, f);
            c.fillStyle = col; c.globalAlpha = .85; c.fillRect(x, y, bw, bh); c.globalAlpha = 1;
            U.txt(c, n, x + bw / 2, y + bh / 2 + 5, { align: 'center', size: f > .5 ? 12 : 14, w: 700, color: '#fff' });
          });
          U.tag(c, 'GPU 省下面積和耗電；HBM 變成「為這位客戶量身做」', w / 2, h - 18, { align: 'center', size: 14.5, color: '#1f4fb5' });
        }
      });
    },
    src: 'JEDEC JESD270-4、SPHBM4（JESD330-4）；NVIDIA H100／B200／Vera Rubin 規格頁（Rubin 19.2 TB/s 為 2026-10 更新）；TrendForce；美光 FQ4-FY26 法說會；OCP HBF 規格（2026-08）',
    notes: `HBM 專題最後一頁：下一步會怎麼走。

第一個分頁，路線。上面是每一代、每一疊的頻寬：HBM3 大約 0.8 TB/s，HBM3E 1.2，HBM4 資料線加倍到 2 TB/s 以上，HBM4E 大約 3，HBM5 預計 2029 到 2030 年，規格還沒定。下面是每顆 GPU 旁邊的 HBM：從 2022 年的 H100，80 GB、每秒 3.35 TB，到 2026 年的 Rubin，288 GB、每秒 19.2 TB，四年內頻寬大約 5.7 倍。

第二個分頁，客製 HBM。上一頁說底層晶片改用邏輯製程，下一步就是客製：把原本放在 GPU 裡的部分電路，例如記憶體控制，甚至客戶自己的電路，搬進 HBM 最底下。台積電推出 3 奈米級的客製底層晶片；美光和 NVIDIA 合作客製 HBM4E；SK 海力士也推客製 HBM。好處是 GPU 省下面積和耗電；代價是每個客戶一種，HBM 不再是人人通用的標準品。

【可略】第三個分頁：不一定都用 HBM。HBM 又貴又缺，所以業界開始分工：比較不吃頻寬的工作改用便宜、容量大的記憶體，例如 NVIDIA 的 Rubin CPX 用 GDDR7 處理讀長文件的階段；CPU 用 LPDDR 做成的模組；也有人把快閃記憶體像 HBM 一樣疊起來。HBM 還是留給最吃頻寬的地方。

最後留一個問題。疊到 16 層、20 層以上，層和層之間的微凸塊和填膠佔掉太多高度，熱也卡住。能不能不要微凸塊，讓上下兩片的銅直接對銅接起來？這個問題帶進 3DIC：下一頁先看，除了記憶體，為什麼連運算晶片也要往上疊；答案在後面的混合鍵合。`
  });
})();
