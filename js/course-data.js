/* ==========================================================================
   InfoGraph Master - 繁體中文課程內容與題庫資料 (course-data.js)
   專為高中生設計之資訊圖表視覺化設計教學單元
   ========================================================================== */

const CourseData = {
  // 四大課程單元
  modules: [
    {
      id: "mod-1",
      title: "單元一：什麼是資訊圖表？",
      subtitle: "數據 (Data) + 故事 (Story) + 設計 (Design)",
      icon: "💡",
      summary: "探索資訊圖表（Infographics）的核心精神，學習如何將生硬大數據轉化為一目瞭然的視覺藝術。",
      chapters: [
        {
          id: "ch-1-1",
          title: "1.1 資訊圖表的黃金三角公式",
          content: `
            <h3>資訊圖表 (Infographics) 的核心定義</h3>
            <p>在數位資訊爆炸的時代，人們每天接收海量訊息。「資訊圖表」是 <strong>Information (資訊) + Graphics (圖形)</strong> 的結合，透過視覺化手法讓複雜資訊變得「快速易讀、吸引眼球、記憶深刻」。</p>
            
            <div class="card my-3" style="background: var(--primary-light); border-left: 5px solid var(--primary-color);">
              <h4>🎯 資訊圖表的黃金三大要素：</h4>
              <ul>
                <li><strong>1. 數據與事實 (Data)</strong>：精準、可靠且經過去蕪存菁的資料來源。</li>
                <li><strong>2. 故事脈絡 (Story)</strong>：明確的主題焦點與有邏輯的論述動線。</li>
                <li><strong>3. 視覺設計 (Design)</strong>：和諧的配色、合適的圖表類型與清晰的文字階層。</li>
              </ul>
            </div>

            <h3>對比體驗：純文字 vs 資訊圖表</h3>
            <div class="comparison-box">
              <div class="compare-card compare-bad">
                <h4 style="color: #991B1B;">❌ 傳統純文字排版 (密密麻麻)</h4>
                <p style="font-size: 0.9em; color: #7F1D1D;">根據衛生福利部調查，我國高中生平均每日睡眠時間為6.2小時。其中有高達78.5%的高中生表示經常感到睡眠不足，主要原因包含課業壓力佔45%、使用智慧型手機與社群媒體佔35%、社團與補習活動佔20%...</p>
              </div>
              <div class="compare-card compare-good">
                <h4 style="color: #065F46;">✅ 視覺化資訊圖表手法</h4>
                <div style="text-align: center; padding: 0.5rem; background: #FFFFFF; border-radius: 8px;">
                  <span style="font-size: 2rem; font-weight: 800; color: #4F46E5;">6.2 小時</span>
                  <p style="margin: 0; font-weight: bold; color: #475569;">高中生平均每日睡眠</p>
                  <div style="margin-top: 8px; font-size: 0.85em; display: flex; justify-content: space-around; background: #ECFEFF; padding: 6px; border-radius: 6px;">
                    <span>📚 課業壓力 45%</span>
                    <span>📱 手機社群 35%</span>
                    <span>🎸 補習社團 20%</span>
                  </div>
                </div>
              </div>
            </div>
            <p><strong>高中生小撇步：</strong>當你在製作報告或簡報時，先試著將大段文字中的「核心數字」與「關鍵關鍵字」抓出來，這是視覺化的第一步！</p>
          `
        },
        {
          id: "ch-1-2",
          title: "1.2 為什麼大腦喜歡視覺化資訊？",
          content: `
            <h3>大腦處理視覺資訊的魔法真相</h3>
            <p>大腦處理圖像的速度比處理純文字快上 <strong>60,000 倍</strong>！視覺訊息能直接刺激人類的直覺感知與情感記憶。</p>
            <ul>
              <li><strong>視覺停駐率</strong>：純文字閱讀一週後大腦僅保留 10% 記憶；搭配圖片與視覺圖表後記憶保留率提升至 <strong>65%</strong>。</li>
              <li><strong>降噪解密</strong>：圖形符號（Icon）能快速取代冗長的說明文字，大幅降低大腦的認知負荷 (Cognitive Load)。</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "mod-2",
      title: "單元二：五大經典圖表類型與選用策略",
      subtitle: "選擇正確的圖表，讓數據自己會說話",
      icon: "📊",
      summary: "深入學習統計圖、流程圖、階層圖、地理地圖與對比圖的適用情境與設計禁忌。",
      chapters: [
        {
          id: "ch-2-1",
          title: "2.1 五大圖表家族介紹",
          content: `
            <h3>圖表選用決策樹</h3>
            <p>選擇錯誤的圖表類型會導致讀者誤解數據。常見的五大資訊圖表類型包含：</p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin: 1.5rem 0;">
              <div class="card" style="border-top: 4px solid var(--primary-color);">
                <h4>1. 統計比較圖 (Statistical)</h4>
                <p style="font-size: 0.9em;">長條圖 (Bar)、折線圖 (Line)、圓餅圖 (Pie)。用於展示數量差異與時間趨勢。</p>
              </div>
              <div class="card" style="border-top: 4px solid var(--secondary-color);">
                <h4>2. 流程步驟圖 (Process)</h4>
                <p style="font-size: 0.9em;">時間軸 (Timeline)、步驟流程 (Step Flow)。展示事情的先後順序與演變歷史。</p>
              </div>
              <div class="card" style="border-top: 4px solid var(--accent-amber);">
                <h4>3. 結構階層圖 (Hierarchy)</h4>
                <p style="font-size: 0.9em;">金字塔圖、組織結構圖、心智關聯圖。說明主從關係與比例組成。</p>
              </div>
              <div class="card" style="border-top: 4px solid var(--accent-pink);">
                <h4>4. 資訊對比圖 (Comparison)</h4>
                <p style="font-size: 0.9em;">二分對照表、優缺點表格。清楚呈現兩者或多者的優劣比較。</p>
              </div>
            </div>
            
            <div class="card" style="background: #FEF3C7; border: 1px solid #F59E0B; margin-top: 1rem;">
              <strong style="color: #B45309;">⚠️ 避坑提醒：圓餅圖的扇形數量不要超過 5 個！</strong>
              <p style="font-size: 0.9em; margin: 0; color: #78350F;">當分類項目過多時，圓餅圖會變得難以辨識切片大小，此時改用「橫向長條圖」會更清楚。</p>
            </div>
          `
        }
      ]
    },
    {
      id: "mod-3",
      title: "單元三：色彩與字型視覺魔法",
      subtitle: "60-30-10 配色原則與字型階層建立",
      icon: "🎨",
      summary: "掌握色彩心理學、對比度檢測以及打造專業視覺層次的標題字體配搭技巧。",
      chapters: [
        {
          id: "ch-3-1",
          title: "3.1 配色的 60-30-10 黃金法則",
          content: `
            <h3>打造專業色調的秘密公式</h3>
            <p>設計資訊圖表時，最忌諱五顏六色花花綠綠。遵循 <strong>60-30-10 配色法則</strong> 能創造極佳的視覺和諧度：</p>
            
            <div style="display: flex; height: 48px; border-radius: 12px; overflow: hidden; margin: 1.5rem 0; box-shadow: var(--shadow-md);">
              <div style="width: 60%; background: #F8FAFC; color: #1E293B; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 1px solid #CBD5E1;">主背景色 60%</div>
              <div style="width: 30%; background: #4F46E5; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: bold;">次要品牌色 30%</div>
              <div style="width: 10%; background: #EC4899; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.85em;">強調色 10%</div>
            </div>

            <ul>
              <li><strong>主背景色 (60%)</strong>：通常為淺灰、米白或極深色，占畫面最大面積。</li>
              <li><strong>次要色 (30%)</strong>：用於圖表本體、標題列與視覺卡片。</li>
              <li><strong>強調色 (10%)</strong>：使用高飽和度的顏色（如亮粉、亮橙），專門標示核心數據或關鍵結論。</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "mod-4",
      title: "单元四：視覺動線與版面佈局",
      subtitle: "Z型/F型視線引導與留白藝術",
      icon: "📐",
      summary: "引導讀者眼球自然流動，學習親密性原則、對齊與符號簡化的排版技巧。",
      chapters: [
        {
          id: "ch-4-1",
          title: "4.1 視覺動線引導 (Visual Flow)",
          content: `
            <h3>人們如何閱讀圖表？</h3>
            <p>人的視線流動有其自然習慣：</p>
            <ul>
              <li><strong>Z 字型閱讀法</strong>：適用於圖文並茂的單頁展示，視線由左上 ➔ 右上 ➔ 左下 ➔ 右下。</li>
              <li><strong>F 字型閱讀法</strong>：適用於文字較多的段落文章，優先掃視左側重點。</li>
              <li><strong>中心放射法</strong>：核心主題放置中央大圓，子項目環繞周圍。</li>
            </ul>
          `
        }
      ]
    }
  ],

  // 線上測驗題庫 (高中生難度最適中)
  quizQuestions: [
    {
      id: "q1",
      question: "資訊圖表 (Infographic) 的黃金三大要素不包含下列哪一項？",
      options: ["數據與事實 (Data)", "故事脈絡 (Story)", "複雜高深的程式碼 (Code)", "視覺設計 (Design)"],
      answerIndex: 2,
      explanation: "資訊圖表的三大核心是：數據 (Data)、故事 (Story) 與設計 (Design)，並不需要複雜的程式碼。"
    },
    {
      id: "q2",
      question: "當你需要呈現「高中三年各學期成績的演變趨勢」時，最適合採用哪種圖表類型？",
      options: ["圓餅圖 (Pie Chart)", "折線圖 (Line Chart)", "金字塔圖 (Pyramid)", "地理地圖 (Map)"],
      answerIndex: 1,
      explanation: "折線圖最適合作為觀察數據隨時間變化的「連續性趨勢」。"
    },
    {
      id: "q3",
      question: "專業資訊圖表設計常用的「60-30-10 配色定律」，其中的 10% 代表什麼顏色？",
      options: ["主背景色", "次要結構色", "強調與關鍵焦點色", "透明色"],
      answerIndex: 2,
      explanation: "10% 為強調色（Accent Color），用高飽和度色彩吸引視線至最重要數據。"
    },
    {
      id: "q4",
      question: "為什麼設計資訊圖表時，圓餅圖的切片建議不要超過 5 個項目？",
      options: ["瀏覽器會卡頓", "過多切片會讓比例差異難以辨識", "圓餅圖無法顯示大於100的數值", "設計軟體不支援"],
      answerIndex: 1,
      explanation: "當圓餅圖切片過多時，細微切片的角度與面積極難比較，此時改用橫向長條圖更清晰。"
    },
    {
      id: "q5",
      question: "在視覺排版中，「親密性原則 (Proximity)」指的是什麼？",
      options: [
        "將相關聯的文字與圖像靠近擺放，無關的保持距離",
        "所有字型大小必須完全一致",
        "顏色越鮮豔越好",
        "強迫所有元件擠在中間"
      ],
      answerIndex: 0,
      explanation: "親密性原則即為將內容邏輯相關的元素聚攏在一起，讓讀者直覺理解訊息群組。"
    }
  ]
};
