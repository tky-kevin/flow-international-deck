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
      "<b>核心論述（30 秒）</b>",
      "<b>一句話：</b>若水是一家用 BIM 技術，讓身心障礙者成為數位工作者的<b>營利公司</b>。",
      "<b>① 不是 NPO，是公司。</b>② 不是安置，是專業就業。③ 不是靠捐款，是靠接案。",
      "<b>逐字稿</b>",
      "各位老師、同學好，我們報告的個案是若水國際。先用一句話破題：它是一家用 BIM 技術，讓身心障礙者成為數位工作者的營利公司。",
      "接下來 21 頁分四段：它是誰、怎麼運作與怎麼賣、怎麼評價、我們的結論。"
    ],
    "簡報大綱": [
      "<b>核心論述（20 秒）</b>",
      "<b>一句話：</b>先理解、再評價——前兩章講它是什麼、怎麼運作，後兩章才下判斷。",
      "<b>① 理解：</b>類型與簡介、運作與行銷。<b>② 評價：</b>SWOT、困境、發現、建議。<b>③ 附錄：</b>文獻與分工。",
      "<b>逐字稿</b>",
      "全份 21 頁、六章。前兩章是理解若水：它是什麼、怎麼運作、怎麼賣；後兩章是評價：SWOT、困境、研究發現與永續建議；最後是參考文獻與團隊分工。",
      "我們刻意把「怎麼運作」放最多頁，因為社企能不能站住，關鍵在它怎麼把使命接上市場。"
    ],
    "企業類型與基本資料": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>判斷它不是庇護工場，而是<b>積極性就業促進型</b>的營利公司。",
      "<b>① 身分：</b>2007 成立、資本額 6.4 億、股份有限公司。<b>② 類型：</b>公益創投 → 積極性就業促進型 → 跨國型。<b>③ 判準：</b>薪資、產出、職涯三項都不同。",
      "<b>逐字稿</b>",
      "先定位。若水 2007 年成立，資本額 6.4 億，是公司，不是基金會。分類上以<b>積極性就業促進型</b>為核心，同時具備跨國型特質，早期則帶公益創投色彩。",
      "這頁重點是<b>判準</b>。一樣是身障就業：庇護工場依產能核薪、近六成月薪低於 9,000 元；若水適用勞基法，104 徵才開 35,000 到 50,000 元。再看產出與職涯：它接 B2B 合約、有內部 QA，也提供 BIM 職訓與管理職。這三項就是就業型與庇護型的分水嶺。",
      "<b>被問就答</b>「為什麼算就業型不是庇護型？」薪資適用勞基法、產出是商業合約、有職涯階梯，三項都不一樣。「營利會不會排擠使命？」盈餘 100% 再投入，且政府補助 0%，商業收入正是支持系統的來源。"
    ],
    "成立理念與服務對象": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b><b>不販售靈魂</b>——不靠同情賣服務，用專業產品彰顯使命。",
      "<b>① 名字與 logo：</b>上善若水、一杯半滿的水。<b>② 方法：</b>先找市場，再設計工作。<b>③ 對象：</b>人才端與客戶端是雙邊的。",
      "<b>逐字稿</b>",
      "名字取自老子「上善若水」，英文 FLOW 象徵川流不息；logo 是一杯半滿的水，提醒團隊在獲利的同時，要為匱乏的那半個世界努力。",
      "整頁最重要的一句是<b>不販售靈魂</b>：若水不靠同情賣服務，而是用專業產品彰顯使命。所以它的順序是<b>先找市場，再設計工作</b>——有願意付費的市場，工作才留得住。",
      "服務對象也是雙邊的：人才端是身心障礙專業人才，客戶端是建築與工程產業。這一頁先種下後面「雙邊市場」的伏筆。",
      "<b>被問就答</b>「不販售靈魂是什麼意思？」客戶買的是可驗收的模型，不是愛心；用可憐換來的訂單，留不住人也留不住客戶。"
    ],
    "組織架構、團隊與實績": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>規模很小，但靠<b>制度</b>複製產能。",
      "<b>① 實績：</b>70 人、300+ 專案、近百家客戶、台灣前三大。<b>② 組織：</b>BIM、人才發展、影響力、日本 FLOW 四單位。<b>③ 沿革：</b>2013 轉盈、2019 東京、2025 DEI 輸出。",
      "<b>逐字稿</b>",
      "組織很小，大約 70 人，但累積 300 多件 BIM 專案、近百家客戶，是台灣前三大 BIM 團隊。四個主要單位：BIM 整合服務事業部、人才發展部、影響力發展部、日本 FLOW 株式会社。",
      "關鍵不是人多，而是<b>模組化與支持系統</b>，讓產能可以複製。沿革幾個節點：2007 創立、2009 轉為自營、轉自營後試錯 29 次才在 2013 年讓 BIM 事業獲利、2018 設 AI 數據事業、2019 東京據點當年損益平衡、2025 與丹青社簽 MOU 輸出 DEI。沿革中的公益創投與 29 次試錯，下一頁會展開。AI 標註線後來退場，這件事留到第 14 頁說。",
      "<b>被問就答</b>「70 人怎麼接 300 個專案？」不是同時做，是 18 年累積；而且任務模組化，單一任務可以快速上手。「為什麼要設影響力發展部？」對外做 DEI 顧問與倡議，是把內部經驗變成第二條收入。"
    ],
    "若水的歷史": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>若水不是一開始就找到 BIM——先當創投找不到標的，自己下場後又試錯 29 次，第 30 次才成功。",
      "<b>① 公益創投（2007–2009）：</b>張明正出資 1 億元成立台灣第一家社企創投，辦社企創業大賽收到 200+ 提案，但找不到合乎理念的投資標的。",
      "<b>② 轉為自營（2009–2013）：</b>蹲點發現全台 115 萬名身障者、勞動參與率僅 19%；試過植物工廠、資安、古董掃描、文字客服、3D 動畫等 29 個方向都失敗。",
      "<b>③ 第 30 次（2013–）：</b>看準 BIM 趨勢，把建模拆成生產線工序，讓無工程背景的身障者經 6–8 個月訓練上線；2013 年 BIM 事業獲利，2018 年再創 AI 數據事業。",
      "<b>逐字稿</b>",
      "上一頁的沿革裡，2007 到 2013 這一段其實藏著若水最關鍵的轉折，這一頁把它展開。",
      "2007 年，趨勢科技創辦人張明正出資 1 億元成立若水，是台灣第一家社會企業創投，還辦了社企創業大賽，收到 200 多件提案。但當時社企風氣未開，提案不是偏傳統公益，就是一般企業，找不到合乎理念的投資標的。用陳潔如自己的話說：以創投來說，若水失敗了。",
      "2009 年，若水決定自己跳下來做。團隊蹲點訪查，發現全台有 115 萬名身障者、勞動參與率只有 19%，很多人在一般職場和庇護工場之間一年一聘、職涯無法累積。接下來他們試了植物工廠、資安、古董掃描、線上文字客服、3D 動畫等 29 個方向，都找不到商業與社會使命的平衡點。",
      "第 30 次，2012 年他們看到 BIM 會成為建築業的趨勢：把建模工作拆成生產線一樣的工序，沒有工程背景的身障者受訓 6 到 8 個月就能上線。2013 年成立 BIM 整合服務事業部並開始獲利，2018 年再成立 AI 數據事業，2019 年拓點東京。",
      "<b>被問就答</b>「29 次失敗學到什麼？」陳潔如說，失敗累積的經驗讓後來建立 AI 標註團隊只花了一半時間；也多虧失敗，才認清身障就業的結構性問題，而不是憑專業經理人的直覺找商機。"
    ],
    "運作模式": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>用 Alter 的架構，把若水放進<b>就業模式</b>這一格。",
      "<b>① 左：</b>目標人口是身障專業人才。<b>② 中：</b>若水用 BIM×ICT、職務再設計、312 小時職訓把人帶進生產。<b>③ 右：</b>市場是營建、半導體、醫療。<b>④ 結論：</b>雙底線。",
      "<b>逐字稿</b>",
      "這一頁借 Alter 2007 年的社企運作分類，替若水定位：它不是庇護工場，而是以就業促進為核心的社會企業。",
      "左邊是<b>目標人口</b>——身心障礙專業人才；中間是<b>社會企業</b>——若水，用 BIM×ICT 模組化、職務再設計與 312 小時職訓，把人帶進生產；右邊是<b>市場</b>——營建、半導體與醫療客戶。產品與服務往右流向市場，財務往左回流組織。",
      "這就是 Alter 說的雙底線：<b>社會價值與經濟價值同時創造</b>。下一頁把這個分類拆成四個步驟。",
      "<b>被問就答</b>「為什麼用 Alter 而不是別的模型？」它把「使命、市場、組織」放在同一張圖，正好能說明社企的雙重目標。"
    ],
    "若水的運作邏輯：四步驟": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b><b>先有市場，才有職缺</b>——這是它與庇護工場最根本的差別。",
      "<b>① 市場機會</b>：先找願意付費的客戶。<b>② 工作拆解</b>：BIM×ICT 模組化。<b>③ 人才賦能</b>：職務再設計、輔具、312 小時。<b>④ 專業交付</b>：One Team、300+ 專案，延伸到數位雙生維運。",
      "<b>逐字稿</b>",
      "上一頁回答若水是什麼，這一頁回答它怎麼把使命接上市場。",
      "第一步<b>市場機會</b>：先找到願意付費的客戶，而不是先有職缺再找人；客戶來自營建、半導體與醫療，公共工程制度化又擴大了需求。第二步<b>工作拆解</b>：用 BIM×ICT 把複雜建模拆成可標準化交付的任務。第三步<b>人才賦能</b>：職務再設計、輔具與 312 小時職訓，讓身障者具備專業產能。",
      "第四步<b>專業交付</b>：身障與非身障組成 One Team，累計超過 300 個專案，交付後還延伸到 Digital Twin 維運。收益 <b>100% 再投入</b>人才與支持系統，回到第二步，形成正循環。下一頁把「拆解」與「輔具」講具體。",
      "<b>被問就答</b>「為什麼不先招募再找案子？」沒有付費市場，工作就留不住；這是社會企業與庇護工場最大的差別。"
    ],
    "職務再設計：拆解、輔具與自動化": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>拆到能上手，調到能發揮——<b>不是降低標準，是改變做法</b>。",
      "<b>① 三層拆解：</b>系統 → 模組 → 任務，像樂高與生產線。<b>② 障別調整：</b>換操作方式，不改交付標準。<b>③ 自動化補位：</b>鋼樑標註省 90%、整體建模 −30~40%。",
      "<b>逐字稿</b>",
      "這一頁回答評審最常追問的兩個問題：到底拆成哪些工作？不同障別怎麼做？",
      "拆解分三層：五大機電系統先拆成單一系統，再切樓層、區域與元件，最後切成單一任務，像樂高，也像生產線。任務層包含管線建模、天花板、鋼樑標註、元件貼牆、標籤檢查與衝突檢討；一個人只重複一個動作，熟練後速度反而超過一般人。",
      "調整依障別設計：脊損用特製鍵盤、軌跡滑鼠與升降桌；腦麻用參數輸入取代滑鼠微操作；在家工作用遠端連線與螢幕支架；聽語障與視障用文字需求單與擴視軟體。實際配置由職能治療師個別評估。",
      "自動化工具補上最後一段：鋼樑標註省 90% 工時、基礎板高低差自動補強（牛角）、標籤檢查、剖面出圖，整體建模時間少 30 到 40%。<b>這不是降低標準，而是改變做法。</b>證據是土城長庚醫院全院機電模型 45 天完成。",
      "<b>被問就答</b>「調整是不是等於簡化？」不是，是換操作方式，交付標準不變。「自動化會不會取代身障員工？」自動化吃掉的是重複動作，反而讓他們的產能更接近一般人；被取代的是低階工項，不是人。"
    ],
    "營收模式與績效": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>財務績效與社會績效，是<b>同一條交付流程</b>的兩種產出。",
      "<b>① 財務：</b>補助 0%、收入 100% 來自服務費、2013 轉盈、2019 日本損益平衡。<b>② 社會：</b>40% 身障、80%+ 障別、64% 中重度、46% 結訓後聘用。<b>③ 誠實：</b>營收金額未公開。",
      "<b>逐字稿</b>",
      "這一頁把財務與社會分開看，但兩者其實是同一條交付流程的產出。",
      "財務：收入 <b>100%</b> 來自 BIM 專案服務費、政府補助 0%；2013 年轉盈、2019 年日本據點當年損益平衡；自動化工具也外售同業，形成第二收入。社會：約 70 人中 <b>40%</b> 是身障、涵蓋 80% 以上障別、64% 是中重度；起薪 35 到 50k，對照庇護工場近 6 成月薪低於 9k。",
      "培訓轉換：312 小時、52 人結訓、24 人穩定聘用，大約 <b>46%</b>；21 人用過職務再設計。",
      "要老實說：<b>營收金額未公開</b>，所以我們用專案數、客戶數與人力結構衡量規模；外部轉介也還沒規模化，聘用仍以內部為主。",
      "<b>被問就答</b>「46% 會不會太低？」這是「結訓後穩定聘用」的比例，不是錄取率；母數是無建築背景、需要長期支持的學員。「為什麼不公布營收？」未上市，公開資料只有輪廓，所以我們改用可查證的指標。"
    ],
    "行銷策略": [
      "<b>核心論述（40 秒版，先講這個）</b>",
      "<b>一句話：</b>STP 決定賣給誰、憑什麼；4P 決定怎麼賣。整頁只有一個故事——<b>挑最難的案子，用流程保證品質，所以賣專業而不是賣同情。</b>",
      "<b>① 挑案：</b>只接高複雜度、有 ESG 動機的案子，因為難度才讓專業值錢，ESG 才讓身障團隊從成本變加分。",
      "<b>② 賣法：</b>賣的是流程保證的品質，不是最低價；客戶省下的變更與重工，就是議價空間。",
      "<b>③ 關鍵：</b>它同時經營客戶與人才兩個市場；先證明專業，再談使命。",
      "<b>逐字稿（約 90 秒）</b>",
      "<b>開場（指左邊）</b>這一頁講若水怎麼把專業賣出去。左邊 STP 決定賣給誰，右邊 4P 決定怎麼賣。",
      "<b>S｜切市場</b>BIM 的客戶很多，一般住宅也畫、醫院也畫，但若水沒有全接。它用三個條件篩：機電夠不夠複雜、業主的數位成熟度夠不夠、還有他為什麼要買——是為了省成本，還是為了 ESG 查核。篩完只留高複雜度、而且有 ESG 動機的案子。為什麼？因為<b>案子夠難，專業才值錢；有 ESG 動機，身障團隊才會從成本變成加分。</b>",
      "<b>T｜選對象</b>也就是誰付錢。設計端是大型建築師事務所，施工端是甲級營造廠，出錢的是醫療、捷運、半導體這類業主；還多一種新角色：跨國企業的永續採購部門，會要求供應商拿出 DEI 實績。地理上就是台北加東京。",
      "<b>P｜定位置</b>講白一點就是：客戶遇到高難度機電整合，第一個想到誰。若水的答案不是「我們是社企」，而是「台灣前三大、四十% 身障人才、三百多個專案」。<b>稱號是拿來記住的，證據才是拿來成交的。</b>",
      "<b>4P（指右邊）</b>產品不只是畫模型，是建模、衝突檢討、施工圖、掃描、數位雙生、自動化工具，而且內建兩階段品管——因為團隊組成特殊，<b>品質不能靠個人，要靠流程</b>。價格不是最低價，是依範圍報價、按里程碑請款、再加長約維運；客戶願意付，是因為前面少改一次圖、少拆一次重做，省下的錢比設計費還多。通路是直銷加聯盟：丹青社是日本市場的門，建築中心是政府和產業的信任。推廣幾乎不買廣告，靠長庚、JR、美光這些案例，加上獎項和 BIM 觀點。",
      "<b>收尾（指底部那句）</b>最後一句才是這頁重點：若水其實有<b>兩個市場</b>。一個是付錢的客戶，一個是來工作的人才。4P 只看得到客戶，看不到人才端的招募、三百多小時的職訓、還有雇主品牌。所以順序是——<b>先讓產品說話，再讓使命被看見</b>：對客戶，專業是門票；對人才，使命才是賣點。",
      "<b>補充（時間夠再講）</b>服務業還要看 People、Process、Physical evidence：職能治療師與職場協助員、拆解與 QA 流程、台日辦公室與雲端協作——這些是 4P 看不到的差異化。",
      "<b>被問就答</b>「是不是靠身障形象拿案子？」不是，先過技術門檻；300+ 專案與半導體、醫院客戶是門票，DEI 只是加分。「為什麼不接一般住宅？」需求低、價格敏感，養不起支持成本。「40% 身障怎麼保證品質？」任務拆解加兩階段 QA，把品質放進流程，不放在個人身上。"
    ],
    "SWOT 分析": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>它的優勢是<b>制度</b>，弱點是<b>規模</b>。",
      "<b>① S：</b>實戰規模、模組化製程、職訓系統、DEI 品牌。<b>② W：</b>支持成本、營收集中、70 人產能、專案波動。<b>③ O：</b>BIM 制度化、ESG 採購、缺工、日本市場。<b>④ T：</b>AI 自動化、低價外包、景氣、搶才。",
      "<b>逐字稿</b>",
      "SWOT 用一句話記：<b>優勢是制度，弱點是規模</b>。",
      "優勢有四項：台日前三大、300 多個醫療與半導體廠辦實績；BIM×ICT 把建模拆成標準任務，讓身障者穩定產出商業級品質；完整職訓與輔具支持；以及 DEI 品牌，能幫大客戶達成永續採購指標。",
      "劣勢：培訓與支持成本高、營收集中在 BIM、70 人產能有限、專案制讓現金流有週期。機會：公共工程與廠房逐步強制導入 BIM、ESG 與 DEI 採購、營建缺工、日本數位轉型。威脅：AI 自動化壓縮基礎工項、低價外包、景氣循環，以及複合型人才被科技業高薪搶走。",
      "核心矛盾是：<b>高支持成本對上市場價格；使命承諾對上財務穩定。</b>",
      "<b>被問就答</b>「最大的威脅是哪一個？」AI 自動化與低價外包同時來，壓縮的是標準化專案；所以它往高難度與維運走。「DEI 算是優勢還是話術？」跨國客戶採購真的會看，這是可驗收的門票。",
      "<b>補充：各項詳細說明</b>（投影片只保留標題，以下為佐證，時間夠或遭追問時再講）",
      "<b>S｜優勢</b>　① <b>BIM 實戰與規模領先：</b>台日前三大 BIM 服務商，累計逾 300 個醫療、半導體廠辦與公共工程實績。② <b>「BIM × ICT」模組化製程：</b>將複雜建模拆解為標準任務並輔以自動化腳本，讓身障者穩定產出商業級品質。③ <b>完整職訓與支持系統：</b>透過職務再設計與輔具支持，系統化培育產業稀缺的 BIM 建模人力。④ <b>DEI 品牌差異化：</b>具備社會企業與共融供應鏈資格，能協助大型客戶達成永續採購指標。",
      "<b>W｜劣勢</b>　① <b>培訓週期與支持成本高：</b>無背景學員需長期訓練，且須配置個別化輔具與支持人員，前期固定成本較高。② <b>營收集中於單一業務：</b>AI 標註市場需求下降後，營收高度依賴 BIM 服務，缺乏第二成長曲線分散風險。③ <b>企業規模與產能受限：</b>核心團隊約 70 人，資金與同時承接超大型統包案的產能低於大型工程集團。④ <b>專案制導致營收波動：</b>B2B 委外受限於建案發包時程、設計變更與驗收進度，現金流具週期性。",
      "<b>O｜機會</b>　① <b>BIM 制度化與智慧建築需求：</b>公共工程與高科技廠房逐步強制導入 BIM，既有建築數位化與維運需求擴大。② <b>ESG 與 DEI 採購趨勢：</b>企業重視供應鏈多元共融，有利拓展技術專案及對外提供共融顧問培訓服務。③ <b>公私協力緩解產業缺工：</b>營建業長期缺乏 BIM 人才，可透過政府職訓專班與企業合作獲取資源並對接需求。④ <b>日本營建數位轉型商機：</b>已設「日本 FLOW 株式會社」並具當地實績，可承接日本高齡化缺工下的跨境委外需求。",
      "<b>T｜威脅</b>　① <b>AI 自動化取代基礎勞務：</b>自動標註與生成式 AI 普及使標註市場需求下降，未來 BIM 亦面臨自動化繪圖衝擊。② <b>同業與低價外包競爭：</b>大型工程顧問、事務所自建團隊及東南亞低成本外包，在標準化專案上形成價格壓力。③ <b>營建與不動產景氣波動：</b>房市政策緊縮或企業資本支出放緩，可能導致建案延後發包並縮減建模預算。④ <b>高階複合型人才招募不易：</b>負責拆解任務與開發腳本的「BIM × ICT」管理及架構人才，面臨科技業高薪搶才競爭。"
    ],
    "SWOT 策略分析": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>四格策略其實在做同一件事——<b>用優勢換時間</b>。",
      "<b>① SO：</b>台日實績＋DEI 顧問＋職訓供給。<b>② WO：</b>政府資源攤成本、自動化縮學習曲線、維運分散風險。<b>③ ST：</b>技術門檻區隔低價、深耕高門檻領域。<b>④ WT：</b>留才、控產能、人力往高階移動。",
      "<b>逐字稿</b>",
      "四格策略看起來很多，其實在講同一件事：用優勢換時間。",
      "SO：把台日 300 多個專案與日本據點，變成跨境委外；用職務再設計的經驗，長出企業 DEI 顧問服務。WO：借地方政府與大學合辦職訓，分攤育成成本；用自動化腳本縮短學習曲線；用 Scan to BIM 與維運，分散 AI 標註退場後的業務集中。",
      "ST：用高難度機電整合與客製腳本，拉開與東南亞低價外包的距離；深耕半導體與醫療，降低房市波動衝擊。WT：留住拆解與架構人才、優先接長約與高毛利專案、把人力往高階衝突檢討與數位雙生移動。",
      "一句話收尾：<b>不是用公益補貼商業，而是用商業能力放大公益。</b>",
      "<b>被問就答</b>「四格裡哪個最急？」WT 的留才與產能，因為它決定其他三格做不做得成。",
      "<b>補充：各項詳細說明</b>（投影片只保留標題，以下為做法與佐證，時間夠或遭追問時再講）",
      "<b>SO｜優勢 × 機會（運用既有優勢，把握外部市場機會）</b>　① <b>拓展日本跨境委外市場：</b>結合逾 300 個台日大型專案實績與「日本 FLOW 株式會社」據點，承接日本營建業高齡化缺工下的遠距 BIM 建模需求。② <b>發展企業 DEI 顧問服務：</b>運用累積的職務再設計與職場支持經驗，協助重視 ESG 與多元共融採購的企業客戶建立友善職場。③ <b>對接公共工程與建廠缺工紅利：</b>結合既有的 312 小時培訓架構與政府職訓專班資源，持續擴充 BIM 機電人才庫以滿足市場剛性需求。",
      "<b>WO｜劣勢 × 機會（利用外部機會，改善內部不足）</b>　① <b>借力政府補助分攤育成成本：</b>透過與地方政府勞動局及大專院校合辦職訓專班，降低無建築背景身障學員的前期培訓與招募固定成本。② <b>導入自動化工具縮短學習曲線：</b>結合智慧建築技術趨勢，開發內部自動化外掛腳本，縮短新進人員從職訓到獨立上線的週期。③ <b>延伸智慧維運分散單一業務風險：</b>因應既有建築數位化需求，從新建建模延伸至既有廠房雷射掃描（Scan to BIM）與維運圖資整合，緩解 AI 標註市場需求下降後的業務集中風險。",
      "<b>ST｜優勢 × 威脅（運用自身優勢，降低外部競爭風險）</b>　① <b>以「BIM × ICT」抗衡低價與自動化衝擊：</b>透過高難度機電系統整合與客製化腳本開發建立技術門檻，區隔東南亞低價繪圖外包與基礎 AI 自動生成工具。② <b>深耕半導體與醫療等高門檻領域：</b>憑藉廠辦與醫院等複雜專案的交付品質，鞏固核心客戶黏著度，降低一般民間房市景氣波動的衝擊。③ <b>強化共融供應鏈不可替代性：</b>結合商業級工程品質與社會企業 DEI 實績，在跨國企業永續採購評估中維持與純商業顧問公司的差異化。",
      "<b>WT｜劣勢 × 威脅（降低內部弱點，避免外部威脅擴大）</b>　① <b>建立高階複合人才留任機制：</b>針對負責任務拆解與架構設計的「BIM × ICT」核心管理人才，提供具競爭力的薪酬與發展空間，防範科技業高薪搶才。② <b>彈性控管產能與接案結構：</b>受限於約 70 人的中小型團隊規模，優先承接長期維運或高毛利整合專案，降低建案延宕導致的現金流波動。③ <b>動態調整人力配置應對技術迭代：</b>定期評估 AI 自動化對基礎繪圖工項的取代程度，逐步將內部人力轉向高階機電衝突檢討與數位雙生應用。"
    ],
    "發展困境與前景": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>三個困境其實是同一題——<b>市場願不願意為支持系統付費</b>；所以前景不寫願望，寫條件。",
      "<b>① 成本結構：</b>支持成本高、客戶未必付溢價，70 人養不起更大的支持系統。",
      "<b>② 需求結構：</b>AI 壓縮基礎工項，標註線退場後營收集中單一業務。",
      "<b>③ 人才轉換：</b>52 人結訓、24 人穩定聘用，其餘 28 人去向未公開。",
      "<b>逐字稿</b>",
      "這一頁談三個困境。第一是<b>成本結構</b>：支持成本高，客戶不一定願意付溢價，70 人的規模養不起更大的支持系統。第二是<b>需求結構</b>：AI 壓縮基礎工項，標註線退場後營收集中在 BIM。第三是<b>人才轉換</b>：52 人結訓、24 人穩定聘用，46%——但剩下 28 人去哪，公開資料沒有。",
      "所以前景我們不寫願望，寫條件：一到兩年，若本業與長約站穩，品牌才從社福單位變成專業供應商；三到五年，若維運與顧問成第二曲線，單一業務風險才下降；長期，若台日模式可複製，才可能成為亞洲 DEI 供應鏈的節點。",
      "收在一句話：三個困境其實是同一題——<b>市場願不願意為支持系統付費。</b>",
      "<b>被問就答</b>「46% 算成功還是失敗？」對無建築背景的學員是合理數字，但 28 人的斷點沒有追蹤，這是資訊缺口，也是我們建議建立追蹤的原因。「為什麼前景都寫『若』？」因為時間軸不是承諾；條件沒成立，事情就不會發生。"
    ],
    "三大研究發現": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>三個命題——<b>可行、可持續、營運韌性不足</b>；前兩個是它做對的，第三個是它還欠的。",
      "<b>① 可行：</b>以經營創造就業（300+ 專案）。<b>② 可持續：</b>產品力就是影響力（台灣前三大）。<b>③ 營運韌性不足：</b>模式綁在單一業務（2026 標註線退場）。",
      "<b>逐字稿</b>",
      "三個發現其實是三個命題。第一，<b>可行</b>：先找市場，再拆工作、設計職務；身障者不是被安置，而是能獨立交付的專業人才，證據是 300 多個專案。第二，<b>可持續</b>：它不以公益故事換訂單，而是用品質、交付與獎項建立信任，台灣前三大就是證明。",
      "第三，<b>營運韌性不足</b>：整個模式綁在單一業務上；市場退潮時，善意無法支撐就業，2026 年標註線退場就是反例。所以我們的結論不是「它很成功」，而是「<b>它做對了兩件事，還欠一件</b>」。",
      "<b>被問就答</b>「第三點算發現嗎？」算，它是研究裡的風險命題，解釋前兩個為什麼可能失效。「標註線退場有官方說法嗎？」目前是媒體與前合作者記述，列在待確認，我們不當定論。"
    ],
    "公益使命與經營的平衡": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>三個張力各有一個做法——使命與經營不是二選一，而是靠制度設計共存。",
      "<b>① 支持成本 vs 溢價：</b>只接高複雜度案，用「少改一次圖」支撐價格。",
      "<b>② 客製化 vs 規模：</b>把拆解與輔具流程化，讓支持不靠個人。",
      "<b>③ 使命 vs 退場：</b>承認需求消失，設計轉銜，而不是硬撐。",
      "<b>逐字稿</b>",
      "社會企業最難的，是讓使命與市場在同一張報表上共存。左邊是人的價值，右邊是組織生存，中間是可持續的商業模式——<b>不是妥協，是設計</b>。",
      "三個張力各有做法：支持成本對價格溢價，它只接高複雜度案，用少改一次圖支撐價格；客製化對規模化，它把拆解與輔具流程化，讓支持不靠個人；使命對退場，它的選擇是承認需求消失、設計轉銜，而不是硬撐。",
      "<b>補充：我們的判準</b>（口頭帶過）需求是循環還是結構性？員工能不能被帶到新業務？現金流能撐幾季？<b>三題有兩題是否，就該轉型。</b>",
      "<b>被問就答</b>「為什麼是這三題？」它們分別對應市場、人、現金三個不能拖的面向；少一個，就可能用使命硬撐到斷裂。"
    ],
    "四項永續發展建議": [
      "<b>核心論述（40 秒）</b>",
      "<b>一句話：</b>四項建議不是新清單，是從前面的弱點長出來的，每一項都有對應、時間與指標。",
      "<b>① 高值化</b>對 W2 營收集中。<b>② 多元營收與長約</b>對 W4 專案波動。<b>③ 深化 ESG/DEI</b> 對 T2 低價外包。<b>④ 影響力治理</b>對 W1 支持成本。",
      "<b>逐字稿</b>",
      "這四項不是新清單，是從前面的弱點長出來的。建議一<b>高值化 BIM×ICT</b>，對應 W2 營收集中，一到三年，看維運與顧問占營收比重。建議二<b>多元營收與長約</b>，對應 W4 專案波動，一到兩年，看長約金額占比。",
      "建議三<b>深化 ESG 與 DEI 供應鏈</b>，對應 T2 低價外包，兩到三年，看 DEI 相關營收與跨國客戶數。建議四<b>影響力治理與人才韌性</b>，對應 W1 支持成本，持續做，看結訓後 12 個月留任率。",
      "<b>被問就答</b>「為什麼是這四項？」因為每一項都對應一個已辨識的弱點，不是通用建議。「指標怎麼來的？」是我們依可取得資料設計的，若水沒有公開這些 KPI。"
    ],
    "參考文獻（一）": [
      "<b>核心論述（20 秒）</b>",
      "<b>一句話：</b>資料以官方與主流媒體為主，全部 APA 7th。",
      "<b>逐字稿</b>",
      "中文資料以若水官網、社會創新平台與主流媒體為主；官網沒有日期的標「無日期」，並註明擷取日期。",
      "<b>被問就答</b>「為什麼有些數字用媒體不用官方？」官方沒公布，我們用可查證的報導並標年份；版本差異列在待確認清單。"
    ],
    "參考文獻（二）": [
      "<b>核心論述（20 秒）</b>",
      "<b>一句話：</b>英文資料補官方視角，社企流與日本官網補在地與跨境脈絡。",
      "<b>逐字稿</b>",
      "英文資料包含 AIM2Flourish 與 Flow 官方英文頁；補充資料有社企流、日本 FLOW 官網與勞動部金展獎。AI 標註退場那段，引用前合作者的第一手記述，並保留時間彈性。"
    ],
    "團隊分工": [
      "<b>核心論述（15 秒）</b>",
      "<b>一句話：</b>依章節模組分工，每人負責一節的研究與初稿。",
      "<b>逐字稿</b>",
      "依章節模組分工，每位組員負責一節的研究與初稿；組長統籌架構與簡報節奏，全體共同討論、校稿與排練。這是暫定版本，送出前會依實際投入調整。"
    ],
    "THANK YOU": [
      "<b>核心論述（15 秒）</b>",
      "<b>一句話：</b>收在「把使命設計進商業模式」，然後開放提問。",
      "<b>逐字稿</b>",
      "報告到此結束，謝謝老師與同學。歡迎針對若水的商業模式、DEI 策略或 AI 標註退場提出問題。"
    ],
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
