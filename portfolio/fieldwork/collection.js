// 每個作品只需在 projects 加入一筆，id 保持唯一。分類、搜尋和頁數由頁面計算。
// 新作品可省略 short、reading、related、keywords。要更換首頁故事，請另改 features。
// cover 填入 covers/ 內的實際截圖路徑，caption 描述畫面。沒有截圖的作品會顯示預設插圖。
// notes 的 project 是對應作品 id。網頁只展示已確認可以公開的內容。
const portfolio = {
  "projects": [
    {
      "id": "review",
      "cover": "covers/review.jpg",
      "caption": "核對設備借用規格，發現取消後的驗收證據仍待補齊。",
      "name": "文件與程式碼交付審查",
      "short": "交付審查",
      "category": "交付工具",
      "status": "虛構資料 · 互動原型",
      "url": "demos/delivery-review.html",
      "cta": "試著覆核一份交付",
      "description": "文件已交，程式碼也有測試。哪一份還缺驗收證據？",
      "decision": "我把「已收到」和「可驗收」分成兩個判斷。提供一筆程式碼變更和測試結果，仍然無法回答取消後該發生什麼事。",
      "tryIt": "在青禾設備借用案，對照文件 v1.2 和變更 #028。看看哪一項能通過，哪一項該退回補證據。",
      "scope": "案例中的文件、程式碼與檢查結果都是虛構資料，判定由訪客操作。沒有連接私人資料、掃描程式庫或執行模型。",
      "reading": "prototype",
      "related": "verify",
      "keywords": [
        "驗收",
        "工程",
        "PM",
        "規格",
        "程式碼"
      ]
    },
    {
      "id": "verify",
      "cover": "covers/verify.jpg",
      "caption": "對照預約條文、測試結果與證據，辨別重複預約的錯誤。",
      "name": "規格驅動的 AI 驗收",
      "short": "AI 驗收",
      "category": "AI 與規格",
      "status": "流程模擬",
      "url": "demos/verification.html",
      "cta": "看一次驗收流程",
      "description": "比對規格與測試證據，追蹤修正前後的差異。",
      "decision": "先寫下能被推翻的驗收條件，再讓每次判讀留下可回看的證據。工程修正後，才有辦法區分問題真的消失了，還是測試換了題目。",
      "tryIt": "選擇一個會議室預約情境，對照規格與測試結果。修正後重跑相同條文，比較兩次差異。",
      "scope": "這是用範例資料重現的 AI 驗收流程。頁面只模擬檢查和修正，最終結論仍須由人確認。",
      "reading": "agent",
      "related": "review",
      "keywords": [
        "測試",
        "LLM",
        "規格",
        "測試案例"
      ]
    },
    {
      "id": "night",
      "cover": "covers/night.jpg",
      "caption": "雨夜裡的一把紅傘，揭開《晚班未讀》的序幕。",
      "name": "晚班未讀",
      "short": "晚班未讀",
      "category": "遊戲與學習",
      "status": "文字推理遊戲",
      "url": "https://last-shift-unread.cuteshrew2.chatgpt.site",
      "cta": "進入聊天室",
      "description": "向不同角色問話，把對話存成證物，再拿去對質。",
      "decision": "我想知道，當聊天紀錄可以成為下一輪提問的證據，玩家會不會開始留意一句話裡的時間和人名？",
      "tryIt": "進入遊戲後，先問一名角色當晚在哪裡。記下對話裡的時間，再向另一位角色求證。",
      "scope": "可試玩的文字推理原型。角色與事件均為虛構。",
      "reading": null,
      "related": "quest",
      "keywords": [
        "對話",
        "推理",
        "遊戲"
      ]
    },
    {
      "id": "quest",
      "cover": "covers/quest.jpg",
      "caption": "從起始村出發，選擇藍圖城、設計工坊或其他學習地區。",
      "name": "交付者之路",
      "short": "交付者之路",
      "category": "遊戲與學習",
      "status": "學習 RPG",
      "url": "https://delivery-quest-rpg.cuteshrew2.chatgpt.site/",
      "cta": "進入訪客試玩",
      "description": "把系統分析變成一張能探索、能練習的冒險地圖。",
      "decision": "我把課程畫成一張地圖，讓每次練習都有一個能帶走的成果。初版用分數決定能不能拿經驗值，試玩後我決定把投入和答題品質分開。",
      "tryIt": "從訪客試玩進入藍圖城，選「把『主管能審核』寫成可驗收的規格」，替沒有權限的人寫一條可觀察的結果。",
      "scope": "訪客可探索地圖和練習。作答獎勵是我個人試玩的設計紀錄。公開版支援的評閱方式以遊戲內說明為準。",
      "reading": "rpg",
      "related": "adventure",
      "keywords": [
        "自學",
        "RPG",
        "SA",
        "遊戲",
        "規格",
        "教材"
      ]
    },
    {
      "id": "intake",
      "cover": "covers/intake.jpg",
      "caption": "對照需求原文與 AI 初判，選擇承接小組或提出追問。",
      "name": "需求分流工作台",
      "short": "需求分流",
      "category": "交付工具",
      "status": "互動原型",
      "url": "demos/intake.html",
      "cta": "試著分流一筆需求",
      "description": "還缺什麼資訊？該找誰接手？試著分流一筆需求。",
      "decision": "我把提出者的原話和系統初判放在一起，讓承接人能核對推論。資訊不足時，先指出還缺哪個答案。",
      "tryIt": "挑一筆需求，帶入建議追問，確認分流後點連結，查看 PMO 儀表板裡的同一件案子。",
      "scope": "使用虛構的跨部門情境。分流結果只用於這個瀏覽器上的展示。",
      "reading": "prototype",
      "related": "pmo",
      "keywords": [
        "需求",
        "Intake",
        "PM",
        "流程"
      ]
    },
    {
      "id": "pmo",
      "cover": "covers/pmo.jpg",
      "caption": "從會議燈號看出哪個案件需要主管介入。",
      "name": "PMO 專案儀表板",
      "short": "PMO 儀表板",
      "category": "交付工具",
      "status": "互動原型",
      "url": "demos/pmo.html",
      "cta": "切換管理視角",
      "description": "切換追蹤、主管與會議視角，找出需要決策的案子。",
      "decision": "同一筆進度，追蹤者想找承辦人，主管想知道該拍板哪件事。我把兩個問題拆成不同畫面，沿用同一批案件。",
      "tryIt": "在追蹤視角選一件卡關的事，再切換成主管視角。看看哪些細節留下了，哪些被收起來。",
      "scope": "虛構資料。不同視角用來示範資訊層次，沒有真正的身分驗證。",
      "reading": "workbench",
      "related": "intake",
      "keywords": [
        "主管",
        "PM",
        "追蹤"
      ]
    },
    {
      "id": "desk",
      "cover": "covers/desk.jpg",
      "caption": "同一個畫面呈現兩件示範專案的進度與待確認項目。",
      "name": "專案工作台",
      "short": "專案工作台",
      "category": "交付工具",
      "status": "個人工具",
      "url": "https://hhhjustin.github.io/project-workbench/work/index.html",
      "cta": "打開工作台",
      "description": "從今天要追的任務，回頭找到當初的決策。",
      "decision": "剛開始做工具時，我常想把資訊全部放上去。連續用了一週，反而更在意早上打開後，能不能馬上找到今天該追的那一件事。",
      "tryIt": "打開「專案現場」裡的任一示範專案。從待確認的項目往回找，看看哪個決定卡住了進度。",
      "scope": "個人工作流程原型。請使用示範資料體驗，無須連結個人資料夾。",
      "reading": "workbench",
      "related": "pmo",
      "keywords": [
        "PM",
        "會議",
        "個人效率",
        "AI"
      ]
    },
    {
      "id": "split",
      "cover": "covers/split.jpg",
      "caption": "三位成員在群組裡核對餐費、付款人和分攤金額。",
      "name": "LINE 分帳小幫手",
      "short": "LINE 分帳",
      "category": "生活應用",
      "status": "對話式原型",
      "url": "demos/split.html",
      "cta": "試玩整月分帳",
      "description": "補記一筆停車費，看看月底誰該付給誰。",
      "decision": "我把補記放進整個月的對話裡，讓人看見一筆忘記登記的停車費，會怎麼影響月底每個人的餘額。",
      "tryIt": "跟著群組的時間走一遍，先查帳再補記，比較結清前後的差額。",
      "scope": "網頁模擬 LINE 群組，使用虛構帳目，不會傳送訊息或執行付款。",
      "reading": null,
      "related": "desk",
      "keywords": [
        "記帳",
        "Bot",
        "LINE"
      ]
    },
    {
      "id": "adventure",
      "cover": "covers/adventure.jpg",
      "caption": "在設計關卡檢查線框稿、UI 精稿和設計確認信。",
      "name": "專案冒險",
      "short": "專案冒險",
      "category": "遊戲與學習",
      "status": "遊戲化原型",
      "url": "https://hhhjustin.github.io/project-adventure/",
      "cta": "進入原型",
      "description": "如果專案是一張地圖，現在卡在哪一關？",
      "decision": "如果專案也有關卡，什麼才算過關？我把階段、工作項目和必要文件擺在一起，讓使用者可以探索下一步。",
      "tryIt": "點選「設計」關卡，對照線框稿、UI 精稿和設計確認信，找出哪份文件還沒送到。",
      "scope": "概念原型，尚未驗證遊戲化能提升工作效率。",
      "reading": "workbench",
      "related": "quest",
      "keywords": [
        "原型",
        "遊戲",
        "PM"
      ]
    }
  ],
  "notes": [
    {
      "id": "rpg",
      "date": "2026-12-16",
      "topic": "學習設計",
      "title": "交付者之路：怎麼讓自學變得有趣？我做了一個 RPG 給自己玩",
      "url": "https://vocus.cc/article/6b22532afd89780001b1e318",
      "project": "quest",
      "summary": "有一天我發現，自己設計的獎勵規則，讓我不太想打開下一堂課。"
    },
    {
      "id": "prototype",
      "date": "2026-12-15",
      "topic": "需求探索",
      "title": "怎麼確認客戶需求？我用 AI 原型跟客戶一起對流程",
      "url": "https://vocus.cc/article/6b20e1fefd89780001654a80",
      "project": "review",
      "summary": "畫面交給對方操作後，我最想聽的是他在哪一步說「等等」。"
    },
    {
      "id": "workbench",
      "date": "2026-11-15",
      "topic": "工具實作",
      "title": "【AI Agent 系列】實作自己的專案管理平台",
      "url": "https://vocus.cc/article/6af9a051fd8978000126e1c0",
      "project": "desk",
      "summary": "做第一版花了約三天。哪些功能值得留，是接下來那一週才看出來的。"
    },
    {
      "id": "agent",
      "date": "2026-11-08",
      "topic": "AI 工程",
      "title": "AI 說它「去查了」，到底是誰查的？Function Calling 怎麼運作",
      "url": "https://vocus.cc/article/6af0009ffd897800011c20ac",
      "project": "verify",
      "summary": "透過餐廳點餐，拆解模型提出工具請求後，應用程式還需要做什麼。"
    }
  ],
  "features": [
    {
      "project": "review",
      "tab": "交付審查",
      "title": "文件交了，就能驗收嗎？",
      "before": "設備借用的正常流程有測試，但規格沒寫取消後，其他人能不能立刻預約同一時段。",
      "after": "我把「收到交付」和「可以驗收」分開。證據少一項，就指出該補什麼，而不是替對方猜。",
      "proof": "先按「嘗試通過」，再按「要求補件」，看同一個缺口如何變成可測的驗收條件。",
      "tip": "以虛構案例示範我的做法",
      "reading": "prototype"
    },
    {
      "project": "desk",
      "tab": "工具實作",
      "title": "早上打開電腦，我先找哪一件事？",
      "before": "做專案工作台時，我先跟 AI 講清楚預算、資料放哪裡、會用哪些裝置。介面細節就讓它先提一版。",
      "after": "我保留整體進度，但加了一個只看待回覆項目的視角。每天打開時，可以先找到該追的人。",
      "proof": "雛形約三天完成，我實際用了約一週檢查順不順手。在右側切換兩個視角，就能比較同一組任務會先看到什麼。",
      "tip": "時間來自個人實作紀錄",
      "reading": "workbench"
    },
    {
      "project": "quest",
      "tab": "試玩與修正",
      "title": "我差點被自己的遊戲勸退。",
      "before": "第一版的學習 RPG 要答到一定分數才有經驗值。有次我花了時間寫完題目，卻什麼都沒拿到，連下一堂都懶得開。",
      "after": "我把投入和答題品質分開。只要有作答就累積經驗，答得不完整的地方則留下回饋。",
      "proof": "用同一組答對兩題的結果切換兩版規則，對照有沒有記下進度，以及下一次該練什麼。這是個人試玩的設計比較。",
      "tip": "個人試玩筆記，示意互動呈現設計變化",
      "reading": "rpg"
    }
  ]
};
