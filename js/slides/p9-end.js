/* 結尾：參考資料與圖片來源 */
(function () {
  // [說明, 網址]；存取日期皆為 2026/09
  const REFS = [
    ['TSMC 2026 技術論壇新聞稿：A13、A12、N2U 路線圖', 'https://pr.tsmc.com/english/news/3302'],
    ['TrendForce（2026/04）：A16 延至 2027、A12/A13 2029', 'https://www.trendforce.com/news/2026/04/23/news-tsmc-unveils-latest-roadmap-a12-a13-set-for-2029-without-high-na-euv-a16-volume-production-delayed-to-2027/'],
        ['Bits&Chips：Intel 14A 關鍵圖層採用 High-NA', 'https://bits-chips.com/article/intel-confirms-high-na-euv-deployment-for-14a-node/'],
    ['Wccftech：Intel 14A 2027 試產、2028 量產', 'https://wccftech.com/intel-14a-enters-high-volume-production-2028-as-risk-production-moved-ahead-to-2027/'],
    ['SemiEngineering（VLSI 2026）：Intel 18A PowerVia 壓降改善約 10 倍', 'https://semiengineering.com/vlsi-2026-intel-18a-platform-momentum-from-devices-to-routed-designs/'],
    ['Tom’s Hardware（引 TechInsights）：N2 約 313、18A 約 238、SF2 約 231 百萬個／mm²', 'https://www.tomshardware.com/tech-industry/intels-18a-and-tsmcs-n2-process-nodes-compared-intel-is-faster-but-tsmc-is-denser'],
    ['WikiChip Fuse：TSMC N3E 高密度單元約 216 百萬個／mm²', 'https://fuse.wikichip.org/news/7375/tsmc-n3-and-challenges-ahead/'],
    ['TSMC A16／A14 技術頁：密度比較', 'https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_A16'],
    ['ASML NXE:3800E 產品頁（220 片/小時）', 'https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe-3800e'],
    ['NVIDIA：台積電與 Synopsys 將 cuLitho 導入生產（GPU 運算微影）', 'https://nvidianews.nvidia.com/news/tsmc-synopsys-nvidia-culitho'],
    ['NVIDIA：Spectrum-X／Quantum-X CPO 交換器', 'https://nvidianews.nvidia.com/news/nvidia-spectrum-x-co-packaged-optics-networking-switches-ai-factories'],
    ['Hugging Face：Llama 3.1（70B 約 700 萬、405B 約 3,100 萬 H100 GPU 小時）', 'https://huggingface.co/blog/llama31'],
    ['Meta：Llama 4 Behemoth（約 2T 參數、32,000 顆 GPU）', 'https://ai.meta.com/blog/llama-4-multimodal-intelligence/'],
    ['NVIDIA GTC 2024：1.8T 模型要 8,000 顆 Hopper 或 2,000 顆 Blackwell', 'https://blogs.nvidia.com/blog/2024-gtc-keynote/'],
    ['IBTimes（據報導）：Musk 談 Grok 5 約 6 兆參數', 'https://www.ibtimes.co.uk/elon-musk-reveals-grok-5-coming-2026-jaw-dropping-6-trillion-parameters-1755754'],
    ['NVIDIA GB200 NVL72 規格頁（NVLink 每顆 1.8 TB/s、合計 130 TB/s）', 'https://www.nvidia.com/en-us/data-center/gb200-nvl72/'],
    ['The Register：NVL72 背板約 5,000 條銅纜', 'https://www.theregister.com/on-prem/2024/03/21/a-closer-look-at-nvidias-120kw-dgx-gb200-nvl72-rack-system/912087'],
    ['SemiAnalysis：NVL72 若全改用光，光模組約多 20 kW', 'https://newsletter.semianalysis.com/p/nvidias-optical-boogeyman-nvl72-infiniband'],
    ['HPCwire（GTC 2026）：NVL576 櫃間用光、NVLink CPO 交換盤', 'https://www.hpcwire.com/2026/03/17/huang-shares-nvidia-roadmap-showing-more-chips-nvl1152-scale-up-cpo/'],
    ['Tom’s Hardware（據報導）：Rubin Ultra 的 Kyber 機櫃延到 2028', 'https://www.tomshardware.com/pc-components/gpus/nvidias-kyber-rack-for-rubin-ultra-slips-to-2028'],
    ['Fierce Network（GTC 2025）：每顆 GPU 約 6 個光模組、約 180 W', 'https://www.fierce-network.com/cloud/nvidia-tries-balance-data-center-power-equation-co-packaged-optics'],
    ['Tom’s Hardware：台積電 COUPE 三代路線（1.6T／6.4T／12.8T）', 'https://www.tomshardware.com/desktops/servers/tsmc-details-128-tbps-on-package-communication-solution-an-efficient-silicon-photonics-interconnect-for-ai'],
    ['TrendForce（2026/04）：台積電 COUPE 目標 2026 量產', 'https://www.trendforce.com/news/2026/04/01/news-silicon-photonics-race-intensifies-as-tsmc-targets-2026-coupe-production-samsung-eyes-2029-cpo-turnkey/'],
    ['arXiv 2306.15643：微環共振波長隨溫度偏移（約 0.08 nm／°C）', 'https://arxiv.org/abs/2306.15643'],
    ['TSMC 3DFabric：CoWoS-S／R／L', 'https://3dfabric.tsmc.com/english/dedicatedFoundry/technology/cowos.htm'],
    ['Intel 2026 Q2 法說（XenoSpectrum 整理）：EMIB-T 2027 年客戶量產', 'https://xenospectrum.com/en/intel-emib-t-2027-volume-ramp/'],
        ['Tom’s Hardware：玻璃基板路線圖（約 2030 年前後導入）', 'https://tomshardware.com/tech-industry/manufacturing/glass-substrate-roadmap-examined'],
    ['TrendForce（2026/04）：台積電 CoPoS 試產線', 'https://www.trendforce.com/news/2026/04/13/news-tsmc-advances-panel-level-packaging-copos-pilot-line-reportedly-set-for-june-completion-2028-29-ramp-eyed/'],
    ['TrendForce（2026/05）：310 mm 面板級封裝進展', 'https://www.trendforce.com/news/2026/05/19/news-equipment-maker-schmid-flags-tsmc-panel-level-packaging-push-310x310mm-progress-glass-integration-under-review/'],
    ['ECTC 2023（TSMC）：CoWoS-L 先做中介層、再放晶片的流程（銅柱、小矽橋、模封、上下佈線層）', 'https://conferences.computer.org/ectc/pdfs/ECTC2023-1NkkviSxgDnmPjptC1ysqm/349800b022/349800b022.pdf'],
    ['TechPowerUp（2025/06）：台積電 CoPoS 310 × 310 mm 面板', 'https://www.techpowerup.com/337960/tsmc-prepares-copos-next-gen-310-x-310-mm-packages'],
    ['TrendForce（2025/03，引 MoneyDJ）：台積電 SoIC 產能 2024 約 4–5 千片／月，2025 拚翻倍', 'https://www.trendforce.com/news/2025/03/26/news-tsmc-reportedly-speeds-up-ap7-and-ap8-build-outs-targets-doubling-soic-capacity/'],
    ['AnandTech：N3E 對 N5 邏輯密度約 1.6 倍', 'https://www.anandtech.com/show/17452'],
    ['Tom’s Hardware：N3E 的 SRAM 位元格和 N5 一樣（約 0.021 µm²）', 'https://www.tomshardware.com/news/no-sram-scaling-implies-on-more-expensive-cpus-and-gpus'],
    ['Nature Electronics（2024）：UCIe 封裝內互連每位元耗電，以及 3D 混合鍵合的預估', 'https://www.nature.com/articles/s41928-024-01126-y'],
    ['imec：CFET 與 2D 材料邏輯路線圖', 'https://www.imec-int.com'],
    ['TechNode（2025/10）：2 奈米晶圓約三萬美元（業界估計）', 'https://technode.com/2025/10/09/tsmc-sets-2nm-wafer-price-at-30000-far-below-earlier-50-increase-speculation/'],
    ['Broadcom：Tomahawk 6 Davisson 102.4T CPO 交換器', 'https://news.broadcom.com/releases/broadcom-announces-tomahawk-6-davisson-the-industrys-first-102-4-tbps-ethernet-switch-with-co-packaged-optics'],
    ['TrendForce（2026/01）：SK 海力士 HBM4 16 層續用 MR-MUF', 'https://www.trendforce.com/news/2026/01/13/news-sk-hynix-may-stick-with-mr-muf-for-hbm4-16-high-despite-asmpt-tc-bonder-orders/'],
    ['SK 海力士 3Q26 財報新聞稿（HBM 專題財報頁）', 'https://news.skhynix.com/en/q3-2026-business-results/'],
    ['三星電子 3Q26 財報新聞稿（半導體部門）', 'https://news.samsungsemiconductor.com/global/samsung-electronics-announces-third-quarter-2026-results/'],
    ['美光 FQ4-FY26 財報（SEC 8-K）', 'https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000018/a2026q4ex991-pressrelease.htm'],
    ['Gholami 等（2024）：AI and Memory Wall（記憶體牆）', 'https://arxiv.org/abs/2403.14123'],
    ['JEDEC HBM4 標準（JESD270-4）發布', 'https://www.businesswire.com/news/home/20250416843598/en'],
    ['SK 海力士 Newsroom：MR-MUF 與散熱', 'https://news.skhynix.com/en/rulebreaker-revolutions-mr-muf-unlocks-hbm-heat-control/'],
    ['Tom\'s Hardware：美光談 HBM 吃掉約 3 倍晶圓', 'https://www.tomshardware.com/tech-industry/semiconductors/micron-says-the-silicon-gap-between-hbm-and-ddr5-is-widening-with-every-generation'],
    ['Tom\'s Hardware：台積電為 HBM4 做 12／5 奈米底層晶片', 'https://www.tomshardware.com/pc-components/gpus/tsmc-to-build-base-dies-for-hbm4-memory-on-its-12nm-and-5nm-nodes'],
    ['NVIDIA Vera Rubin NVL72 規格頁（HBM4、19.2 TB/s）', 'https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/'],
    ['SemiWiki：TSMC Super Power Rail (SPR)', 'https://semiwiki.com/wikis/industry-wikis/tsmc-super-power-rail-spr-wiki/'],
    ['TSMC CyberShuttle 共乘下線（MPW）服務', 'https://www.tsmc.com/english/dedicatedFoundry/services/cyberShuttle'],
    ['Synopsys（2015）：PDK V0.9／V1.0 版本命名例', 'https://news.synopsys.com/2015-09-17-TSMC-Certifies-Synopsys-Design-Tools-for-10-nm-FinFET-Technology']
  ];
  Deck.add({
    id: 'refs', part: 9, minutes: 0.5, short: '參考資料與圖片來源',
    title: '參考資料與圖片來源', en: 'References & Credits',
    thesis: '產業資料整理至 2026 年 9 月；成本與密度等數字為業界估計，動畫為示意。',
    render: () => `<div class="s-body w50">
      <div class="col" style="min-height:0;overflow:auto"><div class="fig-title"><span>產業與技術資料</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 12px;font-size:12.5px;line-height:1.25">${REFS.map(([t, u]) => `<div style="border-bottom:1px solid var(--line);padding:2px 0">${t}<div class="mono" style="color:var(--ink-3);font-size:10px;word-break:break-all">${u}</div></div>`).join('')}</div>
        <p class="gloss" style="margin:0">網址存取日期：2026 年 9 月</p></div>
      <div class="col" style="min-height:0;overflow:auto"><div class="fig-title"><span>照片與顯微影像</span></div>
        <table class="t" style="font-size:12.5px;line-height:1.2"><tbody>${Object.values(CREDITS).map(c => `<tr><td style="padding:1px 6px">${c.t} · <span style="color:var(--ink-3)">${c.by}</span>${c.url ? `<div class="mono" style="color:var(--ink-3);font-size:10px;word-break:break-all">${c.url}</div>` : ''}</td><td style="white-space:nowrap;padding:1px 6px">${c.licUrl ? `<a href="${c.licUrl}" target="_blank" rel="noopener noreferrer">${c.lic}</a>` : c.lic}</td></tr>`).join('')}</tbody></table>
        <p class="gloss" style="margin:0">標「縮圖」「裁切」的為本簡報修改過的版本；其餘圖解、動畫與 3D 模型皆為本簡報自行繪製；SEM、TEM 頁的機台立體圖以 Colorfigures 繪圖引擎（April Zhu，MIT 授權，<a href="https://april-zhu.com/colorfigures" target="_blank" rel="noopener noreferrer">april-zhu.com/colorfigures</a>）繪製。</p></div>
    </div>`,
    notes: `最後一頁是參考資料和圖片來源。產業資料整理到 2026 年 9 月，路線圖隨時可能變動；成本、密度等數字是業界估計；動畫是為了幫助理解的示意，不是精確的模擬。謝謝大家，歡迎提問。`
  });
})();
