# P12S V1.0.19

移除點名情境與最後分攤選單；新情境從既有144種教學情境隨機抽取，AC/BD 隨機；重試保留原情境與分支。其他機制不變。

# P12S V1.0.17

中央配對：TH 先走，DD 後走；一風一火、尚未配對。先同 TH/DD 類別，再同 MT/ST 組，最後依方向（MT D→C→B→A；ST A→B→C→D）。保留初始一 TH 一 DD、第二次火 AC/BD 限制。144 種教學情境，非完整遊戲題庫。

# P12S V1.0.16

同 MT/ST 組優先（允許 TH 與 DPS 互配），其次同類職能，最後依方向；TH 先走。預備火維持一名 TH 與一名 DPS，16 種初始點名對皆有情境。保留第二次火 AC/BD 及 1TH+1D 限制，136 種教學情境，非完整遊戲題庫。

# P12S 熱質學Ⅰ V1.0.15

中央配對：TH 先、DPS 後；相反 Buff 且尚未配對；坦補／輸出同類職能優先，在該候選範圍依方向列出位置並優先同 MT/ST 組，無同組才跨組；同級依 MT D→C→B→A、ST A→B→C→D。原圖案例與回報案例均列入測試。保留 AC/BD 及第二次火點名限制、144 種教學情境。NPC 仍預先計算。

# P12S 熱質學Ⅰ V1.0.14

中央配對：TH 先、DPS 後；先找未占用且相反 Buff 的同類職能（坦補對坦補、DPS 對 DPS），無符合者才跨類；同一優先級內依 MT D→C→B→A、ST A→B→C→D。初始職能分流不變。保留第二次火點名及 AC/BD 教學題庫限制。原始 MT/D2 固定案例仍有 D3/D4 與圖解差異。

部署：將 index.html、style.css、config.js、engine.js、game.js 上傳 GitHub Pages 根目錄，或直接開啟 standalone.html。執行 node test.js 測試。

# P12S 熱質學Ⅰ V1.0.13

中央配對：TH 先、DPS 後，各依 MT 組 D→C→B→A、ST 組 A→B→C→D，找第一個未占用且相反 Buff 的位置。取消 V1.0.12 強制 TH A/D、DPS B/C 的限制。不回溯，不按配對者組別優先。

保留既有第二次火點名 1TH+1D 且 AC/BD 均須合法的教學題庫限制；96 初始組合、192 分支。不是官方完整題庫。原圖固定案例恢復 MT/D2 預備火、D1/H2 風；按方向規則 D3→B、D4→A，仍與原圖不同。

回報圖推定 ST/D3 預備火、H1/D2 風：D2→A 配 D4；若依圖中 H1→C、H2→D 為已占位，D1→B、D2→A。現行完整方向規則則 H1→C、H2→B、D1→D、D2→A，H2 的優先規則尚待確認。NPC 仍預先計算，不因玩家走位改變路線。

其餘地圖、顯示、操作、NPC 延遲、時間軸及教學估值不變。執行 node test.js 測試。單檔可直接開啟；部署請覆蓋 index.html、style.css、config.js、engine.js、game.js。


V1.0.19：移除畫面中央 WASD 觸控按鈕；PLAYER STATUS 與 RESULT / EVENT LOG 從右欄移至主場地下方。
