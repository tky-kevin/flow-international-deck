/* =========================================================
   若水國際｜社會企業經營與行銷學期報告
   Navigation, overview, speaker notes, print
   ========================================================= */

(function () {
  "use strict";

  const stage = document.getElementById("stage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const total = slides.length;

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const hudCount = document.getElementById("hudCount");
  const waveFill = document.getElementById("waveFill");
  const backdrop = document.querySelector(".backdrop");
  let hasRendered = false;
  let bgX = 0;
  const overview = document.getElementById("overview");
  const overviewGrid = document.getElementById("overviewGrid");
  const overviewBtn = document.getElementById("overviewBtn");
  const overviewClose = document.getElementById("overviewClose");
  const notesPanel = document.getElementById("notesPanel");
  const notesBtn = document.getElementById("notesBtn");
  const notesClose = document.getElementById("notesClose");
  const notesBody = document.getElementById("notesBody");
  const notesTitle = document.getElementById("notesTitle");
  const fullBtn = document.getElementById("fullBtn");
  const printBtn = document.getElementById("printBtn");
  const help = document.getElementById("help");
  const helpClose = document.getElementById("helpClose");
  const toast = document.getElementById("toast");
  const stageWrap = document.getElementById("stageWrap");

  let current = 0;
  let notesOpen = false;

  /* ---------- Speaker notes ---------- */

  const NOTES = {
    "封面": [
      "開場：各位老師、同學好，今天我們要報告的個案是若水國際。",
      "先用一句話破題：<b>一家用 BIM 技術，讓身心障礙者成為數位人才的營利公司。</b>",
      "報告會依序說明企業類型與簡介、運作模式與行銷策略、分析與前景、結論與討論。"
    ],
    "簡報大綱": [
      "全份報告共 19 頁，分成六個章節。",
      "前兩章是「理解若水」：它是什麼、怎麼運作、怎麼賣。",
      "後兩章是「評價若水」：SWOT、困境、研究發現與永續建議。",
      "最後是參考文獻與團隊分工。"
    ],
    "企業類型與基本資料": [
      "若水成立於 2007 年，資本額 6.43 億元，是股份有限公司，不是 NPO。",
      "分類上，它以<b>積極性就業促進型</b>為核心；同時具備跨國型特質（台北＋東京），早期則有公益創投的色彩。",
      "這頁的重點是<b>判準</b>：一樣是身障就業，庇護工場依產能核薪、近 6 成月薪低於 9,000 元；若水適用勞基法，104 徵才 35,000–50,000 元。",
      "再從產出與職涯看：若水接 B2B 合約、有內部 QA，並提供 BIM 職訓與管理職，這是「就業型」與「庇護型」的分水嶺。"
    ],
    "成立理念與服務對象": [
      "名字取自老子「上善若水」，英文 FLOW 象徵川流不息。",
      "Logo 是一杯半滿的水：提醒團隊在獲利同時，要為匱乏的那半個世界努力。",
      "最重要的觀念：<b>「不販售靈魂」</b>。若水不靠同情賣服務，而是用專業產品彰顯使命。",
      "服務對象是雙邊的：一邊是身心障礙專業人才，一邊是建築與工程產業客戶。"
    ],
    "組織架構、團隊與實績": [
      "組織很小：約 70 人，但承接了 300 多件 BIM 專案、近百家客戶，是台灣前三大 BIM 團隊。",
      "四個主要單位：BIM 整合服務事業部、人才發展部、影響力發展部、日本 FLOW 株式会社。",
      "關鍵不是人多，而是<b>模組化與支持系統</b>，讓產能可以複製。",
      "沿革：2007 創立、2013 BIM 事業部、2018 AI 數據服務事業部、2019 東京分公司、2025 與丹青社簽 MOU 輸出 DEI。",
      "AI 標註線後來退場，這件事留到 P12 說明。"
    ],
    "運作模式總覽": [
      "這頁是整份報告的核心：<b>雙邊價值鏈</b>。",
      "若水不是先有職缺再找人，而是先找市場機會，再把工作拆解成身障者能發揮的專業模組。",
      "四個步驟：市場機會 → 工作拆解 → 人才賦能 → 專業交付。",
      "收益再投入人才與支持系統，形成「使命—產能—收益」的正循環。"
    ],
    "BIM 服務流程與職務再設計": [
      "真正的創新不是降低標準，而是<b>重新設計流程</b>。",
      "五個步驟：需求盤點、工作拆解、職務再設計、混合團隊交付、維運與回饋。",
      "服務範疇涵蓋 BIM 全生命週期：建模、Scan to BIM、自動化工具、雲端協作、Digital Twin、顧問。",
      "核心能力：把「支持成本」轉化成「穩定交付」與「低流動率」的競爭優勢。"
    ],
    "營收模式與績效": [
      "營收主要來自 BIM 專案服務費，不是捐款；政府補助占營收 0%。",
      "盈餘 100% 再投入人才培育、輔具、職場協助與影響力推廣。",
      "人力結構：約 70 位員工，身障人才約 35–40%，涵蓋 80% 以上障別，多數為中重度。",
      "人才培育：2016 年起自建 BIM 職訓專班，累積訓練 52 位、24 位穩定聘用。"
    ],
    "行銷策略": [
      "若水的行銷不是公益募款，而是 B2B 專業服務的品牌建立。",
      "STP：鎖定高複雜度、高數位化需求的 AEC 專案；目標是大型建築師、營造廠、業主與跨國科技公司。",
      "4P：產品是 BIM 整合與顧問；價格是價值定價、不以低價競價；通路是台北＋東京直銷；推廣靠案例、獎項、ESG/DEI 倡議。",
      "品牌心法：<b>先讓產品說話，再讓使命被看見。</b> 2025 與日本丹青社簽 MOU 是重要案例。"
    ],
    "SWOT 分析": [
      "優勢：全球首家社企型 BIM 團隊、台灣前三大、300+ 專案、台日雙據點。",
      "劣勢：支持成本高、規模約 70 人、營收集中 BIM、大眾品牌知名度有限。",
      "機會：ESG/DEI 採購上升、建築缺工與數位轉型、日本與亞洲市場、政府職訓資源。",
      "威脅：大型顧問公司價格競爭、建築景氣循環、AI 自動化壓縮低階工作、人才供給與跨國風險。",
      "核心矛盾：<b>高支持成本 vs 市場價格；使命承諾 vs 財務穩定。</b>"
    ],
    "SWOT 策略分析": [
      "SO：用 BIM × DEI 切入 ESG 供應鏈，複製台日案例，把職訓變成人才護城河。",
      "ST：用高複雜度專案與品質區隔低價競爭，用 AI 提升產能，建立長期維運收入。",
      "WO：發展第二成長曲線（顧問、平台、職訓），與大型營造與大學策略聯盟。",
      "WT：標準化流程、聚焦高毛利利基、建立員工轉銜與雙底線 KPI。",
      "一句話：不是用公益補貼商業，而是用商業能力放大公益。"
    ],
    "發展困境與前景": [
      "五個困境：高支持成本、規模化不易、市場需求變動、訓練到就業的落差、品牌認知。",
      "最關鍵的案例是 AI 標註線退場：LLM 壓縮傳統標註需求，約 70% 案源靠若水自籌。",
      "這說明：當市場退潮時，善意必須有轉型方案。",
      "前景：短期本業穩定與品牌升級；中期 BIM × ICT 高值化；長期成為亞洲 DEI 供應鏈模式。"
    ],
    "三大研究發現": [
      "發現一：<b>以經營創造就業</b>。先找市場，再拆工作、設計職務。",
      "發現二：<b>產品力就是影響力</b>。不以公益故事換訂單，以品質與交付建立信任。",
      "發現三：<b>使命需要轉型韌性</b>。市場消失時，善意無法支撐就業。",
      "結論：社會企業的永續，不是使命 vs 商業的二選一，而是把使命設計進商業模式。"
    ],
    "公益使命與經營的平衡": [
      "社會企業最難的，是讓使命與市場在同一張資產負債表上共存。",
      "三個張力：支持成本 vs 價格溢價、客製化支持 vs 規模化、使命堅持 vs 市場退場。",
      "討論問題：如果善意無法支撐市場，社會企業應該堅持，還是轉型？",
      "若水的答案：先承認市場，再設計轉型；不是放棄人，而是換一條跑道。"
    ],
    "四項永續發展建議": [
      "建議一：高值化 BIM × ICT，發展 Digital Twin、AI 輔助建模與設施維運。",
      "建議二：多元營收與長約，降低專案型波動。",
      "建議三：深化 ESG/DEI 供應鏈，從供應商升級為戰略夥伴。",
      "建議四：影響力治理與人才韌性，建立影響力 KPI、員工轉銜基金、AI 協作技能升級。",
      "總結：讓就業支持與財務穩定互相強化，形成可複製、可輸出的亞洲社會企業模式。"
    ],
    "參考文獻（一）": [
      "中文資料以若水官網、社會創新平台、主流媒體報導為主。",
      "APA 7th：官方網站無日期者標「無日期」，並標註擷取日期。",
      "媒體報導依序為數位時代、Cheers、經理人、願景工程、經濟日報。"
    ],
    "參考文獻（二）": [
      "英文資料包含 AIM2Flourish 與 Flow 官方英文頁。",
      "補充資料包含社企流、日本 FLOW 官網、勞動部金展獎。",
      "AI 標註退場的討論，引用前合作者的第一手記述，並保留時間彈性。"
    ],
    "團隊分工": [
      "依章節模組分工，每位組員負責一節的研究與初稿。",
      "組長統籌架構與簡報節奏；全體共同討論、校稿與排練。",
      "這頁的分工是暫定版本，送出前會依實際投入調整。"
    ],
    "THANK YOU": [
      "報告到此結束，謝謝老師與同學。",
      "歡迎針對若水的商業模式、DEI 策略或 AI 標註退場提出問題。"
    ]
  };

  /* ---------- Stage scaling ---------- */

  function fitStage() {
    const vv = window.visualViewport;
    const w = vv ? vv.width : window.innerWidth;
    const h = vv ? vv.height : window.innerHeight;
    /* 以整個視窗上下置中，海浪不參與排版 */
    const margin = Math.max(14, Math.min(44, Math.min(w, h) * 0.035));
    const availW = Math.max(1, w - margin * 2);
    const availH = Math.max(1, h - margin * 2);
    const scale = Math.min(availW / 1280, availH / 720);
    stage.style.transform = "scale(" + scale + ")";
  }

  /* ---------- Render ---------- */

  if (stage) {
    stage.addEventListener("animationend", function (e) {
      if (e.target.classList && e.target.classList.contains("slide")) {
        e.target.classList.add("is-settled");
      }
    });
  }

  function show(index, opts) {
    const options = opts || {};
    const target = Math.max(0, Math.min(total - 1, index));
    const dir = target > current ? 1 : target < current ? -1 : 0;
    current = target;

    slides.forEach((slide, i) => {
      if (dir) slide.classList.remove("is-settled");
      slide.classList.toggle("active", i === current);
      slide.setAttribute("aria-hidden", i === current ? "false" : "true");
    });

    if (dir) document.body.classList.toggle("is-back", dir < 0);

    hudCount.textContent = String(current + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
    const progress = total > 1 ? current / (total - 1) : 1;
    waveFill.style.width = progress * 100 + "%";
    waveFill.classList.toggle("is-complete", current === total - 1);

    if (backdrop && hasRendered && dir) {
      bgX += 56 * dir;
      backdrop.style.setProperty("--bg-x", bgX + "px");
    }
    hasRendered = true;

    if (!options.silentHash) {
      const slide = slides[current];
      const key = slide.dataset.title || "slide-" + (current + 1);
      const hash = "#" + (current + 1) + "-" + encodeURIComponent(key);
      if (history.replaceState) {
        history.replaceState(null, "", hash);
      } else {
        location.hash = hash;
      }
    }

    updateNotes();
    updateOverviewActive();

    if (options.focus !== false) {
      stageWrap.focus({ preventScroll: true });
    }
  }

  function next() { if (current < total - 1) show(current + 1); }
  function prev() { if (current > 0) show(current - 1); }

  /* ---------- Overview ---------- */

  function buildOverview() {
    slides.forEach((slide, i) => {
      const btn = document.createElement("button");
      btn.className = "overview-item";
      btn.type = "button";
      btn.dataset.index = String(i);
      btn.style.setProperty("--i", String(i));
      btn.innerHTML =
        '<span class="ov-num">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="ov-title">' + (slide.dataset.title || "第 " + (i + 1) + " 頁") + "</span>" +
        '<span class="ov-section">' + (slide.dataset.section || "") + "</span>";
      btn.addEventListener("click", function () {
        closeOverview();
        show(i);
      });
      overviewGrid.appendChild(btn);
    });
  }

  function updateOverviewActive() {
    Array.from(overviewGrid.children).forEach((el, i) => {
      el.classList.toggle("is-active", i === current);
    });
  }

  let overviewExitTimer = null;

  /* 退場動畫進行中視同已關閉，避免快捷鍵誤判成「開著」 */
  function isOverviewOpen() {
    return overview.classList.contains("open") && !overview.classList.contains("is-exit");
  }

  function openOverview() {
    clearTimeout(overviewExitTimer);
    overview.classList.remove("is-exit");
    overview.classList.add("open");
    overview.setAttribute("aria-hidden", "false");
    updateOverviewActive();
  }

  function closeOverview() {
    if (!overview.classList.contains("open")) return;
    /* 叉叉、點背景、選頁跳轉都用同一個往上翻出的退場 */
    overview.classList.add("is-exit");
    overview.setAttribute("aria-hidden", "true");
    clearTimeout(overviewExitTimer);
    overviewExitTimer = setTimeout(function () {
      overview.classList.remove("open", "is-exit");
    }, 620);
  }

  /* ---------- Notes ---------- */

  function updateNotes() {
    if (!notesOpen) return;
    const slide = slides[current];
    const key = slide.dataset.title || "";
    notesTitle.textContent = key || "講者備忘";
    const lines = NOTES[key] || ["這頁沒有預設備忘。"];
    notesBody.innerHTML = lines.map((line) => "<p>" + line + "</p>").join("");
    notesBody.scrollTop = 0;
  }

  function toggleNotes() {
    notesOpen = !notesOpen;
    notesPanel.classList.toggle("open", notesOpen);
    notesPanel.setAttribute("aria-hidden", notesOpen ? "false" : "true");
    if (notesOpen) updateNotes();
  }

  /* ---------- Fullscreen ---------- */

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const el = document.documentElement;
      if (el.requestFullscreen) el.requestFullscreen();
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }

  /* ---------- Print ---------- */

  function printDeck() {
    closeOverview();
    window.print();
  }

  /* ---------- Toast ---------- */

  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 1800);
  }

  /* ---------- Help ---------- */

  function toggleHelp(force) {
    const open = typeof force === "boolean" ? force : !help.classList.contains("open");
    help.classList.toggle("open", open);
    help.setAttribute("aria-hidden", open ? "false" : "true");
  }

  /* ---------- Events ---------- */

  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);
  overviewBtn.addEventListener("click", openOverview);
  overviewClose.addEventListener("click", closeOverview);
  notesBtn.addEventListener("click", toggleNotes);
  notesClose.addEventListener("click", toggleNotes);
  fullBtn.addEventListener("click", toggleFullscreen);
  printBtn.addEventListener("click", printDeck);
  helpClose.addEventListener("click", function () { toggleHelp(false); });

  overview.addEventListener("click", function (e) {
    if (e.target === overview) closeOverview();
  });

  help.addEventListener("click", function (e) {
    if (e.target === help) toggleHelp(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;

    const key = e.key;

    if (key === "Escape") {
      if (help.classList.contains("open")) { toggleHelp(false); return; }
      if (isOverviewOpen()) { closeOverview(); return; }
      if (notesOpen) { toggleNotes(); return; }
      return;
    }

    if (key === "ArrowRight" || key === "PageDown" || key === " " || key === "Enter") {
      if (isOverviewOpen()) return;
      e.preventDefault();
      next();
      return;
    }

    if (key === "ArrowLeft" || key === "PageUp") {
      if (isOverviewOpen()) return;
      e.preventDefault();
      prev();
      return;
    }

    if (key === "Home") { e.preventDefault(); show(0); return; }
    if (key === "End") { e.preventDefault(); show(total - 1); return; }

    const lower = key.toLowerCase();
    if (lower === "o") { e.preventDefault(); isOverviewOpen() ? closeOverview() : openOverview(); return; }
    if (lower === "n") { e.preventDefault(); toggleNotes(); return; }
    if (lower === "f") { e.preventDefault(); toggleFullscreen(); return; }
    if (lower === "p") { e.preventDefault(); printDeck(); return; }
    if (key === "?" || (e.shiftKey && key === "/")) { e.preventDefault(); toggleHelp(); return; }
  });

  window.addEventListener("resize", fitStage);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fitStage);
  }

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      slides.forEach((s) => s.classList.add("no-anim"));
    }
  }

  /* ---------- Boot ---------- */

  function parseHash() {
    const m = /^#(\d+)/.exec(location.hash || "");
    if (m) {
      const n = parseInt(m[1], 10) - 1;
      if (n >= 0 && n < total) return n;
    }
    return 0;
  }

  window.addEventListener("hashchange", function () {
    const n = parseHash();
    if (n !== current) show(n, { silentHash: true });
  });

  buildOverview();
  fitStage();
  show(parseHash(), { silentHash: true, focus: false });

  requestAnimationFrame(function () {
    document.body.classList.add("ready");
  });

  // Expose a tiny API for debugging / presenter remotes.
  window.deck = {
    next: next,
    prev: prev,
    goTo: function (n) { show(n - 1); },
    total: total
  };
})();
