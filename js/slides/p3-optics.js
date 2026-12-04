/* 第三部分 ① 先進封裝 · 光通訊（6 頁；接在 3D 小結 wrap3d 之後、背面供電 bsx 之前，頁序在 index.html）
   ① aigpu 大模型要幾顆 GPU（必講）→ ② nvl NVLink（必講）→ ③ opt1 銅到極限、光又太耗電（可略）
   → ④ oeng 光學引擎（可略）→ ⑤ cpo 從插拔到 CPO（必講）→ ⑥ coupe 台積電 COUPE 與量測（必講）
   分鏡見 docs/cpo-storyboard.md；光通訊小地圖在這裡註冊：頁面用 map: { set: 'opt', at: 站 key } */
(function () {
  const A = Deck.add.bind(Deck);
  const EP = '第三部分 · ① 先進封裝 · 光通訊';
  const PU = '#b04fc9', PUD = '#6b3fb0', CU = '#c9793b', GO = '#e0a33a', BL = '#1f4fb5', GPU = '#9fb5e3';
  const INK = '#17202b', INK2 = '#3e4b5b', INK3 = '#6a7888', OK = '#1f7a4d', BAD = '#b3261e', OR = '#a8541e';
  const figT = (el, id) => U.$(el, '#' + id).closest('.fig').querySelector('.fig-title span');
  const goBtns = list => list.map(([id, n]) => `<button class="btn" type="button" data-go="${id}" style="padding:4px 10px;font-size:14.5px">${n} →</button>`).join('');
  const wireGo = el => U.$$(el, '[data-go]').forEach(b => { b.onclick = () => Deck.goId(b.dataset.go); });
  const n0 = v => Math.round(v).toLocaleString('en-US');
  const keyCard = p => `<div class="card key"><h4 id="${p}-h" style="text-transform:none"></h4><div class="bigword" id="${p}-v"></div><p id="${p}-p" style="font-size:16.5px"></p></div>`;
  const setKey = (el, p, hd, v, d) => { U.$(el, '#' + p + '-h').textContent = hd; U.$(el, '#' + p + '-v').textContent = v; U.$(el, '#' + p + '-p').innerHTML = d; };
  const bez = (x0, y0, x1, y1, x2, y2, x3, y3, g) => { const u = 1 - g; return [u * u * u * x0 + 3 * u * u * g * x1 + 3 * u * g * g * x2 + g * g * g * x3, u * u * u * y0 + 3 * u * u * g * y1 + 3 * u * g * g * y2 + g * g * g * y3]; };

  Deck.MAPS.opt = {
    label: '光通訊這一段',
    items: [['n', '要幾顆'], ['nvl', 'NVLink'], ['cu', '銅與光'], ['oe', '光學引擎'], ['cpo', 'CPO'], ['coupe', 'COUPE']]
  };

  /* ---------- ① 大模型要幾顆 GPU：訓練和推論 ---------- */
  // 訓練：[滑桿名稱, 顆數, 顯示, 時間, 依據, 標記, 放得下要幾顆]（依據見 docs/cpo-storyboard.md 第 4 節）
  const TRAIN = [
    { full: '35B 模型（350 億參數）', gpu: 2000, gs: '約 2,000 顆', time: 'H100 跑約 2.4 個月（4,000 顆約 5 週）', src: '估算：依 Llama 3.1 70B 公開的 700 萬 GPU 小時，按參數比例減半', tag: '估算', mem: '光是放下訓練要用的東西：約 560 GB，一顆放不下，至少 8 顆' },
    { full: '405B 模型（Llama 3.1）', gpu: 16384, gs: '約 16,000 顆', time: 'H100 合計約 3,100 萬 GPU 小時', src: 'Meta 公開', tag: '', mem: '光是放下：約 6.5 TB，至少 80 幾顆' },
    { full: '約 2T 模型（Llama 4 Behemoth）', gpu: 32000, gs: '約 32,000 顆', time: '讀了 30 兆以上個字詞', src: 'Meta 公開（模型沒有釋出）', tag: '', mem: '光是放下：約 32 TB，約 400 顆' },
    { full: '3T～6T 模型（xAI）', gpu: 100000, gs: '十萬顆以上', time: '在十萬顆以上的叢集訓練', src: '據報導：Musk 的說法與媒體報導，沒有官方文件', tag: '據報導', mem: '光是放下：48 TB 起，幾百到上千顆' }
  ];
  const RACK = 72;
  const TXT = '晶圓先塗上光阻，再用極紫外光把電路圖案印上去，這一步叫微影；接著用電漿把沒有光阻保護的地方蝕刻掉，再鋪上新的薄膜，一層一層往上做……';
  A({
    id: 'aigpu', part: 3, minutes: 4, short: '大模型要幾顆 GPU（光通訊開頭）', eyebrow: EP, map: { set: 'opt', at: 'n' },
    title: '大模型要幾顆 GPU？訓練上萬顆，推論也要一群', en: 'How Many GPUs Does a Large Model Need?',
    thesis: '模型越大，訓練要的 GPU 從<b>幾千顆</b>跳到<b>十萬顆以上</b>；連推論，一個大模型也要<b>十幾顆一起跑</b>。這麼多 GPU 要像一顆一樣合作，<b>GPU 之間的路</b>就是關鍵。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('ag-t', ['① 訓練要幾顆', '② 推論也要一群'], 0)}</div>${U.figHTML('ag-cv', '', '示意')}
        <div class="controls" id="ag-c0">${U.range('ag-m', '模型大小', 0, 3, 1, 0, '')}</div>
        <div class="controls" id="ag-c1" hidden>${U.seg('ag-s', ['35B 模型', '3T 模型'], 0)}${U.seg('ag-l', ['GPU 之間：一般連線', 'GPU 之間：NVLink'], 0)}</div></div>
      ${U.side({
        top: keyCard('ag'),
        points: ['35B 訓練約兩千顆，3T 以上十萬顆', '推論：大模型要十幾顆才放得下', '每算一步、吐一個字，都要互傳'],
        analogy: { icon: 'pen', t: '比喻', p: '抄一整座圖書館：找幾千人分工，但每抄完一頁都要對一次稿。推論像一套百科全書太厚，要分放十幾個書架，每答一題都得翻遍。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#ag-cv')), ft = figT(el, 'ag-cv');
      let tab = 0, mi = 0, sm = 0, lk = 0, lnN = Math.log(Math.ceil(TRAIN[0].gpu / RACK)), chars = 0, hold = 0, last = 0, pulses = [];
      const upd = () => {
        if (tab === 0) { const m = TRAIN[mi]; setKey(el, 'ag', m.full, m.gs + ' GPU', `${m.time}<br><span style="color:var(--ink-3);font-size:14.5px">${m.src}</span>`); return; }
        setKey(el, 'ag', '推論：一個大模型也要一群', sm ? '3T：至少 11 顆才放得下' : '35B：1 顆就放得下',
          sm ? '<b>放不下</b>：3 TB 要切成十幾份<br><b>要快</b>：每吐一個字，十幾顆都要互傳<br><b>人很多</b>：上億人一起用、推理模型一題想幾千字'
            : '約 35 GB，一顆 GPU（約 288 GB）放得下，不用互傳。切到 3T 看看。');
      };
      const reset = () => { chars = 0; hold = 0; last = 0; pulses = []; };
      U.onSeg(el, 'ag-t', i => { tab = i; [0, 1].forEach(k => { U.$(el, '#ag-c' + k).hidden = k !== i; }); ft.textContent = ['機房地板俯視：亮起來的是這次訓練要用的機櫃', '左：模型放在幾顆 GPU 上　右：AI 一個字一個字吐出答案'][i]; reset(); upd(); });
      U.bind(el, 'ag-m', v => { mi = v; upd(); }, v => TRAIN[v].full);
      U.onSeg(el, 'ag-s', i => { sm = i; reset(); upd(); });
      U.onSeg(el, 'ag-l', i => { lk = i; reset(); upd(); });
      const wrapT = (s, mw) => { const out = []; let line = ''; for (const ch of s) { if (c.measureText(line + ch).width > mw) { out.push(line); line = ch; } else line += ch; } out.push(line); return out; };
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        if (tab === 0) {
          // 機房地板：一格一櫃（0.6 m 寬、1.2 m 深，加 1.2 m 走道），右邊放同比例尺的籃球場
          const m = TRAIN[mi], NR = Math.ceil(m.gpu / RACK);
          lnN += (Math.log(NR) - lnN) * Math.min(1, dt * 3);
          const N = Math.max(1, Math.round(Math.exp(lnN)));
          const L = 20, top = 78, bot = h - 52, Wr = w * 0.66 - L, Hr = bot - top, cx0 = w * 0.66 + 24, Wc = w - cx0 - 16;
          const rows = Math.max(1, Math.round(Math.sqrt(N / (4 * Wr / Hr)))), cols = Math.ceil(N / rows);
          const mpp = Math.max(cols * 0.6 / Wr, rows * 2.4 / Hr, 28 / Wc), pw = 0.6 / mpp, rd = 1.2 / mpp, rp = 2.4 / mpp;
          U.txt(c, `${m.gs} GPU ≈ ${mi === 3 ? '1,400 櫃以上' : '約 ' + n0(NR) + ' 櫃'}${m.tag ? `（${m.tag}）` : ''}`, L, 34, { size: 22, w: 700, color: INK });
          U.txt(c, '一格＝一櫃（以 72 顆換算）加走道；只畫機櫃，不含電力和冷卻設備（示意）', L, 58, { size: 13.5, color: INK3 });
          c.fillStyle = '#eef1f5'; c.fillRect(L - 5, top - 5, cols * pw + 10, Math.ceil(N / cols) * rp + 6);
          for (let k = 0; k < N; k++) {
            const x = L + (k % cols) * pw, y = top + Math.floor(k / cols) * rp;
            c.fillStyle = '#3e4b5b'; c.fillRect(x + pw * 0.06, y, Math.max(0.8, pw * 0.88), rd);
            if (pw >= 4) { c.globalAlpha = 0.55 + 0.45 * Math.sin(t * 3 + k * 1.7); c.fillStyle = GPU; c.fillRect(x + pw * 0.22, y + rd * 0.18, pw * 0.56, rd * 0.64); c.globalAlpha = 1; }
          }
          const cw = 28 / mpp, ch = 15 / mpp, bx = cx0 + (Wc - cw) / 2, by = top + 10;
          c.fillStyle = '#e9c58f'; c.fillRect(bx, by, cw, ch); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.strokeRect(bx + 3, by + 3, cw - 6, ch - 6);
          c.beginPath(); c.moveTo(bx + cw / 2, by + 3); c.lineTo(bx + cw / 2, by + ch - 3); c.stroke(); c.beginPath(); c.arc(bx + cw / 2, by + ch / 2, 1.8 / mpp, 0, 7); c.stroke();
          U.txt(c, '籃球場 28 × 15 公尺', bx + cw / 2, by + ch + 22, { align: 'center', size: 14, w: 700, color: INK2 });
          U.txt(c, '（同一個比例尺）', bx + cw / 2, by + ch + 40, { align: 'center', size: 13, color: INK3 });
          U.tag(c, m.mem, L, h - 16, { size: 15, color: OR });
        } else {
          const big = sm === 1, NG = big ? 11 : 1, rate = !big ? 40 : lk ? 30 : 5;
          if (hold > 0) { hold -= dt; if (hold <= 0) { chars = 0; last = 0; } } else { chars += rate * dt; if (chars >= TXT.length) { chars = TXT.length; hold = 2.2; } }
          const nc = Math.floor(chars);
          if (big && nc > last) for (let q = 0; q < 6; q++) pulses.push({ a: Math.floor(Math.random() * NG), b: Math.floor(Math.random() * NG), f: 0 });
          last = nc;
          // 左：模型放在幾顆 GPU 上（黃色＝放了模型的記憶體）
          const L = 20, LW = w * 0.47;
          U.txt(c, big ? '3T 模型：權重約 3 TB' : '35B 模型：權重約 35 GB', L, 30, { size: 17, w: 700, color: INK });
          U.txt(c, '一顆 GPU 的記憶體約 288 GB；黃色＝放了模型的部分', L, 52, { size: 13.5, color: INK3 });
          const cols = big ? 4 : 1, gw = big ? Math.min(100, (LW - 20) / 4 - 16) : 130, gh = gw * 0.92, gap = 16;
          const pos = []; for (let k = 0; k < NG; k++) pos.push([L + 10 + (k % cols) * (gw + gap), 72 + Math.floor(k / cols) * (gh + gap)]);
          if (big) { c.strokeStyle = lk ? 'rgba(31,79,181,.28)' : 'rgba(138,150,166,.28)'; c.lineWidth = lk ? 2 : 1; for (let a = 0; a < NG; a++) for (let b = a + 1; b < NG; b++) { c.beginPath(); c.moveTo(pos[a][0] + gw / 2, pos[a][1] + gh / 2); c.lineTo(pos[b][0] + gw / 2, pos[b][1] + gh / 2); c.stroke(); } }
          pos.forEach(([x, y], k) => {
            c.fillStyle = '#2b3440'; U.rrect(c, x, y, gw, gh, 6); c.fill();
            const fill = big ? (k < 10 ? 1 : 0.42) : 0.12, ih = gh - 30;
            c.fillStyle = '#4a5668'; c.fillRect(x + 8, y + 22, gw - 16, ih);
            c.fillStyle = '#f1d27a'; c.fillRect(x + 8, y + 22 + ih * (1 - fill), gw - 16, ih * fill);
            U.txt(c, 'GPU ' + (k + 1), x + gw / 2, y + 16, { align: 'center', size: 12.5, w: 700, color: '#e9eef4' });
          });
          const sp = lk ? 4 : 0.7;
          pulses.forEach(p => { p.f += dt * sp; if (p.f < 1) { const [x1, y1] = pos[p.a], [x2, y2] = pos[p.b]; U.dot(c, U.lerp(x1, x2, p.f) + gw / 2, U.lerp(y1, y2, p.f) + gh / 2, 4, lk ? BL : '#8a96a6'); } });
          pulses = pulses.filter(p => p.f < 1).slice(-120);
          const yb = 72 + Math.ceil(NG / cols) * (gh + gap) + 14;
          U.txt(c, big ? '至少 11 顆才放得下；每吐一個字，這 11 顆都要互傳' : '一顆就放得下，不用互傳', L, yb, { size: 15.5, w: 700, color: big ? OR : OK });
          if (big) U.txt(c, '還沒算每位使用者的對話記憶，實際常用更多顆', L, yb + 22, { size: 13.5, color: INK3 });
          // 右：打字機
          const px = w * 0.52, pw2 = w - px - 20, py = 16, ph2 = h - 92;
          c.fillStyle = '#1b2430'; U.rrect(c, px, py, pw2, ph2, 10); c.fill();
          U.txt(c, '問：晶片是怎麼做出來的？', px + 18, py + 32, { size: 15, w: 700, color: GPU });
          c.font = '500 17px "PingFang TC","Noto Sans TC",sans-serif';
          const lines = wrapT(TXT.slice(0, nc), pw2 - 40);
          lines.forEach((ln, k) => U.txt(c, ln, px + 18, py + 68 + k * 28, { size: 17, color: '#e9eef4' }));
          if (Math.floor(t * 2.5) % 2 === 0) { c.font = '500 17px "PingFang TC","Noto Sans TC",sans-serif'; const lw = c.measureText(lines[lines.length - 1]).width; c.fillStyle = '#ffd28a'; c.fillRect(px + 20 + lw, py + 68 + (lines.length - 1) * 28 - 16, 9, 20); }
          U.txt(c, `每秒約 ${rate} 個字（示意）`, px + pw2 / 2, h - 44, { align: 'center', size: 19, w: 700, color: rate >= 30 ? OK : BAD });
          U.txt(c, big ? (lk ? 'NVLink：互傳很快，字一直出來' : '一般連線：每個字都在等 GPU 互傳') : '35B 一顆就夠，跟 GPU 之間的連線無關', px + pw2 / 2, h - 18, { align: 'center', size: 14.5, color: INK2 });
        }
      });
    },
    notes: `封裝裡面，晶片已經接得夠近了；上一頁留的問題是：封裝和封裝之間呢？講光之前，先回答一個更根本的問題：一個大模型到底要幾顆 GPU？

右上角這條小地圖是光通訊這一段的路線：要幾顆、NVLink、銅與光、光學引擎、CPO，最後是台積電的 COUPE。中間「銅與光」和「光學引擎」兩頁可以略過，其他四頁必講。

先講名字：大模型名字裡的 B 和 T 是參數的數量，35B 是 350 億個，3T 是 3 兆個。參數可以想成模型裡要調的旋鈕。

第一個分頁，訓練要幾顆。圖上每一格是一櫃，以一櫃 72 顆 GPU 換算，右邊是同一個比例尺的籃球場。拖「模型大小」：35B 大約 2,000 顆 H100，跑兩個多月。這是我依 Meta 公開的 Llama 3.1 70B 用了 700 萬 GPU 小時，按參數比例推算的，所以標「估算」。兩千顆大概 28 櫃，還不到半個籃球場。405B，Llama 3.1 最大的那一個，Meta 公開用了一萬六千多顆 H100，加起來 3,100 萬 GPU 小時。約 2T 的 Llama 4 Behemoth，Meta 說用了三萬兩千顆 GPU。3T 到 6T 是 xAI 的模型，據 Musk 的說法和媒體報導，是在十萬顆以上的叢集上訓練，換算一千四百櫃以上；這一段沒有官方文件，所以標「據報導」。

NVIDIA 也舉過一個例子：1.8T 的模型，用 8,000 顆 H100 要跑 90 天、15 MW；換成 Blackwell 只要 2,000 顆、4 MW。GPU 每一代都變強，但模型長得更快。這個例子顆數比 405B 還少，是因為兆級模型多半是「混合專家」，每次只動用一部分參數，所以不放在滑桿上。

注意圖下方那一行：光是把訓練要用的東西放進記憶體，35B 就要 560 GB 左右，一顆 GPU 放不下，至少八顆；3T 要四十幾 TB，幾百顆。所以「放得下」就要一群，「算得完」又要更多。

第二個分頁，推論，也就是訓練好之後拿來回答問題。35B 的模型大約 35 GB，一顆 GPU 就放得下。切到 3T：權重大約 3 TB，一顆 GPU 大約 288 GB，至少要 11 顆才放得下，還沒算每位使用者的對話記憶。右邊是 AI 一個字一個字吐出答案：拆在十幾顆上時，每吐一個字，這十幾顆都要互傳一次資料。切到 NVLink，吐字快很多，數字是示意。再加上上億人一起用、推理模型一題要想幾千字，推論要的 GPU 一點都不比訓練少。

所以不管訓練還是推論，都是一大群 GPU 要像一顆一樣合作，每一步都要互傳。路慢，貴的 GPU 就只能在旁邊等。下一頁看 GPU 之間的路：NVLink。`
  });

  /* ---------- ② NVLink：GPU 之間的專用高速公路 ---------- */
  A({
    id: 'nvl', part: 3, minutes: 3.5, short: 'NVLink：GPU 之間的專用高速公路', eyebrow: EP, map: { set: 'opt', at: 'nvl' },
    title: 'NVLink：GPU 之間的專用高速公路', en: 'NVLink · NVSwitch · Scale-up',
    thesis: '一般插槽 PCIe 太窄，GPU 大半時間在等。<b>NVLink</b> 讓每顆 GPU 每秒傳約 <b>1.8 TB</b>，<b>NVSwitch</b> 讓任兩顆只隔一站；<b>NVL72</b> 把 72 顆接成一顆大 GPU。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('nv-t', ['① 算和等', '② NVLink 與 NVSwitch', '③ NVL72：72 顆像一顆'], 0)}</div>${U.figHTML('nv-cv', '', '示意')}
        <div class="controls" id="nv-c0">${U.seg('nv-l', ['GPU 之間：一般插槽 PCIe', 'GPU 之間：NVLink'], 0)}</div></div>
      ${U.side({
        top: keyCard('nv'),
        points: ['NVLink 比一般插槽快約 14 倍', 'NVSwitch：任兩顆 GPU 只隔一站', 'scale-up 一起算，scale-out 串起來'],
        analogy: { icon: 'road', t: '比喻', p: '每算一步就要開會對答案。PCIe 像大家擠一支電話輪流講；NVLink 是把所有人放進同一間會議室，每人一條專線。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#nv-cv')), ft = figT(el, 'nv-cv');
      let tab = 0, lk = 0, ph = 0, pt = 0, pairs = [];
      const CD = 1.2, TD = () => lk ? 0.19 : 2.6;
      const upd = () => {
        if (tab === 0) { const pct = Math.round(CD / (CD + TD()) * 100); setKey(el, 'nv', '每一步：算 → 互傳對答案 → 再算', lk ? `NVLink：約 ${pct}% 時間在算` : `PCIe：只有約 ${pct}% 時間在算`, 'GPU 一顆幾萬美元，等資料的時間就是浪費；路越寬，等得越少。（示意）'); }
        else if (tab === 1) setKey(el, 'nv', 'NVLink：每顆每秒約 1.8 TB', '約 PCIe 的 14 倍', 'NVSwitch 是幫 GPU 轉送資料的<b>交換晶片</b>：每顆都接到它，任兩顆只隔一站，不用一路轉手。');
        else setKey(el, 'nv', 'NVL72：一櫃 72 顆像一顆', '合計每秒 130 TB', '<b>scale-up</b>：一起算、可以直接讀彼此記憶體的那一群，靠 NVLink。<b>scale-out</b>：把很多群串起來的網路。按角色分，不是按距離分。');
      };
      U.onSeg(el, 'nv-t', i => { tab = i; U.$(el, '#nv-c0').hidden = i !== 0; ft.textContent = ['8 顆 GPU 一起訓練：每一步都要互傳、對答案', '上：兩條路有多寬　下：有沒有交換晶片', '左：一櫃 NVL72 正面　右：scale-up 和 scale-out'][i]; upd(); });
      U.onSeg(el, 'nv-l', i => { lk = i; ph = 0; pt = 0; upd(); });
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        if (tab === 0) {
          pt += dt;
          if (pt >= (ph ? TD() : CD)) { ph = 1 - ph; pt = 0; if (ph) { pairs = []; for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) if (a !== b && Math.random() < 0.3) pairs.push([a, b, Math.random() * 0.3]); } }
          const gw = Math.min(150, (w - 160) / 4), gh = 84, gx = 40, x0 = (w - (4 * gw + 3 * gx)) / 2, ys = [36, 36 + gh + 64];
          const P = k => [x0 + (k % 4) * (gw + gx), ys[Math.floor(k / 4)]], C = k => { const [x, y] = P(k); return [x + gw / 2, y + gh / 2]; };
          c.strokeStyle = lk ? 'rgba(31,79,181,.28)' : 'rgba(138,150,166,.35)'; c.lineWidth = lk ? 3.5 : 1;
          for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const [x1, y1] = C(a), [x2, y2] = C(b); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
          if (ph) { const f = pt / TD(); pairs.forEach(([a, b, d]) => { const g = U.clamp(f * 1.35 - d, 0, 1); if (g > 0 && g < 1) { const [x1, y1] = C(a), [x2, y2] = C(b); U.dot(c, U.lerp(x1, x2, g), U.lerp(y1, y2, g), 4.5, lk ? BL : '#6a7888'); } }); }
          for (let k = 0; k < 8; k++) {
            const [x, y] = P(k);
            c.fillStyle = ph ? '#d3dbe4' : '#2b3440'; U.rrect(c, x, y, gw, gh, 8); c.fill();
            U.txt(c, 'GPU ' + (k + 1), x + gw / 2, y + 26, { align: 'center', size: 15, w: 700, color: ph ? INK2 : '#e9eef4' });
            if (!ph) { c.fillStyle = '#4a5668'; c.fillRect(x + 14, y + 46, gw - 28, 14); c.fillStyle = GPU; c.fillRect(x + 14, y + 46, (gw - 28) * pt / CD, 14); U.txt(c, '在算', x + gw / 2, y + 78, { align: 'center', size: 12.5, color: '#c9d6ea' }); }
            else U.txt(c, '等資料…', x + gw / 2, y + 60, { align: 'center', size: 14, w: 700, color: INK3 });
          }
          const by = ys[1] + gh + 60, bx = 40, bw = w - 80, fc = CD / (CD + TD());
          U.txt(c, '每一步的時間花在哪裡', bx, by - 12, { size: 15, w: 700, color: INK });
          c.fillStyle = BL; c.fillRect(bx, by, bw * fc, 34); c.fillStyle = '#c3ccd6'; c.fillRect(bx + bw * fc, by, bw * (1 - fc), 34);
          U.txt(c, `在算 ${Math.round(fc * 100)}%`, bx + 10, by + 23, { size: 15, w: 700, color: '#fff' });
          U.txt(c, `在等 ${Math.round((1 - fc) * 100)}%`, bx + bw - 10, by + 23, { align: 'right', size: 15, w: 700, color: INK2 });
          const cur = ph ? fc + (pt / TD()) * (1 - fc) : (pt / CD) * fc, cx = bx + bw * cur;
          c.fillStyle = INK; c.beginPath(); c.moveTo(cx, by - 2); c.lineTo(cx - 7, by - 12); c.lineTo(cx + 7, by - 12); c.fill();
          U.txt(c, lk ? '路很寬：互傳一下就完成，大部分時間在算' : '路太窄：大半時間卡在互傳、對答案', w / 2, by + 66, { align: 'center', size: 16, w: 700, color: lk ? OK : BAD });
        } else if (tab === 1) {
          const L = 30, R = w - 30, x0 = L + 230;
          const pipe = (y, ph2, n, sp, col, a, b, bg) => {
            c.fillStyle = bg; c.fillRect(x0, y - ph2 / 2, R - x0, ph2); c.strokeStyle = col; c.lineWidth = 1.5; c.strokeRect(x0 + 0.5, y - ph2 / 2 + 0.5, R - x0 - 1, ph2 - 1);
            const rowsN = Math.max(1, Math.floor(ph2 / 12));
            for (let r = 0; r < rowsN; r++) for (let q = 0; q < n; q++) { const f = (t * sp + q / n + r * 0.137) % 1; U.dot(c, x0 + 6 + f * (R - x0 - 12), y - ph2 / 2 + (r + 0.5) * ph2 / rowsN, 3, col); }
            U.txt(c, a, L, y - 2, { size: 15.5, w: 700, color: INK }); U.txt(c, b, L, y + 20, { size: 14, color: col });
          };
          pipe(42, 6, 4, 0.12, INK3, '一般插槽 PCIe 5.0', '每顆約 0.13 TB/s', '#eef1f5');
          pipe(132, 84, 10, 0.35, BL, 'NVLink（Blackwell）', '每顆約 1.8 TB/s，約 14 倍', 'rgba(31,79,181,.1)');
          const yc = 200 + (h - 200) / 2 - 6, rr = Math.min(100, (h - 250) / 2), cxs = [w * 0.27, w * 0.73];
          const node = (x, y, lab, on) => { c.fillStyle = on ? BL : '#2b3440'; U.rrect(c, x - 22, y - 15, 44, 30, 5); c.fill(); U.txt(c, lab, x, y + 5, { align: 'center', size: 12.5, w: 700, color: '#fff' }); };
          const NP = (cx, k) => [cx + rr * Math.cos(-Math.PI / 2 + k * Math.PI / 4), yc + rr * Math.sin(-Math.PI / 2 + k * Math.PI / 4)];
          // 左：沒有交換晶片，只和左右兩顆直連；從 1 號傳到 5 號要轉四手
          c.strokeStyle = '#8a96a6'; c.lineWidth = 2;
          for (let k = 0; k < 8; k++) { const [x1, y1] = NP(cxs[0], k), [x2, y2] = NP(cxs[0], (k + 1) % 8); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
          const g1 = (t * 0.35) % 1, seg = Math.min(3, Math.floor(g1 * 4)), f1 = g1 * 4 - seg, [ax, ay] = NP(cxs[0], seg), [bx2, by2] = NP(cxs[0], seg + 1);
          // 右：每顆都接到 NVSwitch，任兩顆隔一站
          c.strokeStyle = 'rgba(31,79,181,.55)'; c.lineWidth = 2.5;
          for (let k = 0; k < 8; k++) { const [x1, y1] = NP(cxs[1], k); c.beginPath(); c.moveTo(x1, y1); c.lineTo(cxs[1], yc); c.stroke(); }
          for (let k = 0; k < 8; k++) { node(...NP(cxs[0], k), String(k + 1), k === 0 || k === 4); node(...NP(cxs[1], k), String(k + 1), k === 0 || k === 4); }
          U.dot(c, U.lerp(ax, bx2, f1), U.lerp(ay, by2, f1), 6, GO);
          c.fillStyle = PUD; U.rrect(c, cxs[1] - 46, yc - 18, 92, 36, 6); c.fill(); U.txt(c, 'NVSwitch', cxs[1], yc + 6, { align: 'center', size: 14, w: 700, color: '#fff' });
          const g2 = (t * 0.35) % 1, [sx, sy] = NP(cxs[1], 0), [ex, ey] = NP(cxs[1], 4);
          U.dot(c, g2 < 0.5 ? U.lerp(sx, cxs[1], g2 * 2) : U.lerp(cxs[1], ex, g2 * 2 - 1), g2 < 0.5 ? U.lerp(sy, yc, g2 * 2) : U.lerp(yc, ey, g2 * 2 - 1), 6, GO);
          U.txt(c, '沒有交換晶片：1 號傳給 5 號要轉四手', cxs[0], h - 14, { align: 'center', size: 15, w: 700, color: BAD });
          U.txt(c, '有 NVSwitch：任兩顆都只隔一站', cxs[1], h - 14, { align: 'center', size: 15, w: 700, color: OK });
        } else {
          // 左：NVL72 正面（上 10 個運算盤、中 9 個交換盤、下 8 個運算盤）
          const rx = 40, ry = 28, rw = Math.min(200, w * 0.2), rh = h - 70, slot = rh / 27;
          c.fillStyle = '#2b3440'; U.rrect(c, rx - 8, ry - 8, rw + 16, rh + 16, 6); c.fill();
          for (let k = 0; k < 27; k++) {
            const y = ry + k * slot, sw = k >= 10 && k < 19;
            c.fillStyle = sw ? PUD : '#3e4b5b'; c.fillRect(rx, y + 1, rw, slot - 2);
            if (!sw) for (let q = 0; q < 4; q++) { c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2.5 + k + q); c.fillStyle = GPU; c.fillRect(rx + 6 + q * (rw - 12) / 4, y + 3, (rw - 12) / 4 - 5, slot - 6); c.globalAlpha = 1; }
          }
          const lx = rx + rw + 18;
          U.txt(c, '運算盤 ×10', lx, ry + slot * 5, { size: 14, w: 700, color: INK2 }); U.txt(c, '每盤 4 顆 GPU', lx, ry + slot * 5 + 18, { size: 12.5, color: INK3 });
          U.txt(c, 'NVLink 交換盤 ×9', lx, ry + slot * 14.5, { size: 14, w: 700, color: PUD });
          U.txt(c, '運算盤 ×8', lx, ry + slot * 23, { size: 14, w: 700, color: INK2 });
          // 右：scale-up（一櫃之內，NVLink）與 scale-out（很多櫃，網路＋光纖）
          const X0 = lx + 150, W2 = w - X0 - 24;
          U.txt(c, '72 顆合計每秒 130 TB（Blackwell）', X0, 34, { size: 17, w: 700, color: INK });
          U.txt(c, '下一代 Vera Rubin：每顆 3.6 TB/s、合計 260 TB/s（初步規格）', X0, 56, { size: 13.5, color: INK3 });
          const uy = 80, uh = 96;
          c.save(); c.setLineDash([7, 5]); c.strokeStyle = OK; c.lineWidth = 2; U.rrect(c, X0, uy, W2, uh, 8); c.stroke(); c.restore();
          c.fillStyle = '#3e4b5b'; c.fillRect(X0 + 18, uy + 12, 34, 72); for (let q = 0; q < 6; q++) { c.fillStyle = q === 2 || q === 3 ? PUD : GPU; c.fillRect(X0 + 22, uy + 17 + q * 11, 26, 6); }
          U.txt(c, 'scale-up：一起算的那一群', X0 + 68, uy + 30, { size: 16, w: 700, color: OK });
          U.txt(c, '靠 NVLink，可以直接讀彼此的記憶體', X0 + 68, uy + 54, { size: 13.5, color: INK2 });
          U.txt(c, '今天大多在一櫃之內', X0 + 68, uy + 76, { size: 13.5, color: INK2 });
          const sy = uy + uh + 62, nR = 6, rw2 = Math.min(70, (W2 - 20) / nR - 16), yR = h - 116;
          for (let s = 0; s < 3; s++) { const x = X0 + W2 * (0.2 + s * 0.3); c.fillStyle = PUD; c.fillRect(x - 24, sy, 48, 16); }
          for (let r = 0; r < nR; r++) {
            const x = X0 + 10 + r * (W2 - 20) / nR + ((W2 - 20) / nR - rw2) / 2;
            for (let s = 0; s < 3; s++) { const sx = X0 + W2 * (0.2 + s * 0.3); c.strokeStyle = 'rgba(176,79,201,.55)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x + rw2 / 2, yR); c.lineTo(sx, sy + 16); c.stroke(); }
            c.save(); c.setLineDash([4, 3]); c.strokeStyle = OK; c.lineWidth = 1.2; c.strokeRect(x - 4, yR - 4, rw2 + 8, 60); c.restore();
            c.fillStyle = '#3e4b5b'; c.fillRect(x, yR, rw2, 52); for (let q = 0; q < 4; q++) { c.fillStyle = GPU; c.fillRect(x + 4, yR + 5 + q * 12, rw2 - 8, 6); }
          }
          for (let q = 0; q < 8; q++) { const f = (t * 0.45 + q / 8) % 1, r = q % nR, x = X0 + 10 + r * (W2 - 20) / nR + (W2 - 20) / nR / 2, s = q % 3, sx = X0 + W2 * (0.2 + s * 0.3); U.dot(c, U.lerp(x, sx, f), U.lerp(yR, sy + 16, f), 4, PU); }
          U.txt(c, 'scale-out：把很多群串起來的網路', X0, sy - 30, { size: 16, w: 700, color: PUD });
          U.txt(c, '乙太網路、InfiniBand；櫃外用光纖', X0, sy - 10, { size: 13.5, color: INK2 });
          U.txt(c, '綠框＝一個 NVLink 網域（scale-up）；紫線＝光纖、紫塊＝交換器', X0, h - 40, { size: 13.5, color: INK3 });
          U.txt(c, '下一代想讓 NVLink 跨出一櫃 → 第 ⑤ 頁', X0, h - 14, { size: 15, w: 700, color: PU });
        }
      });
    },
    notes: `上一頁說，一大群 GPU 每一步都要互傳。這一頁看它們之間的路。

第一個分頁，算和等。八顆 GPU 一起訓練，每一步都是：各自算一部分，然後互傳、對答案，再算下一步。先用一般電腦插顯示卡的插槽 PCIe 來傳：看下面的長條，藍色是在算，灰色是在等，大半時間在等。切到 NVLink，等待縮成一小段。GPU 一顆幾萬美元，等的時間就是浪費。數字是示意。

第二個分頁，NVLink 和 NVSwitch。上面兩條路：PCIe 5.0 每顆大約每秒 0.13 TB；NVLink 在 Blackwell 這一代每顆每秒 1.8 TB，大約 14 倍。下面是接法：沒有交換晶片的話，每顆只能和旁邊兩顆直連，1 號要傳給對面的 5 號得轉四手；加上 NVSwitch，每顆都接到交換晶片，任兩顆都只隔一站。交換器、交換晶片，就是幫很多 GPU 轉送資料的晶片，後面會一直出現。

第三個分頁，NVL72。一櫃裡上面 10 個、下面 8 個運算盤，每盤 4 顆 GPU，中間 9 個 NVLink 交換盤。72 顆 GPU 合計每秒 130 TB，用起來像一顆超大的 GPU。下一代 Vera Rubin 每顆 3.6 TB/s，合計 260 TB/s，這是 NVIDIA 的初步規格。

這裡要分清楚兩個詞。scale-up：一起算、可以直接讀彼此記憶體的那一群 GPU，靠 NVLink，今天大多在一櫃之內，就是右上角綠框。scale-out：把很多群再串起來的網路，乙太網路或 InfiniBand，靠交換器和光纖，就是下面的紫線。兩者是按角色分，不是按距離分。

伏筆：scale-up 越大越好用，所以下一代想讓 NVLink 跨出一櫃。可是 NVL72 裡這 72 顆之間全部是銅線。為什麼用銅？能撐多久？下一頁看。`
  });

  /* ---------- ③ 銅到極限，光又太耗電 ---------- */
  // 每條線道速度 Gb/s → 被動銅纜大約能到幾公尺（示意，公開資料的量級；200G 約 2 公尺）
  const RATE = [25, 50, 100, 200, 400], CUR = [7, 5, 3, 2, 1];
  const ZONE = [[0.1, 0.4, '同一塊板子', '', '#eef3fc'], [0.4, 3, '同一櫃', 'NVLink 在這裡', '#e3f1e7'], [3, 500, '櫃與櫃', '主要靠光', '#f6eefa'], [500, 10000, '跨棟、跨園區', '', '#f4f6f9']];
  // 每傳一位元的耗電 pJ/bit（公開資料的量級，示意）
  const SCH = [['插拔式光模組', 17.5, '約 15–20 pJ/bit', '#8a96a6'], ['共同封裝 CPO', 5, '約 5 pJ/bit', '#8a4fc9'], ['封裝內光 I/O（研發）', 1.5, '目標約 1–2 pJ/bit', OK]];
  const GN = [1000, 10000, 50000, 100000];
  const SCALE = [[8, '一台伺服器 8 顆'], [72, '一櫃 72 顆'], [1000, '約 1,000 顆'], [10000, '約 1 萬顆'], [100000, '約 10 萬顆']];
  const BITS = '10110011101001011001110100111010';
  const MW = v => v < 1 ? Math.round(v * 1000) + ' kW' : v.toFixed(1) + ' MW';
  // NVL72 背面：27 格（上 10 運算盤、中 9 交換盤、下 8 運算盤），每個運算盤都用銅纜接到每個交換盤
  function backplane(c, w, h, t) {
    const rx = 40, ry = 24, rw = Math.min(230, w * 0.24), rh = h - 58, slot = rh / 27, sx = rx + rw;
    const isSw = k => k >= 10 && k < 19, comp = [...Array(27).keys()].filter(k => !isSw(k)), swi = [...Array(27).keys()].filter(isSw);
    c.fillStyle = '#2b3440'; U.rrect(c, rx - 8, ry - 8, rw + 16, rh + 16, 6); c.fill();
    for (let k = 0; k < 27; k++) { c.fillStyle = isSw(k) ? PUD : '#3e4b5b'; c.fillRect(rx, ry + k * slot + 1, rw, slot - 2); c.fillStyle = CU; c.fillRect(sx - 10, ry + k * slot + 3, 8, slot - 6); }
    const Y = k => ry + (k + 0.5) * slot, bulge = (y1, y2) => 40 + Math.abs(y1 - y2) * 0.45;
    c.lineWidth = 1; c.strokeStyle = 'rgba(201,121,59,.32)';
    comp.forEach(a => swi.forEach(b => { const y1 = Y(a), y2 = Y(b), g = bulge(y1, y2); c.beginPath(); c.moveTo(sx, y1); c.bezierCurveTo(sx + g, y1, sx + g, y2, sx, y2); c.stroke(); }));
    for (let q = 0; q < 26; q++) { const a = comp[(q * 7) % 18], b = swi[(q * 5) % 9], y1 = Y(a), y2 = Y(b), g = bulge(y1, y2), f = (t * 0.45 + q / 26) % 1, [x, y] = bez(sx, y1, sx + g, y1, sx + g, y2, sx, y2, f); U.dot(c, x, y, 3.2, GO); }
    U.txt(c, '運算盤（上 10、下 8）', rx + rw / 2, ry + rh + 26, { align: 'center', size: 13.5, color: INK2 });
    const X = sx + Math.min(260, w * 0.27), lines = [['✓ 不用把電轉成光：沒有轉換的耗電', OK], ['✓ 便宜、可靠，不容易壞', OK], ['分析師估：這一櫃全改用光，', OR], ['光模組約多 20 kW', OR]];
    U.txt(c, '約 5,000 條銅纜', X, 70, { size: 32, w: 700, color: OR });
    U.txt(c, '總長超過 3 公里，全部在一櫃之內', X, 106, { size: 18, w: 700, color: INK2 });
    lines.forEach(([s, col], k) => U.txt(c, s, X, 156 + k * 30, { size: 16, w: k < 2 ? 700 : 500, color: col }));
    U.txt(c, '紫色＝NVLink 交換盤；每個運算盤都用銅纜接到每個交換盤', X, h - 46, { size: 13.5, color: INK3 });
    U.txt(c, '72 顆 GPU 任兩顆只隔一站，全部走銅線', X, h - 22, { size: 14.5, w: 700, color: INK });
  }
  A({
    id: 'opt1', part: 3, minutes: 4.5, short: '銅到極限、光又太耗電（可略）', eyebrow: EP, map: { set: 'opt', at: 'cu' },
    title: '銅到極限，光又太耗電', en: 'Copper Hits Its Limit; Optics Costs Power',
    thesis: '一櫃之內用銅最省電，但<b>速度每翻倍，銅能傳的距離就縮一截</b>，NVLink 被卡在一櫃。櫃和櫃之間只能靠光，可是<b>光模組多到耗電</b>：每顆 GPU 多約 180 W。四個分頁依序看。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('o1-t', ['① 櫃內：5,000 條銅纜', '② 越快傳越短', '③ 跨櫃：光模組', '④ 耗電'], 0)}</div>${U.figHTML('o1-cv', '', '示意')}
        <div class="controls" id="o1-c1" hidden>${U.range('o1-r', '每條線道的速度', 0, 4, 1, 0, '')}</div>
        <div class="controls" id="o1-c2" hidden>${U.range('o1-g', 'GPU 數量', 0, 4, 1, 0, '')}</div>
        <div class="controls" id="o1-c3" hidden>${U.range('o1-n', '叢集有幾顆 GPU', 0, 3, 1, 0, '')}</div></div>
      ${U.side({
        top: keyCard('o1'),
        points: ['櫃內用銅：不用轉換、最省電', '越快越短，NVLink 被卡在一櫃', '跨櫃靠光：每顆 GPU 多約 180 W'],
        analogy: { icon: 'road', t: '比喻', p: '櫃內像巷弄小路：便宜，但車開越快越只能短程。跨區要上高速公路（光纖），可是每條路兩頭都要蓋交流道（光模組），交流道的電費很可觀。' }
      })}</div>`,
    init(el, ctx) {
      const cv = U.$(el, '#o1-cv'), { c, w, h } = U.canvas(cv), ft = figT(el, 'o1-cv');
      let tab = 0, ri = 0, gi = 0, si = 0, reach = CUR[0], wave = null;
      // 銅線像低通濾波：速度越快，每個位元越短，越容易被抹平（示意）
      const mkWave = r => { const spb = 14, tb = 0.12 * r / 25, a = 1 - Math.exp(-1 / (spb * tb)), att = 1 / (1 + r / 150), n = BITS.length * spb, out = []; let y = 0.5; for (let k = 0; k < 3 * n; k++) { y += a * (+BITS[Math.floor(k / spb) % BITS.length] - y); if (k >= 2 * n) out.push(0.5 + (y - 0.5) * att); } return { spb, n, out }; };
      const upd = () => {
        if (tab === 0) setKey(el, 'o1', '櫃內：NVL72 的銅纜背板', '約 5,000 條銅纜', '72 顆 GPU 之間的 NVLink 全部走銅線。不用把電轉成光，就沒有轉換的耗電，又便宜、可靠。');
        else if (tab === 1) setKey(el, 'o1', `每條線道 ${RATE[ri]} Gb/s`, `被動銅線約 ${CUR[ri]} 公尺`, ri >= 3 ? '今天 NVLink 一條線道約 200G，銅線只剩約 2 公尺，剛好一櫃：<b>NVLink 被卡在一櫃之內</b>。再快一倍，連一櫃都勉強。（示意）' : '速度每翻倍，同樣的銅線損失更大，能傳的距離就縮一截；光纖受速度的影響小得多。Gb/s＝每秒十億個位元。（示意）');
        else if (tab === 2) { const [N, nm] = SCALE[si], racks = Math.ceil(N / 72), tiers = N <= 72 ? 0 : N <= 2048 ? 2 : 3, mods = N <= 72 ? 0 : N * 6; setKey(el, 'o1', nm, mods ? `光模組約 ${n0(mods)} 個` : '光模組 0 個', mods ? `約 ${n0(racks)} 櫃，網路要 ${tiers} 層<b>交換器</b>（幫很多 GPU 轉送資料的晶片）。櫃外每條線都是光纖、兩端各一個光模組；依黃仁勳的說法，每顆 GPU 約要 6 個。（示意）` : '距離只有一兩公尺，銅線又便宜又可靠，櫃內目前全用銅。'); }
        else { const N = GN[gi], P = [180, 180 * 5 / 17.5, 180 * 1.5 / 17.5].map(x => N * x / 1e6); setKey(el, 'o1', `${n0(N)} 顆 GPU 的叢集`, `光模組約 ${MW(P[0])}`, `每顆 GPU 的光模組約 180 W、約 6,000 美元（黃仁勳 GTC 2025）。換成 CPO 約 ${MW(P[1])}。資料中心的電是固定的，<b>網路多用一瓦，GPU 就少一瓦</b>。`); }
      };
      U.onSeg(el, 'o1-t', i => { tab = i; [1, 2, 3].forEach(k => { U.$(el, '#o1-c' + k).hidden = k !== i; }); ft.textContent = ['NVL72 背面（示意）：黃點是電訊號，沿著銅纜跑', '同一串 0 和 1 經過銅線（實際 100G 以上用四階訊號 PAM4，這裡簡化成 0 和 1）；下面比能傳多遠', '一櫃之內用銅線，櫃和櫃之間用光纖', '每傳一位元的耗電，和整個叢集加起來'][i]; upd(); });
      U.bind(el, 'o1-r', v => { ri = v; wave = mkWave(RATE[v]); upd(); }, v => RATE[v] + ' Gb/s');
      U.bind(el, 'o1-g', v => { si = v; upd(); }, v => SCALE[v][1]);
      U.bind(el, 'o1-n', v => { gi = v; upd(); }, v => n0(GN[v]) + ' 顆');
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        const L = 20, R = w - 20;
        if (tab === 0) { backplane(c, w, h, t); return; }
        if (tab === 1) {
          const r = RATE[ri], A0 = Math.min(44, h * 0.1), NB = 24, o = Math.floor(t * 18) % wave.n, tot = NB * wave.spb;
          const trace = (y0, f, col) => { c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); for (let k = 0; k <= tot; k++) { const x = L + k / tot * (R - L), v = f(k); k ? c.lineTo(x, y0 + (1 - v) * A0) : c.moveTo(x, y0 + (1 - v) * A0); } c.stroke(); };
          U.txt(c, `送出去：乾淨的 0 和 1（${r} Gb/s，每個位元只有 ${(1000 / r).toFixed(r >= 200 ? 1 : 0)} 兆分之一秒）`, L, 22, { size: 14.5, w: 700, color: INK });
          trace(32, k => +BITS[Math.floor((k + o) / wave.spb) % BITS.length], BL);
          const y2 = 32 + A0 + 34;
          U.txt(c, '跑過 1 公尺銅線之後：變弱、變糊', L, y2 - 10, { size: 14.5, w: 700, color: INK });
          c.fillStyle = '#f4f6f9'; c.fillRect(L, y2, R - L, A0);
          trace(y2, k => wave.out[(k + o) % wave.n], CU);
          if (r >= 200) U.tag(c, '沒做補強時，接收端分不清 0 和 1：只能縮短距離，或加補強電路（更耗電）', (L + R) / 2, y2 + A0 / 2 + 6, { align: 'center', size: 14, color: BAD });
          // 下半：能傳多遠（0.1 m → 10 km，每一格是十倍）
          const X = m => L + (Math.log10(m) + 1) / 5 * (R - L), y0 = y2 + A0 + 30, yb = h - 34;
          ZONE.forEach(([a, b, n, e, col]) => { c.fillStyle = col; c.fillRect(X(a), y0, X(b) - X(a), yb - y0); U.txt(c, n, (X(a) + X(b)) / 2, y0 + 18, { align: 'center', size: 14, w: 700, color: INK2 }); if (e) U.txt(c, e, (X(a) + X(b)) / 2, y0 + 35, { align: 'center', size: 13, color: '#5b6878' }); });
          reach += (CUR[ri] - reach) * Math.min(1, dt * 5);
          const bh = Math.min(38, (yb - y0 - 60) / 4), b1 = y0 + (yb - y0) * 0.3, b2 = y0 + (yb - y0) * 0.66;
          CUR.forEach((m, k) => { const x = X(m), on = k === ri, yy = b1 + bh + 8 + (k % 2) * 17; c.fillStyle = on ? OR : '#c3ccd6'; c.fillRect(x - 1, b1 + bh, 2, yy - b1 - bh + 2); U.txt(c, RATE[k] + 'G', x, yy + 14, { align: 'center', size: 13, w: on ? 700 : 500, color: on ? OR : '#8a96a6' }); });
          c.fillStyle = CU; c.fillRect(X(0.1), b1, X(reach) - X(0.1), bh); U.txt(c, `被動銅線約 ${reach.toFixed(reach < 1.5 ? 1 : 0)} 公尺`, X(reach) + 8, b1 + bh * 0.7, { size: 14.5, w: 700, color: OR });
          c.fillStyle = PU; c.fillRect(X(0.1), b2, X(2000) - X(0.1), bh); U.txt(c, '光纖：單模可到 2 公里以上；速度變快，受影響也比銅線小得多', X(0.1) + 10, b2 + bh * 0.7, { size: 14, w: 700, color: '#fff' });
          [[0.1, '10 cm'], [1, '1 m'], [10, '10 m'], [100, '100 m'], [1000, '1 km'], [10000, '10 km']].forEach(([m, s]) => { c.fillStyle = '#9aa8b8'; c.fillRect(X(m) - 0.5, yb, 1, 6); U.txt(c, s, U.clamp(X(m), L + 18, R - 22), yb + 22, { align: 'center', size: 13, color: '#5b6878' }); });
          return;
        }
        if (tab === 3) {
          const N = GN[gi], LX = 220, BW = w - LX - 200, sc = v => v / 20 * BW;
          U.txt(c, '每傳一位元的耗電（公開資料的量級，示意）', L, 26, { size: 15, w: 700, color: INK });
          SCH.forEach(([n, v, s, col], k) => { const y = 44 + k * 52; U.txt(c, n, L, y + 22, { size: 15, w: 700, color: INK }); c.fillStyle = col; U.rrect(c, LX, y, sc(v), 30, 4); c.fill(); U.txt(c, s, LX + sc(v) + 10, y + 21, { size: 15, w: 700, color: col }); });
          U.txt(c, 'why3d 那頁只算路上：走電路板約 5；光模組還要加上整理訊號的 DSP 和雷射，插拔式就到 15–20', L, 44 + 3 * 52 + 4, { size: 13.5, color: INK3 });
          const y1 = 44 + 3 * 52 + 34, P = [180, 180 * 5 / 17.5, 180 * 1.5 / 17.5].map(x => N * x / 1e6), mx = P[0], gpuMW = N / 1000;
          c.fillStyle = '#d3dbe4'; c.fillRect(L, y1 - 8, R - L, 1);
          U.txt(c, `整個叢集：${n0(N)} 顆 GPU，光模組加起來的耗電`, L, y1 + 18, { size: 15, w: 700, color: INK });
          P.forEach((v, k) => { const y = y1 + 34 + k * 50, bw = v / mx * (w - LX - 330); U.txt(c, SCH[k][0], L, y + 20, { size: 14.5, color: INK2 }); c.fillStyle = SCH[k][3]; c.globalAlpha = 0.85; c.fillRect(LX, y + 2, Math.max(2, bw), 26); c.globalAlpha = 1; U.txt(c, `約 ${MW(v)}（GPU 本身的 ${(v / gpuMW * 100).toFixed(1)}%）`, LX + Math.max(2, bw) + 10, y + 21, { size: 14.5, w: 700, color: SCH[k][3] }); });
          U.txt(c, '假設：每顆 GPU 約 6 個光模組、每個約 30 W（依黃仁勳 GTC 2025）；每顆 GPU 本身約 1 kW', L, h - 32, { size: 13, color: '#5b6878' });
          U.txt(c, 'CPO、光 I/O 依每位元耗電等比例換算；皆為示意', L, h - 12, { size: 13, color: '#5b6878' });
          return;
        }
        const [N, nm] = SCALE[si], racks = Math.ceil(N / 72), tiers = N <= 72 ? 0 : N <= 2048 ? 2 : 3;
        // 左：一櫃（18 個運算盤＋中間 9 個交換盤，背板銅纜）
        const rx = 30, ry = 30, rw = Math.min(170, w * 0.22), rh = h - 90, slot = rh / 27;
        c.fillStyle = '#2b3440'; U.rrect(c, rx - 8, ry - 8, rw + 34, rh + 16, 6); c.fill();
        for (let k = 0; k < 27; k++) {
          const y = ry + k * slot, sw = k >= 10 && k < 19, lit = si === 0 ? k < 2 : true;
          c.fillStyle = sw ? '#5b6878' : '#3e4b5b'; c.fillRect(rx, y + 1, rw, slot - 2);
          if (!sw) for (let q = 0; q < 4; q++) { c.fillStyle = lit ? GPU : '#56657a'; c.fillRect(rx + 8 + q * (rw - 16) / 4, y + 3, (rw - 16) / 4 - 6, slot - 6); }
          c.strokeStyle = CU; c.lineWidth = 1.5; c.beginPath(); c.moveTo(rx + rw, y + slot / 2); c.lineTo(rx + rw + 16, y + slot / 2); c.stroke();
        }
        c.fillStyle = CU; c.fillRect(rx + rw + 14, ry, 4, rh);
        for (let q = 0; q < 4; q++) { const f = (t * 0.5 + q / 4) % 1; U.dot(c, rx + rw + 16, ry + f * rh, 3.5, GO); }
        U.txt(c, si === 0 ? '8 顆：一台伺服器' : '一櫃 72 顆 GPU', rx + rw / 2 + 8, ry + rh + 30, { align: 'center', size: 14.5, w: 700, color: INK });
        U.txt(c, '櫃內：銅纜背板', rx + rw / 2 + 8, ry + rh + 48, { align: 'center', size: 13.5, color: OR });
        // 右：櫃和櫃之間，光纖接到好幾層交換器
        const X0 = rx + rw + 70, W2 = w - X0 - 20;
        if (si <= 1) {
          U.txt(c, si === 0 ? '電路板上的走線就夠了' : '一櫃之內：全部用銅線就接得到', X0 + W2 / 2, h / 2 - 20, { align: 'center', size: 18, w: 700, color: OK });
          U.txt(c, si === 0 ? '還不需要光' : 'NVIDIA 公開說法：一櫃 NVL72 的背板約 5,000 條銅纜', X0 + W2 / 2, h / 2 + 10, { align: 'center', size: 14.5, color: INK2 });
          U.txt(c, '往右拖：再多就要櫃和櫃相連 →', X0 + W2 / 2, h / 2 + 40, { align: 'center', size: 14.5, color: PUD });
        } else {
          const show = Math.min(racks, 30), cols = Math.min(show, 15), rowsN = Math.ceil(show / cols), cw = W2 / cols, rkW = Math.min(22, cw - 6), rkH = 40;
          const yR = h - 70 - (rowsN - 1) * (rkH + 14), yLeaf = yR - 80, ySp = yLeaf - 80;
          const nLeaf = Math.min(8, Math.ceil(show / 4)), nSp = tiers === 3 ? 6 : 0;
          const lx = j => X0 + (j + 0.5) * W2 / nLeaf, spx = j => X0 + (j + 0.5) * W2 / Math.max(1, nSp);
          for (let k = 0; k < show; k++) {
            const x = X0 + (k % cols + 0.5) * cw, y = yR + Math.floor(k / cols) * (rkH + 14), j = Math.floor(k / show * nLeaf);
            c.strokeStyle = 'rgba(176,79,201,.45)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(lx(j), yLeaf + 14); c.stroke();
            c.fillStyle = '#3e4b5b'; c.fillRect(x - rkW / 2, y, rkW, rkH); for (let q = 0; q < 4; q++) { c.fillStyle = GPU; c.fillRect(x - rkW / 2 + 3, y + 4 + q * 9, rkW - 6, 5); }
          }
          for (let j = 0; j < nLeaf; j++) { if (nSp) for (let q = 0; q < nSp; q++) { c.strokeStyle = 'rgba(176,79,201,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(lx(j), yLeaf); c.lineTo(spx(q), ySp + 14); c.stroke(); } c.fillStyle = PUD; c.fillRect(lx(j) - 18, yLeaf, 36, 14); }
          for (let q = 0; q < nSp; q++) { c.fillStyle = '#4a2a80'; c.fillRect(spx(q) - 18, ySp, 36, 14); }
          for (let q = 0; q < 10; q++) { const f = (t * 0.4 + q / 10) % 1, k = q * 7 % show, x = X0 + (k % cols + 0.5) * cw, y = yR + Math.floor(k / cols) * (rkH + 14), j = Math.floor(k / show * nLeaf); U.dot(c, U.lerp(x, lx(j), f), U.lerp(y, yLeaf + 14, f), 3.5, PU); }
          U.txt(c, '交換器（第一層）', X0, yLeaf - 8, { size: 13.5, w: 700, color: PUD });
          if (nSp) U.txt(c, '交換器（第二、三層）', X0, ySp - 8, { size: 13.5, w: 700, color: '#4a2a80' });
          U.txt(c, `共約 ${n0(racks)} 櫃${racks > show ? `（只畫 ${show} 櫃）` : ''}；紫線＝光纖，兩端各一個光模組`, X0 + W2 / 2, h - 12, { align: 'center', size: 14.5, w: 700, color: INK });
        }
      });
    },
    notes: `【可略】時間緊可略過，只講一句：「一櫃之內用銅最省電，但速度越快、銅能傳的距離越短，NVLink 被卡在一櫃；櫃和櫃之間只能用光，可是光模組多到耗電，每顆 GPU 多將近 200 瓦。」

第一個分頁，櫃內。這是 NVL72 的背面：上下是運算盤，中間紫色是交換盤，右邊這一大片是銅纜背板，大約 5,000 條銅纜、總長超過 3 公里。為什麼不用光？因為銅不用把電轉成光，沒有轉換的耗電，又便宜、可靠。分析師估計，這一櫃如果全改用光，光是光模組就要多大約 20 kW。

第二個分頁，越快傳越短。上面藍線是送出去的 0 和 1，橘線是跑過 1 公尺銅線之後，變弱、變糊。拖「每條線道的速度」，從 25 拖到 400 Gb/s，也就是每秒幾百億個位元：沒做補強時，到 200、400，接收端已經分不清 0 和 1；實際上會加等化、DSP 這些補強電路把訊號救回來，代價是更耗電。實際 100G 以上用四種電壓的訊號，叫 PAM4，這裡簡化成 0 和 1。下面的長條：今天 NVLink 一條線道大約 200G，被動銅線只剩大約 2 公尺，剛好一櫃；再快一倍，連一櫃都勉強。所以 NVLink 被卡在一櫃之內。光纖跑幾公里，速度變快時受的影響也比銅線小得多。

第三個分頁，跨櫃。拖「GPU 數量」：8 顆在一台伺服器裡，板子上走線就夠；72 顆是一櫃，全用銅；再往上一千、一萬、十萬顆，就是上千櫃，要兩三層交換器，櫃外每一條都是光纖，兩端各一個光模組。黃仁勳在 GTC 2025 說，每顆 GPU 大約要 6 個光模組，所以光模組從零跳到幾十萬個。數字是示意。

第四個分頁，耗電。每傳一個位元用掉的能量，pJ/bit，why3d 那一頁講過：只算路上的話，走電路板大約 5；光模組還要加上整理訊號的 DSP 和雷射，插拔式就到 15 到 20。CPO 大約 5，未來光直接進封裝，目標 1 到 2。拖「叢集有幾顆 GPU」：依黃仁勳的說法，每顆 GPU 的光模組大約 180 瓦、6,000 美元；十萬顆就是十幾 MW 只花在光模組上，大約是 GPU 本身的五分之一。資料中心的電是固定的，網路多用一瓦，GPU 就少一瓦。

光模組插在機殼前面，晶片的電要先跑幾十公分才到那裡變成光。光模組裡面到底怎麼把電變成光？下一頁看。`
  });

  /* ---------- ④ 光學引擎：電怎麼變光 ---------- */
  // 光學引擎裡面：雷射 → 調變器（電控制光的明暗）→ 光纖 → 光偵測器（光變回電）
  function engine(c, w, h, t) {
    const y = h * 0.42, L = 30, R = w - 30, bits = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1];
    const box = (x, bw, name, sub, col) => { c.fillStyle = col; U.rrect(c, x, y - 34, bw, 68, 8); c.fill(); U.txt(c, name, x + bw / 2, y - 4, { align: 'center', size: 15, w: 700, color: '#fff' }); U.txt(c, sub, x + bw / 2, y + 18, { align: 'center', size: 13, color: '#f3eef8' }); };
    const xL = L, xM = L + (R - L) * 0.24, xD = L + (R - L) * 0.8, bw = 128;
    U.txt(c, '這一端：交換器／GPU 旁邊', L, 26, { size: 14, w: 700, color: INK }); U.txt(c, '另一端：別台機器', R, 26, { align: 'right', size: 14, w: 700, color: INK });
    box(xL, bw, '① 雷射', '一直發出穩定的光', PUD);
    box(xM, bw, '② 調變器', '用電控制光的明暗', '#8a4fc9');
    box(xD, bw, '④ 光偵測器', '把光變回電', PUD);
    c.strokeStyle = PU; c.lineWidth = 5; c.beginPath(); c.moveTo(xL + bw, y); c.lineTo(xM, y); c.stroke();
    c.strokeStyle = '#e8d4f0'; c.lineWidth = 8; c.beginPath(); c.moveTo(xM + bw, y); c.lineTo(xD, y); c.stroke();
    U.txt(c, '③ 光纖：光可以跑很遠、幾乎不耗損', (xM + bw + xD) / 2, y - 46, { align: 'center', size: 13.5, w: 700, color: PUD });
    const span = xD - (xM + bw), n = 12;
    for (let k = 0; k < n; k++) { const f = ((t * 0.25) + k / n) % 1, x = xM + bw + f * span, b = bits[(k + Math.floor(t * 0.25 * n)) % bits.length]; if (b) { c.fillStyle = PU; c.fillRect(x - 8, y - 5, 16, 10); } }
    const ey = y + 90;
    U.txt(c, '電訊號 0 1 1 0 1 …（從晶片來）', xM + bw / 2, ey + 34, { align: 'center', size: 13.5, color: '#a8660a' });
    c.strokeStyle = CU; c.lineWidth = 3; c.beginPath(); c.moveTo(xM + bw / 2, ey + 16); c.lineTo(xM + bw / 2, y + 36); c.stroke();
    for (let k = 0; k < 3; k++) { const f = (t * 0.8 + k / 3) % 1; U.dot(c, xM + bw / 2, U.lerp(ey + 16, y + 36, f), 4.5, GO); }
    c.strokeStyle = CU; c.lineWidth = 3; c.beginPath(); c.moveTo(xD + bw / 2, y + 36); c.lineTo(xD + bw / 2, ey + 16); c.stroke();
    for (let k = 0; k < 3; k++) { const f = (t * 0.8 + k / 3) % 1; U.dot(c, xD + bw / 2, U.lerp(y + 36, ey + 16, f), 4.5, GO); }
    U.txt(c, '還原成電訊號，送進晶片', xD + bw / 2, ey + 34, { align: 'center', size: 13.5, color: '#a8660a' });
    U.tag(c, '調變器就像快門：電說 1 就讓光過、說 0 就擋住，每秒開關上千億次', w / 2, h - 46, { align: 'center', size: 14, color: INK });
    U.tag(c, '調變器、光偵測器和控制電路合起來，叫「光學引擎」', w / 2, h - 16, { align: 'center', size: 13.5, color: PUD });
  }
  // 光子晶片上視：外接雷射 → 波導 → 四個微環調變器（各自接電）→ 光纖；下面一條收光：光纖 → 鍺偵測器 → 電
  function chipTop(c, w, h, t) {
    const L = 24, R = w - 24, cx0 = L + 190, cx1 = R - 150, cy0 = 54, cy1 = h * 0.62, yb = cy0 + (cy1 - cy0) * 0.42, yr = cy0 + (cy1 - cy0) * 0.8;
    // 外接雷射模組
    c.fillStyle = '#4a2a80'; U.rrect(c, L, yb - 34, 120, 68, 8); c.fill();
    U.txt(c, '外接雷射', L + 60, yb - 6, { align: 'center', size: 15, w: 700, color: '#fff' }); U.txt(c, '可插拔、壞了能換', L + 60, yb + 16, { align: 'center', size: 12.5, color: '#e6dcf5' });
    c.strokeStyle = PU; c.lineWidth = 4; c.beginPath(); c.moveTo(L + 120, yb); c.lineTo(cx0, yb); c.stroke();
    U.txt(c, '光纖', (L + 120 + cx0) / 2, yb - 10, { align: 'center', size: 12.5, color: PUD });
    // 晶片
    c.fillStyle = '#e9edf2'; U.rrect(c, cx0, cy0, cx1 - cx0, cy1 - cy0, 6); c.fill(); c.strokeStyle = '#9aa8b8'; c.lineWidth = 1.5; c.stroke();
    U.txt(c, '光子晶片（矽，上視）', cx0 + 10, cy1 - 12, { size: 13.5, w: 700, color: INK2 });
    c.strokeStyle = PU; c.lineWidth = 3; c.beginPath(); c.moveTo(cx0, yb); c.lineTo(R - 10, yb); c.stroke();
    const n = 4, rr = Math.min(24, (cx1 - cx0) / 16), ring = k => cx0 + (cx1 - cx0) * (0.22 + k * 0.17);
    const ringCol = ['#e86f6f', '#e0a33a', '#5fae6b', '#4f86d9'];
    for (let k = 0; k < n; k++) {
      const x = ring(k), y = yb - rr - 6, on = Math.sin(t * 6 + k * 1.9) > 0;
      c.strokeStyle = CU; c.lineWidth = 2; c.beginPath(); c.moveTo(x, cy0 + 26); c.lineTo(x, y - rr - 2); c.stroke();
      const f = (t * 1.4 + k / 4) % 1; U.dot(c, x, U.lerp(cy0 + 26, y - rr - 2, f), 3.5, GO);
      c.strokeStyle = ringCol[k]; c.lineWidth = on ? 4 : 2.5; c.globalAlpha = on ? 1 : 0.55; c.beginPath(); c.arc(x, y, rr, 0, 7); c.stroke(); c.globalAlpha = 1;
    }
    U.txt(c, '電訊號（從電子晶片來）', cx0 + (cx1 - cx0) * 0.22 - rr, cy0 + 22, { size: 12.5, color: '#a8660a' });
    for (let k = 0; k < 14; k++) { const f = ((t * 0.3) + k / 14) % 1, x = cx0 + f * (R - 10 - cx0); if (Math.sin(t * 6 + k) > -0.2 || x < ring(0)) { c.fillStyle = ringCol[k % 4]; c.fillRect(x - 6, yb - 3, 12, 6); } }
    U.txt(c, '微環調變器 ×4：每個管一種顏色的光', cx0 + (cx1 - cx0) * 0.22 - rr, yb + 26, { size: 13, w: 700, color: '#8a4fc9' });
    c.strokeStyle = PU; c.lineWidth = 4; c.beginPath(); c.moveTo(cx1, yb); c.lineTo(R - 10, yb); c.stroke(); U.txt(c, '出去：光纖', R - 10, yb - 10, { align: 'right', size: 12.5, color: PUD });
    // 收光：光纖 → 鍺偵測器 → 電
    c.strokeStyle = '#d7b7e6'; c.lineWidth = 3; c.beginPath(); c.moveTo(R - 10, yr); c.lineTo(cx0 + (cx1 - cx0) * 0.6, yr); c.stroke();
    for (let k = 0; k < 6; k++) { const f = ((t * 0.3) + k / 6) % 1; U.dot(c, U.lerp(R - 10, cx0 + (cx1 - cx0) * 0.6, f), yr, 3.5, PU); }
    c.fillStyle = '#3e4b5b'; c.fillRect(cx0 + (cx1 - cx0) * 0.5, yr - 14, (cx1 - cx0) * 0.1, 28); U.txt(c, '鍺偵測器：光變回電', cx0 + (cx1 - cx0) * 0.5 - 8, yr + 5, { align: 'right', size: 13, w: 700, color: INK });
    U.txt(c, '進來：光纖', R - 10, yr - 10, { align: 'right', size: 12.5, color: PUD });
    // 波導剖面（右下小圖）
    const sx = L + 10, sy = cy1 + 22, sw = Math.min(260, w * 0.3), sh = h - sy - 14;
    c.fillStyle = '#a9bcd0'; c.fillRect(sx, sy + sh * 0.72, sw, sh * 0.28); c.fillStyle = '#f1e3a8'; c.fillRect(sx, sy + sh * 0.12, sw, sh * 0.6);
    c.fillStyle = '#7f97b0'; c.fillRect(sx + sw / 2 - 26, sy + sh * 0.4, 52, sh * 0.2);
    c.fillStyle = 'rgba(176,79,201,.35)'; c.beginPath(); c.ellipse(sx + sw / 2, sy + sh * 0.5, 40, 20, 0, 0, 7); c.fill();
    U.txt(c, '波導剖面：矽芯寬約 0.5 微米、高約 0.2 微米', sx, sy + 4, { size: 12.5, w: 700, color: INK2 });
    U.txt(c, '氧化矽', sx + sw - 6, sy + sh * 0.28, { align: 'right', size: 12, color: '#7a6a2a' }); U.txt(c, '矽基板', sx + sw - 6, sy + sh * 0.92, { align: 'right', size: 12, color: '#3e4b5b' });
    // 說明
    const tx = sx + sw + 30;
    U.txt(c, '波導、微環、鍺偵測器：用微影、蝕刻、沉積做在矽上', tx, cy1 + 46, { size: 15, w: 700, color: INK });
    U.txt(c, '→ 晶圓廠可以做，所以叫「矽光子」', tx, cy1 + 70, { size: 15, w: 700, color: OK });
    U.txt(c, '矽幾乎不發光：雷射用磷化銦等材料另外做', tx, cy1 + 104, { size: 14.5, color: INK2 });
    U.txt(c, '雷射最容易壞、又怕熱 → 放外面，做成可插拔', tx, cy1 + 128, { size: 14.5, w: 700, color: OR });
  }
  A({
    id: 'oeng', part: 3, minutes: 2.5, short: '光學引擎：電怎麼變光（可略）', eyebrow: EP, map: { set: 'opt', at: 'oe' },
    title: '光學引擎：電怎麼變成光', en: 'Inside the Optical Engine',
    thesis: '雷射發光、<b>調變器把電的 0 和 1 變成光的明暗</b>、光纖送遠、光偵測器變回電。調變器和偵測器用<b>晶圓廠的製程做在矽上</b>，所以叫矽光子。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('oe-t', ['① 四個零件', '② 為什麼叫矽光子'], 0)}</div>${U.figHTML('oe-cv', '', '示意')}</div>
      ${U.side({
        top: keyCard('oe'),
        points: ['調變器：用電控制光的明暗', '用晶圓廠製程做在矽上＝矽光子', '雷射最容易壞，放外面好換'],
        meas: '光元件版的「量尺寸」：<b>波導寬度與側壁粗糙度</b>、<b>微環的尺寸</b>。差幾奈米，光就走偏（最後一頁細看）',
        analogy: { icon: 'pulse', t: '比喻', p: '用手電筒打摩斯密碼：手電筒一直亮著（雷射），手在前面快速開關（調變器），對面的人看到明暗再寫成字（光偵測器）。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#oe-cv')), ft = figT(el, 'oe-cv');
      let tab = 0;
      U.onSeg(el, 'oe-t', i => {
        tab = i; ft.textContent = ['光學引擎裡面（示意）：黃點是電訊號，紫色是光', '光子晶片上視（示意）：四種顏色的光走同一條波導'][i];
        if (i === 0) setKey(el, 'oe', '四個零件', '雷射 → 調變器 → 光纖 → 偵測器', '晶片的電訊號在調變器變成光的明暗，光纖送到另一端，再被光偵測器變回電。實際上會調出四種亮度（PAM4），不只開和關。');
        else setKey(el, 'oe', '為什麼叫矽光子', '用晶圓廠的製程做在矽上', '光走的細路叫<b>波導</b>，調變器常做成小圓環叫<b>微環</b>，偵測器用<b>鍺</b>。雷射另外做，放在外面。');
      });
      ctx.raf((dt, t) => { c.clearRect(0, 0, w, h); if (tab === 0) engine(c, w, h, t); else chipTop(c, w, h, t); });
    },
    notes: `【可略】時間緊只講一句：「光模組裡把電變成光的是光學引擎：雷射發光、調變器用電控制光的明暗、光纖送遠、光偵測器變回電。調變器和偵測器用晶圓廠的製程做在矽上，叫矽光子；雷射最容易壞，放在外面。」

第一個分頁，四個零件。雷射一直發出穩定的光；調變器像超快的快門，電說 1 就讓光過、說 0 就擋住，每秒開關上千億次，把 0 和 1 變成光的明暗。實際上不只開和關，會調出四種亮度，和上一頁的 PAM4 一樣。光纖把光送到很遠、幾乎不耗損；另一端的光偵測器把光變回電，送進下一顆晶片。調變器、偵測器和控制電路合起來，叫光學引擎。

第二個分頁，為什麼叫矽光子。這是光子晶片的上視圖：光走的細路叫波導，左下角是它的剖面，矽芯寬大約 0.5 微米、高 0.2 微米，四周是氧化矽，光就被關在矽裡面走。調變器常做成小圓環，叫微環，每個微環管一種顏色的光，四種顏色可以走同一條波導。收光那一邊用鍺做偵測器。這些都是用前面講過的微影、蝕刻、沉積做出來的，所以晶圓廠可以做，叫矽光子。

雷射呢？矽幾乎不會發光，雷射要用磷化銦這類材料另外做。雷射是光學引擎裡最容易壞的零件，又怕熱，所以放在外面，做成可以插拔的雷射模組，壞了能換，再用光纖把光送進來。

右邊的量測卡：光元件也要量尺寸，波導的寬度和側壁粗不粗、微環的大小，差幾奈米光就走偏，最後一頁細看。

知道了光學引擎是什麼，下一頁看它放在哪裡：放得越靠近晶片，越省電。`
  });

  /* ---------- ⑤ 從插拔到共同封裝：光越靠越近 ---------- */
  const CPS = [
    { cu: '幾十公分', cuF: 0.9, pj: '15–20', pjF: 1, c1: 'bad', c2: 'bad', h: '光模組插在機殼前面', d: '晶片的電訊號要先走幾十公分銅線，到機殼前面的光模組才變成光（模組裡把電變光的部分就是光學引擎）。中間常要加補強晶片，模組裡還有整理訊號的 DSP，都在耗電。好處是壞了拔掉換一個就好。' },
    { cu: '幾公分', cuF: 0.4, pj: '8–10', pjF: 0.5, c1: 'warn', c2: 'warn', h: '近封裝光學 NPO：引擎在板子上', d: '光學引擎從機殼前面搬到電路板上、緊靠封裝，銅線縮到幾公分，不用再加補強晶片。引擎還是獨立零件、壞了能換，算是走向 CPO 的過渡。' },
    { cu: '幾毫米', cuF: 0.1, pj: '5', pjF: 0.28, c1: 'good', c2: 'good', h: '共同封裝 CPO：引擎進到封裝裡', d: '光學引擎直接放在封裝基板上、緊貼晶片，銅線只剩幾毫米，一出封裝就是光纖。代價：引擎壞了不好換，所以最容易壞的雷射放在外面；光纖也要對得非常準。' },
    { cu: '不到 1 毫米', cuF: 0.03, pj: '1–2', pjF: 0.09, c1: 'good', c2: 'good', h: '下一步：GPU 之間也直接用光', d: 'NVIDIA 在 GTC 2026 展示：要把 8 櫃接成 576 顆的 NVLink，櫃內用銅、櫃和櫃之間用光（規劃中）。再往後，光元件做進中介層或光學 I/O 小晶片，資料一出晶片就是光（研發中）。' }
  ];
  A({
    id: 'cpo', part: 3, minutes: 3, short: '從插拔到 CPO：電變光搬近晶片', eyebrow: EP, badge: '新技術', map: { set: 'opt', at: 'cpo' },
    title: '從插拔到共同封裝：光越靠越近', en: 'Pluggable → NPO → CPO → Optical I/O',
    thesis: '把<b>光學引擎</b>一步步搬近晶片：<b>機殼前面 → 電路板上 → 封裝裡 → 中介層</b>。銅線越短，<b>每傳一位元越省電</b>；下一步，<b>GPU 之間也要用光</b>。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('c2-m', ['① 傳統插拔', '② 近封裝 NPO', '③ 共同封裝 CPO', '④ 下一步：GPU 之間也用光'], 0)}</div>${U.figHTML('c2-cv', '交換器電路板上視（示意）：黃點是電訊號，紫點是光訊號', '')}</div>
      ${U.side({
        top: `<div class="card key"><h4 id="c2-h" style="text-transform:none"></h4><p id="c2-p" style="font-size:16px"></p></div>`,
        meters: [['c2-a', '銅線長度'], ['c2-b', '每位元耗電 pJ（示意）']],
        extra: `<div class="card alt" id="c2-prod"><h4>實際產品（依公開資料）</h4><p style="font-size:15px"><b>NVIDIA</b> Quantum-X／Spectrum-X 光子交換器：用台積電 COUPE，宣稱比插拔式省電約 3.5 倍<br><b>Broadcom</b> Tomahawk 6 Davisson：102.4T CPO 交換器</p></div>
          <div class="card alt" id="c2-next" hidden><h4>一年之間的轉變</h4><p style="font-size:15px"><b>2025 年 3 月</b>：黃仁勳說 GPU 之間直接用光「還不值得」，CPO 先用在交換器<br><b>2026 年 3 月</b>：展示用光把 8 櫃接成 576 顆的 NVLink，以及 NVLink 的 CPO 交換盤（規劃中）</p></div>`,
        analogy: { icon: 'road', t: '比喻', p: '貨物本來要用小貨車開一大段市區道路才上高鐵；一步步把高鐵站蓋到工廠門口，最後直接蓋進工廠裡。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#c2-cv'));
      let m = 0, mm = 0;
      U.onSeg(el, 'c2-m', i => { m = i; const s = CPS[i]; U.setMeter(el, 'c2-a', s.cuF, s.cu.replace('不到 1 毫米', '<1 毫米'), s.c1); U.setMeter(el, 'c2-b', s.pjF, s.pj, s.c2); U.$(el, '#c2-h').textContent = s.h; U.$(el, '#c2-p').textContent = s.d; U.$(el, '#c2-prod').hidden = i === 3; U.$(el, '#c2-next').hidden = i !== 3; });
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        mm += (m - mm) * Math.min(1, dt * 4); if (Math.abs(m - mm) < 0.002) mm = m;
        const bx = 30, by = 34, bw = w - 60, bh = h - 80;
        c.fillStyle = '#6f8f5a'; c.fillRect(bx, by, bw, bh); U.tag(c, '電路板', bx + 8, by + 22, { size: 13 });
        c.fillStyle = '#2b3440'; c.fillRect(bx + bw - 14, by, 14, bh); U.txt(c, '機殼前面', bx + bw - 7, by - 10, { align: 'center', size: 13.5, color: INK2 });
        const cx = bx + bw * 0.3, cy = by + bh / 2, cs = Math.min(bh * 0.34, 150, bw * 0.17);
        c.fillStyle = '#c7d0db'; c.fillRect(cx - cs * 0.85, cy - cs * 0.85, cs * 1.7, cs * 1.7);
        const ip = U.clamp(mm - 2, 0, 1);
        if (ip > 0) { c.globalAlpha = ip; c.fillStyle = '#eef1f5'; c.fillRect(cx - cs * 0.64, cy - cs * 0.64, cs * 1.28, cs * 1.28); c.globalAlpha = 1; }
        c.fillStyle = GPU; c.fillRect(cx - cs / 2, cy - cs / 2, cs, cs); U.txt(c, '交換器／GPU', cx, cy - 2, { align: 'center', size: 14, w: 700 }); U.txt(c, '晶片', cx, cy + 16, { align: 'center', size: 14, w: 700 });
        U.txt(c, ip > 0.5 ? '灰色：封裝基板　白色：中介層' : '灰色：封裝基板', cx, cy + cs * 0.85 + 20, { align: 'center', size: 13.5, color: '#fff' });
        // 光學引擎的位置：機殼前面 → 板子上 → 基板上 → 中介層上（相鄰狀態之間內插）
        const EX = [bx + bw - 62, cx + cs * 0.85 + 30, cx + cs * 0.5 + 8, cx + cs * 0.5 + 2], EW = [46, 34, 30, 14], SP = [1.3, 0.55, 0.4, 0.4];
        const k0 = Math.min(2, Math.floor(mm)), f = mm - k0, ex = U.lerp(EX[k0], EX[k0 + 1], f), ew = U.lerp(EW[k0], EW[k0 + 1], f), sp = U.lerp(SP[k0], SP[k0 + 1], f);
        const rows = [-0.6, -0.2, 0.2, 0.6], outY = r => cy + r * cs * 1.3;
        rows.forEach((r, k) => {
          const oy = cy + r * cs * 0.4, ey = cy + r * cs * sp, kx = Math.min(cx + cs, ex);
          if (ex - (cx + cs / 2) > 4) {
            c.strokeStyle = CU; c.lineWidth = 3; c.beginPath(); c.moveTo(cx + cs / 2, oy); c.lineTo(kx, ey); c.lineTo(ex, ey); c.stroke();
            for (let q = 0; q < 3; q++) { const g = (t * 0.5 + q / 3 + k * 0.1) % 1, x = U.lerp(cx + cs / 2, ex, g), y = x < kx ? U.lerp(oy, ey, (x - cx - cs / 2) / Math.max(1, kx - cx - cs / 2)) : ey; c.globalAlpha = mm < 0.5 ? 1 - g * 0.7 : 1; U.dot(c, x, y, mm < 0.5 ? 5 - g * 2.5 : 4, GO); c.globalAlpha = 1; }
          }
          c.fillStyle = mm < 0.5 ? '#e3c28f' : '#d7b7e6'; c.fillRect(ex, ey - 11, ew, 22); c.strokeStyle = 'rgba(20,30,45,.35)'; c.lineWidth = 1; c.strokeRect(ex + 0.5, ey - 10.5, ew - 1, 21);
          const x1 = ex + ew, x2 = w - 10, y2 = outY(r);
          c.strokeStyle = PU; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, ey); c.bezierCurveTo(x1 + 90, ey, x2 - 110, y2, x2, y2); c.stroke();
          for (let q = 0; q < 3; q++) { const g = (t * 0.5 + q / 3 + k * 0.1) % 1, [px, py] = bez(x1, ey, x1 + 90, ey, x2 - 110, y2, x2, y2, g); U.dot(c, px, py, 4, PU); }
        });
        if (Math.abs(mm - m) < 0.05) {
          const s = CPS[m], ty = cy - 0.6 * cs * Math.max(0.4, SP[m]) - 30;
          if (m < 3) { c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx + cs / 2, ty + 10); c.lineTo(ex, ty + 10); c.stroke(); [cx + cs / 2, ex].forEach(x => { c.beginPath(); c.moveTo(x, ty + 4); c.lineTo(x, ty + 16); c.stroke(); }); }
          U.tag(c, `銅線：${s.cu}`, m < 3 ? Math.max((cx + cs / 2 + ex) / 2, cx + 60) : cx + cs * 0.5, m < 3 ? ty : cy - cs * 0.64 - 14, { align: 'center', size: 14, color: OR });
          const lab = ['光模組（在這裡才把電變成光）', '光學引擎在板子上、緊靠封裝（壞了能換）', '光學引擎在封裝基板上，一出封裝就是光纖', '光元件做進中介層、緊貼晶片（研發中）'][m];
          U.tag(c, lab, m === 0 ? bx + bw - 70 : cx + cs * 0.9, outY(0.6) + 40 > by + bh - 6 ? by + bh - 12 : outY(0.6) + 40, { align: m === 0 ? 'right' : 'left', size: 14, color: m === 0 ? INK : PUD });
          if (m === 3) U.tag(c, '再往外：櫃和櫃之間的 NVLink 也改用光（GTC 2026，規劃中）', bx + bw - 24, by + 24, { align: 'right', size: 14, color: PUD });
        }
      });
    },
    notes: `上一頁說，電變光的地方要越靠近晶片越好，這一頁看它怎麼一步一步靠過來。如果前兩頁略過了，先補一句：光學引擎，就是把電變光、光變電的小模組。圖是交換器電路板的上視圖：中間藍色是交換器或 GPU 晶片，灰色是封裝基板，黃點是電訊號，紫點是光訊號。右邊兩個量條看銅線長度和每位元耗電。

第一個分頁，傳統插拔。光模組插在機殼前面，電訊號要先走幾十公分銅線才到模組，在那裡才變成光。跑越快損失越大，中間要加補強晶片，模組裡還有整理訊號的 DSP，每位元大約 15 到 20 pJ。好處是壞了拔掉換一個就好，所以用了很多年。也有拿掉 DSP 的線性插拔，叫 LPO，省一些電、保留可換的好處，是和 CPO 競爭的路線。

第二個分頁，近封裝光學，NPO。光學引擎搬到電路板上、緊靠封裝，銅線縮到幾公分。引擎還是獨立零件、壞了能換，可以看成走向 CPO 的過渡。

第三個分頁，共同封裝光學，CPO。光學引擎直接放進封裝、在基板上緊貼晶片，銅線只剩幾毫米，一出封裝就是光纖，每位元大約 5 pJ。代價是引擎壞了不好換，所以最容易壞的雷射放在外面；光纖也要對得非常準。右邊是實際產品：NVIDIA 的 Quantum-X、Spectrum-X 光子交換器用台積電的 COUPE，宣稱比插拔式省電大約 3.5 倍；Broadcom 也有 Tomahawk 6 Davisson，102.4T 的 CPO 交換器。

第四個分頁，下一步：GPU 之間也直接用光。有一段小故事，看右邊的卡片：2025 年 3 月，黃仁勳還說 GPU 和 GPU 之間直接用光「不值得」，CPO 先用在交換器上；一年後的 GTC 2026，NVIDIA 就展示要把 8 櫃接成 576 顆的 NVLink，櫃內用銅、櫃和櫃之間用光，也第一次展示 NVLink 的 CPO 交換盤。這一款據報導延到 2028 年，NVIDIA 說路線圖不變，所以我們說「規劃中」。再往後，光元件做進中介層，或做成光學 I/O 小晶片，資料一出晶片就是光，目標每位元 1 到 2 pJ，這還在研發。

比喻：貨物本來要用小貨車開一大段市區道路才上高鐵；一步步把高鐵站蓋到工廠門口，最後直接蓋進工廠裡。

光學引擎搬進封裝，台積電是怎麼做的？下一頁看 COUPE。`
  });

  /* ---------- ⑥ CPO 怎麼做：台積電 COUPE，以及要量什麼 ---------- */
  const MEAS = [
    { n: '晶圓上先測光', h: '① 晶圓上先測光', v: '切割前就挑出好的', d: '<b>光柵耦合器</b>讓光從晶圓上方進出，探針台同時接電和光纖，整片一顆一顆測。和 3DIC 那頁一樣：疊之前先確認每一層都是好的。' },
    { n: '波導側壁', h: '② 波導側壁粗糙度', v: '越粗，光散掉越多', d: '用 <b>SEM</b> 看側壁、<b>AFM</b> 掃表面；蝕刻要做得很平滑（回扣蝕刻、SEM 那兩頁）。' },
    { n: '微環波長', h: '③ 微環的共振波長', v: '差 1 °C，偏約 0.08 nm', d: '量<b>光譜</b>找共振的谷底，和 OCD 一樣「看光譜反推尺寸」；溫度一變就偏，旁邊放<b>加熱器</b>鎖住。' },
    { n: '接合後', h: '④ SoIC 接合後', v: '對準和空洞', d: '和 3DIC 設計與測試那頁的「接合後檢測」站一樣：<b>紅外線</b>穿過矽量上下對準、<b>超音波</b>掃描找空洞。' },
    { n: '光纖對準', h: '⑤ 光纖對準', v: '光點只有幾微米', d: '偏 1 微米光就少約一成。所以<b>一邊量光一邊調位置</b>（主動對準），找到最亮的地方再用膠固定。' }
  ];
  A({
    id: 'coupe', part: 3, minutes: 4, short: 'COUPE 怎麼做、要量什麼', eyebrow: EP, badge: '新技術', map: { set: 'opt', at: 'coupe' },
    title: 'CPO 怎麼做：台積電 COUPE，以及要量什麼', en: 'TSMC COUPE: Build & Measure',
    thesis: '台積電用 <b>SoIC 把電子晶片疊在光子晶片上</b>（就是前面混合鍵合那一頁的技術），再放上封裝基板。難的是<b>光纖要對到微米</b>、<b>光元件對溫度很敏感</b>，所以要量很多新東西。',
    render: () => `<div class="s-body">
      <div class="col"><div class="controls">${U.seg('cp-t', ['① 拆開看', '② 三代路線', '③ 要量什麼'], 0)}</div>${U.figHTML('cp-cv', '', '示意')}
        <div class="controls" id="cp-c0">${U.range('cp-x', '拆開程度', 0, 100, 1, 0, '')}${goBtns([['pkg3', '混合鍵合'], ['soic', 'SoIC']])}</div>
        <div class="controls" id="cp-c2" hidden>${U.seg('cp-q', MEAS.map(x => x.n), 0)}</div>
        <div class="controls" id="cp-k1" hidden>${U.range('cp-r', '側壁粗糙度', 0.5, 4, 0.5, 0.5, ' nm')}</div>
        <div class="controls" id="cp-k2" hidden>${U.range('cp-tc', '溫度變化', 0, 10, 0.5, 0, ' °C')}${U.seg('cp-ht', ['加熱器關', '加熱器開：鎖住'], 0)}</div>
        <div class="controls" id="cp-k3" hidden>${goBtns([['dt3d', '3DIC 設計與測試：接合後檢測']])}</div>
        <div class="controls" id="cp-k4" hidden>${U.range('cp-f', '光纖偏移', 0, 4, 0.25, 0, ' 微米')}</div></div>
      ${U.side({
        top: keyCard('cp'),
        points: ['SoIC 把電子晶片疊上光子晶片', '光纖要對到微米、光元件怕溫度', '晶圓上先測光，挑好的才疊'],
        meas: '光子晶片要多量五樣：<b>晶圓上測光</b>、<b>波導側壁</b>、<b>微環波長</b>、<b>接合對準與空洞</b>、<b>光纖對準</b>（切到 ③ 看）',
        analogy: { icon: 'stack', t: '比喻', p: '把翻譯員（電子晶片）直接坐在發報台（光子晶片）上，不用再走一段路傳紙條；可是發報台很嬌貴，溫度一變、天線一歪就收不到。' }
      })}</div>`,
    init(el, ctx) {
      const { c, w, h } = U.canvas(U.$(el, '#cp-cv')), ft = figT(el, 'cp-cv');
      let tab = 0, X = 0, XX = 0, q = 0, rough = 0.5, dT = 0, heat = 0, off = 0, die = 0, dieT = 0;
      const dieRes = [...Array(60)].map((_, k) => (k * 37 % 11 === 3 || k * 53 % 17 === 5) ? 0 : 1);
      const upd = () => {
        if (tab === 0) setKey(el, 'cp', 'COUPE：電子晶片疊在光子晶片上', '中間用 SoIC 銅對銅接', '<b>電子晶片</b>：驅動調變器、放大訊號（先進製程）<br><b>光子晶片</b>：波導、微環、鍺偵測器（成熟製程）<br>上下直接接，路最短、最省電。');
        else if (tab === 1) setKey(el, 'cp', '三代路線（依公開報導）', '1.6T → 6.4T → 12.8T', '台積電目標 2026 年量產（4 月的報導說還在少量試產）。<b>台積電宣稱</b>：和板上插拔式比，功耗約減半、延遲約少 10 倍。');
        else { const m = MEAS[q]; setKey(el, 'cp', m.h, m.v, m.d); }
      };
      const showK = () => { [1, 2, 3, 4].forEach(k => { U.$(el, '#cp-k' + k).hidden = !(tab === 2 && q === k); }); };
      U.onSeg(el, 'cp-t', i => { tab = i; U.$(el, '#cp-c0').hidden = i !== 0; U.$(el, '#cp-c2').hidden = i !== 2; showK(); ft.textContent = ['剖面（示意）：左邊是交換器／GPU，右邊是 COUPE 光學引擎', '三代：光學引擎放的位置一代比一代靠近晶片', ['晶圓上先測光', '波導上視：側壁越粗，光散掉越多', '微環的光譜：谷底要對準雷射的顏色', '接合後檢測', '光纖對準：偏越多，進去的光越少'][q]][i]; upd(); });
      U.bind(el, 'cp-x', v => { X = v / 100; }, v => v ? v + '%' : '組好的樣子');
      U.onSeg(el, 'cp-q', i => { q = i; showK(); if (tab === 2) ft.textContent = ['晶圓上先測光', '波導上視：側壁越粗，光散掉越多', '微環的光譜：谷底要對準雷射的顏色', '接合後檢測', '光纖對準：偏越多，進去的光越少'][i]; upd(); });
      U.bind(el, 'cp-r', v => { rough = v; }, v => v + ' nm');
      U.bind(el, 'cp-tc', v => { dT = v; }, v => '+' + v + ' °C');
      U.onSeg(el, 'cp-ht', i => { heat = i; });
      U.bind(el, 'cp-f', v => { off = v; }, v => v + ' 微米');
      wireGo(el);
      ctx.raf((dt, t) => {
        c.clearRect(0, 0, w, h);
        if (tab === 0) {
          XX += (X - XX) * Math.min(1, dt * 6);
          const L = 24, R = w - 24, sT = h * 0.72, sB = sT + 40;
          c.fillStyle = '#6f8f5a'; c.fillRect(L, sT, R - L - 110, sB - sT); U.txt(c, '封裝基板', L + 10, sB - 12, { size: 13.5, w: 700, color: '#fff' });
          // 交換器／GPU
          const ax = L + 30, aw = (R - L) * 0.3, ay = sT - 74;
          for (let k = 0; k < 10; k++) U.dot(c, ax + 10 + k * (aw - 20) / 9, sT - 4, 4, CU);
          c.fillStyle = GPU; c.fillRect(ax, ay, aw, 66); U.txt(c, '交換器／GPU 晶片', ax + aw / 2, ay + 38, { align: 'center', size: 15, w: 700, color: INK });
          // COUPE：基板 ← 凸塊 ← 光子晶片 ← SoIC ← 電子晶片
          const ex = ax + aw + 70, ew = (R - L) * 0.32, lift = XX * 150;
          const py = sT - 8 - 40 - lift * 0.35, eY = py - 6 - 34 - lift;
          for (let k = 0; k < 7; k++) U.dot(c, ex + 10 + k * (ew - 20) / 6, sT - 4, 4, CU);
          c.fillStyle = '#d7b7e6'; c.fillRect(ex, py, ew, 40); c.strokeStyle = '#8a4fc9'; c.lineWidth = 1; c.strokeRect(ex + 0.5, py + 0.5, ew - 1, 39);
          c.strokeStyle = PU; c.lineWidth = 2; c.beginPath(); c.moveTo(ex + 8, py + 26); c.lineTo(ex + ew, py + 26); c.stroke();
          for (let k = 0; k < 4; k++) { c.strokeStyle = '#8a4fc9'; c.lineWidth = 2; c.beginPath(); c.arc(ex + ew * (0.2 + k * 0.17), py + 14, 6, 0, 7); c.stroke(); }
          for (let k = 0; k < 5; k++) { c.fillStyle = '#7b8794'; c.fillRect(ex + ew * (0.1 + k * 0.2), py, 3, 40); }
          const bondY = py - 6 - lift * 0.65;
          for (let k = 0; k < 16; k++) { c.fillStyle = CU; c.fillRect(ex + ew * 0.08 + k * ew * 0.84 / 15 - 3, bondY, 6, 6); }
          c.fillStyle = '#5b7fc7'; c.fillRect(ex + ew * 0.06, eY, ew * 0.88, 34); U.txt(c, '電子晶片 EIC', ex + ew / 2, eY + 22, { align: 'center', size: 14, w: 700, color: '#fff' });
          // 電訊號：GPU → 基板 → 穿過光子晶片 → 電子晶片
          c.strokeStyle = CU; c.lineWidth = 2.5; c.beginPath(); c.moveTo(ax + aw - 20, sT + 6); c.lineTo(ex + ew * 0.3, sT + 6); c.stroke();
          for (let k = 0; k < 4; k++) { const f = (t * 0.6 + k / 4) % 1; U.dot(c, U.lerp(ax + aw - 20, ex + ew * 0.3, f), sT + 6, 3.5, GO); }
          // 光纖陣列與外接雷射
          const fx = ex + ew, fy = py + 26;
          c.fillStyle = '#8a96a6'; c.fillRect(fx, fy - 14, 40, 28); U.txt(c, '光纖陣列', fx + 20, fy - 22, { align: 'center', size: 12.5, w: 700, color: INK2 });
          for (let k = 0; k < 3; k++) { c.strokeStyle = k === 0 ? '#4a2a80' : PU; c.lineWidth = 2; c.beginPath(); c.moveTo(fx + 40, fy - 8 + k * 8); c.bezierCurveTo(fx + 90, fy - 8 + k * 8, R - 60, fy - 40 + k * 30, R, fy - 40 + k * 30); c.stroke(); }
          for (let k = 0; k < 5; k++) { const f = (t * 0.45 + k / 5) % 1, [px2, py2] = bez(fx + 40, fy + 8, fx + 90, fy + 8, R - 60, fy + 20, R, fy + 20, f); U.dot(c, px2, py2, 3.5, PU); }
          c.fillStyle = '#4a2a80'; U.rrect(c, R - 92, 14, 92, 46, 6); c.fill(); U.txt(c, '外接雷射', R - 46, 42, { align: 'center', size: 13.5, w: 700, color: '#fff' });
          c.strokeStyle = '#4a2a80'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(R - 46, 60); c.lineTo(R - 46, fy - 40); c.stroke(); c.setLineDash([]);
          if (XX > 0.3) {
            c.globalAlpha = U.clamp((XX - 0.3) / 0.3, 0, 1);
            U.tag(c, '電子晶片：驅動調變器、放大訊號（先進製程）', ex + ew / 2, eY - 10, { align: 'center', size: 13.5, color: '#2f55a4' });
            U.tag(c, 'SoIC 銅對銅接合：上下直接接，不用凸塊', ex + ew / 2, bondY - 8, { align: 'center', size: 13.5, color: OR });
            U.tag(c, '光子晶片：波導、微環、鍺偵測器', ex + ew / 2, py + 62, { align: 'center', size: 13.5, color: '#6b3fb0' });
            c.globalAlpha = 1;
          } else U.txt(c, '拖「拆開程度」把引擎一層一層拆開 →', ex + ew / 2, 40, { align: 'center', size: 15, w: 700, color: INK3 });
          U.txt(c, '電訊號：晶片 → 基板 → 穿過光子晶片 → 電子晶片', L + 10, h - 12, { size: 13.5, color: '#a8660a' });
        } else if (tab === 1) {
          const L = 20, gw = (w - 2 * L - 40) / 3, top = 20, H2 = h - 110;
          const GEN = [['第一代 1.6T', '放在插拔模組裡（OSFP）'], ['第二代 6.4T', '放上封裝基板：CPO'], ['第三代 12.8T', '放上 CoWoS 中介層（探索中）']];
          GEN.forEach(([a, b], k) => {
            const x = L + k * (gw + 20), cxm = x + gw / 2, cym = top + 60 + (H2 - 60) / 2, glow = 0.5 + 0.5 * Math.sin(t * 2 - k * 1.2);
            c.fillStyle = '#f4f6f9'; U.rrect(c, x, top, gw, H2, 8); c.fill(); c.strokeStyle = k === 1 ? '#8a4fc9' : '#d3dbe4'; c.lineWidth = k === 1 ? 2.5 : 1.5; c.stroke();
            U.txt(c, a, cxm, top + 28, { align: 'center', size: 17, w: 700, color: INK }); U.txt(c, b, cxm, top + 50, { align: 'center', size: 14, color: k === 2 ? INK3 : PUD });
            const s = Math.min(gw * 0.34, (H2 - 90) * 0.42);
            if (k === 0) {
              c.fillStyle = '#6f8f5a'; c.fillRect(x + 14, cym - s, gw * 0.5, s * 2); c.fillStyle = GPU; c.fillRect(x + 14 + gw * 0.25 - s * 0.35, cym - s * 0.35, s * 0.7, s * 0.7);
              c.fillStyle = '#2b3440'; c.fillRect(x + gw - 70, cym - s * 0.5, 56, s); c.fillStyle = '#d7b7e6'; c.globalAlpha = 0.5 + 0.5 * glow; c.fillRect(x + gw - 58, cym - 10, 32, 20); c.globalAlpha = 1;
              c.strokeStyle = CU; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 14 + gw * 0.25 + s * 0.35, cym); c.lineTo(x + gw - 70, cym); c.stroke();
              U.txt(c, '機殼前面的模組', x + gw - 42, cym + s * 0.5 + 18, { align: 'center', size: 12.5, color: INK2 });
            } else {
              c.fillStyle = '#c7d0db'; c.fillRect(cxm - s, cym - s, 2 * s, 2 * s);
              if (k === 2) { c.fillStyle = '#eef1f5'; c.fillRect(cxm - s * 0.8, cym - s * 0.8, s * 1.6, s * 1.6); }
              c.fillStyle = GPU; c.fillRect(cxm - s * 0.42, cym - s * 0.42, s * 0.84, s * 0.84);
              const r0 = k === 2 ? s * 0.6 : s * 0.78, ew2 = k === 2 ? 12 : 18;
              [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([dx, dy]) => { c.fillStyle = '#d7b7e6'; c.globalAlpha = 0.5 + 0.5 * glow; c.fillRect(cxm + dx * r0 - ew2 / 2, cym + dy * r0 - ew2 / 2, ew2, ew2); c.globalAlpha = 1; });
              U.txt(c, k === 2 ? '白色：中介層' : '灰色：封裝基板', cxm, cym + s + 20, { align: 'center', size: 12.5, color: INK2 });
            }
          });
          U.txt(c, '紫色＝光學引擎　依公開報導：台積電目標 2026 年量產（4 月的報導說還在少量試產）', L, h - 62, { size: 14.5, w: 700, color: INK });
          U.txt(c, '台積電宣稱：和板上插拔式比，功耗約減半、延遲約少 10 倍（和 NVIDIA 說的 3.5 倍比較範圍不同）', L, h - 36, { size: 14, color: INK2 });
          U.txt(c, 'NVIDIA Quantum-X／Spectrum-X 光子交換器就是用 COUPE', L, h - 12, { size: 14, color: PUD });
        } else {
          const L = 24, R = w - 24;
          if (q === 0) {
            // 晶圓圖：探針一顆一顆測，綠＝好、紅＝壞
            dieT += dt; if (dieT > 0.12) { dieT = 0; die = (die + 1) % 70; }
            const wr = Math.min(h * 0.4, w * 0.2), wx = L + wr + 10, wy = h * 0.48, ds = wr * 2 / 9;
            c.fillStyle = '#c7d0db'; c.beginPath(); c.arc(wx, wy, wr, 0, 7); c.fill();
            let idx = 0;
            for (let r = 0; r < 9; r++) for (let q2 = 0; q2 < 9; q2++) {
              const x = wx - wr + q2 * ds, y = wy - wr + r * ds; if (Math.hypot(x + ds / 2 - wx, y + ds / 2 - wy) > wr - ds * 0.6) continue;
              const k = idx++; c.fillStyle = k < Math.min(die, 60) ? (dieRes[k] ? '#5fae6b' : '#e06a5f') : '#eef1f5'; c.fillRect(x + 1, y + 1, ds - 2, ds - 2);
              if (k === Math.min(die, 60)) { c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x, y, ds, ds); }
            }
            U.txt(c, '整片晶圓，一顆一顆測', wx, wy + wr + 26, { align: 'center', size: 14, w: 700, color: INK2 });
            // 放大：探針接電、光纖從上方斜斜對準光柵耦合器
            const zx = wx + wr + 60, zw = R - zx, zy = h * 0.6;
            c.fillStyle = '#d7b7e6'; c.fillRect(zx, zy, zw, 46); U.txt(c, '光子晶片（還在晶圓上）', zx + 10, zy + 30, { size: 13.5, w: 700, color: '#4a2a80' });
            const gx = zx + zw * 0.62; for (let k = 0; k < 7; k++) { c.fillStyle = '#8a4fc9'; c.fillRect(gx + k * 7, zy - 2, 4, 6); }
            U.txt(c, '光柵耦合器', gx + 24, zy + 64, { align: 'center', size: 13, w: 700, color: '#6b3fb0' });
            c.strokeStyle = '#8a96a6'; c.lineWidth = 16; c.beginPath(); c.moveTo(gx + 90, 30); c.lineTo(gx + 30, zy - 30); c.stroke();
            c.strokeStyle = PU; c.lineWidth = 3; c.beginPath(); c.moveTo(gx + 90, 30); c.lineTo(gx + 24, zy - 2); c.stroke();
            for (let k = 0; k < 4; k++) { const f = (t * 0.7 + k / 4) % 1; U.dot(c, U.lerp(gx + 90, gx + 24, f), U.lerp(30, zy - 2, f), 4, PU); }
            U.txt(c, '光纖（斜斜對準，光從上方進出）', gx + 76, 26, { align: 'right', size: 13.5, w: 700, color: PUD });
            for (let k = 0; k < 4; k++) { const x = zx + 30 + k * 34; c.strokeStyle = INK2; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 10, 50); c.lineTo(x, zy - 2); c.stroke(); c.fillStyle = CU; c.fillRect(x - 6, zy - 4, 12, 4); }
            U.txt(c, '探針：接電', zx + 70, 40, { align: 'center', size: 13.5, w: 700, color: INK2 });
            U.txt(c, '切割之前就能測光，挑出好的光子晶片，才拿去疊', zx, h - 14, { size: 14.5, w: 700, color: OK });
          } else if (q === 1) {
            // 波導上視：側壁起伏 ∝ 粗糙度，散射掉的光點飛出去；走 1 公分剩多少（量級示意）
            const y = h * 0.42, half = 26, amp = rough * 3.2, keep = Math.pow(10, -0.05 * rough * rough);
            c.fillStyle = '#f1e3a8'; c.fillRect(L, y - 90, R - L, 180);
            c.fillStyle = '#7f97b0'; c.beginPath();
            for (let x = L; x <= R; x += 4) { const n2 = Math.sin(x * 0.21) * 0.6 + Math.sin(x * 0.53 + 1) * 0.4; c.lineTo(x, y - half + n2 * amp); }
            for (let x = R; x >= L; x -= 4) { const n2 = Math.sin(x * 0.27 + 2) * 0.6 + Math.sin(x * 0.61) * 0.4; c.lineTo(x, y + half + n2 * amp); }
            c.closePath(); c.fill();
            for (let k = 0; k < 24; k++) {
              const f = (t * 0.25 + k / 24) % 1, x = L + f * (R - L), sc = (k * 7919 % 100) / 100 < (1 - keep) * 1.6;
              if (sc && f > 0.3) { const g = (f - 0.3) * 3, dir = k % 2 ? -1 : 1; U.dot(c, x, y + dir * (half + g * 60), 3.5, PU); } else U.dot(c, x, y, 4, PU);
            }
            U.txt(c, '光走的方向 →', L + 6, y - 100, { size: 13.5, w: 700, color: PUD });
            U.txt(c, `側壁粗糙度 ${rough} nm：走 1 公分，光剩約 ${Math.round(keep * 100)}%（量級示意）`, L, h - 44, { size: 17, w: 700, color: keep > 0.8 ? OK : keep > 0.5 ? OR : BAD });
            U.txt(c, '用 SEM 看側壁、AFM 掃表面；蝕刻要做得很平滑（回扣蝕刻、SEM 頁）', L, h - 16, { size: 14.5, color: INK2 });
          } else if (q === 2) {
            // 微環光譜：谷底位置隨溫度偏移（約 0.08 nm/°C），雷射顏色固定；加熱器開就鎖回來
            const ring = heat ? 0 : dT * 0.08, LX = L + 70, RX = R - 20, T0 = 40, B0 = h - 110;
            const X = lam => LX + (lam + 1) / 2 * (RX - LX), Y = v => B0 - v * (B0 - T0);
            c.strokeStyle = '#d3dbe4'; c.lineWidth = 1; c.beginPath(); c.moveTo(LX, B0); c.lineTo(RX, B0); c.moveTo(LX, T0); c.lineTo(LX, B0); c.stroke();
            U.txt(c, '光穿過去多少', LX - 10, T0 - 12, { size: 13.5, color: INK3 }); U.txt(c, '光的顏色（波長）→', RX, B0 + 22, { align: 'right', size: 13.5, color: INK3 });
            c.strokeStyle = PU; c.lineWidth = 3; c.beginPath();
            for (let k = 0; k <= 300; k++) { const lam = -1 + k / 150, v = 1 - 0.9 / (1 + Math.pow((lam - ring) / 0.05, 2)); k ? c.lineTo(X(lam), Y(v)) : c.moveTo(X(lam), Y(v)); }
            c.stroke();
            c.save(); c.setLineDash([6, 4]); c.strokeStyle = BAD; c.lineWidth = 2; c.beginPath(); c.moveTo(X(0), T0); c.lineTo(X(0), B0); c.stroke(); c.restore();
            U.txt(c, '雷射的顏色（固定）', X(0) - 8, T0 + 30, { align: 'right', size: 13.5, w: 700, color: BAD });
            U.txt(c, '微環的谷底', X(ring), Y(0.1) + 24, { align: 'center', size: 13.5, w: 700, color: PUD });
            const okk = Math.abs(ring) < 0.04;
            U.txt(c, heat && dT > 0 ? `溫度 +${dT} °C，但加熱器把它鎖回來：訊號正常` : okk ? '谷底對準雷射：調變正常' : `溫度 +${dT} °C，谷底偏了約 ${ring.toFixed(2)} nm：對不準，訊號就錯了`, L, h - 48, { size: 17, w: 700, color: okk || heat ? OK : BAD });
            U.txt(c, '微環寬度差幾奈米也會偏 → 量光譜找谷底，和 OCD 一樣「看光譜反推尺寸」', L, h - 20, { size: 14.5, color: INK2 });
          } else if (q === 3) {
            // 接合後：紅外線穿過矽看上下對準記號；超音波掃描找空洞
            const mx = L, mw = (R - L) * 0.5 - 20, y0 = 60;
            c.fillStyle = '#5b7fc7'; c.fillRect(mx, y0 + 40, mw, 50); c.fillStyle = '#d7b7e6'; c.fillRect(mx, y0 + 96, mw, 60);
            for (let k = 0; k < 12; k++) { c.fillStyle = CU; c.fillRect(mx + 20 + k * (mw - 40) / 11 - 4, y0 + 90, 8, 6); }
            c.fillStyle = 'rgba(224,90,60,.25)'; c.fillRect(mx + mw * 0.45, y0, 30, 200);
            U.txt(c, '紅外線可以穿過矽', mx + mw * 0.45 + 15, y0 - 8, { align: 'center', size: 13.5, w: 700, color: BAD });
            const sh = 3 + 2 * Math.sin(t);
            c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(mx + mw * 0.45 + 7, y0 + 54, 16, 16); c.strokeStyle = OR; c.strokeRect(mx + mw * 0.45 + 7 + sh, y0 + 112, 16, 16);
            U.txt(c, `上下對準記號差 ${Math.abs(sh * 0.1).toFixed(1)} 微米（示意）`, mx + mw / 2, y0 + 196, { align: 'center', size: 14.5, w: 700, color: INK });
            const sx = (L + R) / 2 + 20, sw = R - sx, ss = Math.min(sw, h - 120);
            c.fillStyle = '#2b3440'; c.fillRect(sx, y0, ss, ss);
            [[0.3, 0.4, 0.06], [0.7, 0.25, 0.04], [0.55, 0.72, 0.05]].forEach(([a, b, r]) => { c.fillStyle = '#f1d27a'; c.beginPath(); c.arc(sx + a * ss, y0 + b * ss, r * ss, 0, 7); c.fill(); });
            const scan = (t * 0.25 % 1) * ss; c.fillStyle = 'rgba(159,181,227,.35)'; c.fillRect(sx, y0 + scan, ss, 6);
            U.txt(c, '超音波掃描：亮點＝空洞', sx + ss / 2, y0 + ss + 22, { align: 'center', size: 14.5, w: 700, color: INK });
            U.txt(c, '和 3DIC 設計與測試那頁的「接合後檢測」站一樣，按下面按鈕跳過去', L, h - 14, { size: 14.5, color: INK2 });
          } else {
            // 光纖對準：光點約幾微米，偏移越多，進去的光越少（高斯模場示意，半徑約 3 微米）
            const eta = Math.exp(-off * off / 9), cx = w * 0.3, cy = h * 0.45, um = Math.min(28, h / 16);
            c.fillStyle = '#d7b7e6'; c.beginPath(); c.arc(cx, cy, 3 * um, 0, 7); c.fill(); U.txt(c, '晶片上的收光點', cx, cy + 3 * um + 24, { align: 'center', size: 14, w: 700, color: '#6b3fb0' });
            c.strokeStyle = PUD; c.lineWidth = 3; c.beginPath(); c.arc(cx + off * um, cy, 3 * um, 0, 7); c.stroke(); c.fillStyle = 'rgba(176,79,201,.25)'; c.beginPath(); c.arc(cx + off * um, cy, 3 * um, 0, 7); c.fill();
            U.txt(c, '光纖射出的光', cx + off * um, cy - 3 * um - 12, { align: 'center', size: 14, w: 700, color: PUD });
            c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx - 5 * um, cy + 4.6 * um); c.lineTo(cx - 4 * um, cy + 4.6 * um); c.stroke(); U.txt(c, '1 微米', cx - 4.5 * um, cy + 4.6 * um + 18, { align: 'center', size: 12.5, color: INK3 });
            const bx = w * 0.58, bw2 = w - bx - 30, by = cy - 20;
            U.txt(c, '進到晶片的光', bx, by - 14, { size: 15, w: 700, color: INK });
            c.fillStyle = '#eef1f5'; c.fillRect(bx, by, bw2, 36); c.fillStyle = eta > 0.85 ? OK : eta > 0.6 ? OR : BAD; c.fillRect(bx, by, bw2 * eta, 36);
            U.txt(c, `${Math.round(eta * 100)}%`, bx + bw2 * eta - 8, by + 25, { align: 'right', size: 17, w: 700, color: '#fff' });
            U.txt(c, `偏 ${off} 微米`, bx, by + 64, { size: 16, w: 700, color: INK2 });
            U.txt(c, '光點只有幾微米：偏 1 微米光就少約一成（示意）', L, h - 44, { size: 16, w: 700, color: INK });
            U.txt(c, '所以一邊量光一邊調位置（主動對準），找到最亮的地方再用膠固定', L, h - 18, { size: 14.5, color: INK2 });
          }
        }
      });
    },
    notes: `COUPE 是台積電的矽光子封裝平台，NVIDIA 的光子交換器就是用它。三個分頁：怎麼組、三代路線、要量什麼。

第一個分頁，拆開看。左邊藍色是交換器或 GPU 晶片，右邊是光學引擎。拖「拆開程度」：最上面是電子晶片，負責驅動調變器、放大收到的訊號，用先進製程做；它用 SoIC 銅對銅直接接在下面的光子晶片上，就是前面混合鍵合和 SoIC 那兩頁的技術，上下不用凸塊，路最短、最省電；光子晶片裡有波導、微環調變器和鍺偵測器，用比較成熟的製程做；再下面是封裝基板。光纖陣列接在光子晶片邊上，要對到微米；雷射在外面，用光纖把光送進來。可以按下面的按鈕跳回混合鍵合、SoIC 複習。

第二個分頁，三代路線。第一代 1.6T，先放在插拔模組裡；第二代 6.4T，放上封裝基板，也就是 CPO；第三代 12.8T，放上 CoWoS 中介層，還在探索。依公開報導，台積電目標 2026 年量產，4 月的報導說還在少量試產。台積電宣稱，和板上插拔式比，功耗大約減半、延遲大約少十倍；這和 NVIDIA 說的 3.5 倍比較範圍不同，不能直接相比。

第三個分頁，要量什麼，這是我們最關心的。五項，選一項看一項。
第一，晶圓上先測光。光柵耦合器讓光從晶圓上方進出，探針台同時接電和光纖，切割之前就能測光，挑出好的光子晶片。和 3DIC 那頁說的一樣：疊之前要先確認每一層都是好的。
第二，波導側壁。拖「側壁粗糙度」：側壁越粗，光散掉越多，走一公分剩下的光就越少。用 SEM 看側壁、AFM 掃表面，蝕刻要做得很平滑，回扣蝕刻和 SEM 那兩頁。
第三，微環的共振波長。微環只對某一個顏色有反應，像收音機只收一個頻道。拖「溫度變化」：每差 1 度，谷底大約偏 0.07 到 0.08 奈米，偏離雷射的顏色，訊號就錯了；打開加熱器，就能把它鎖回來。微環寬度差幾奈米也會偏，所以要量光譜找谷底，這跟 OCD 一樣，是看光譜反推尺寸。
第四，接合後。和 3DIC 設計與測試那頁新增的「接合後檢測」站一樣：紅外線可以穿過矽，看上下的對準記號差多少；超音波掃描找空洞。按鈕可以跳過去。
第五，光纖對準。拖「光纖偏移」：光點只有幾微米，偏 1 微米光就少一成左右，所以要一邊量光一邊調位置，找到最亮的地方再固定，叫主動對準。

比喻：把翻譯員直接坐在發報台上，不用再走一段路傳紙條；可是發報台很嬌貴，溫度一變、天線一歪就收不到。

封裝這一章到這裡：晶片做不大，就拆開再緊緊接起來；接點越來越密，最後連光都搬進封裝裡。接下來回到晶片本身，換一個地方送電：背面供電。`
  });
})();
