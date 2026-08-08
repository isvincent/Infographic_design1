/* ==========================================================================
   InfoGraph Master - 主程式控制器 (app.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 全域變數
  let currentFontScale = 1;

  // 1. 初始化頁籤切換 (Navbar Navigation)
  const navLinks = document.querySelectorAll(".nav-link");
  const tabContents = document.querySelectorAll(".tab-content");

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const targetTab = link.getAttribute("data-tab");
      if (!targetTab) return;

      SoundSystem.playTabSwitch();

      // 切換 Active 狀態
      navLinks.forEach(n => n.classList.remove("active"));
      link.classList.add("active");

      tabContents.forEach(content => {
        if (content.id === targetTab) {
          content.classList.remove("hidden");
        } else {
          content.classList.add("hidden");
        }
      });

      // 如果切換到 DIY 演練區，重新繪製 Canvas
      if (targetTab === "tab-workshop") {
        updateStudioChart();
      } else if (targetTab === "tab-portfolio") {
        renderPortfolioDashboard();
      }
    });
  });

  // 2. 字體大小動態調節功能 (字體大於18px，不要太小之限制)
  const fontToggleBtn = document.getElementById("btn-font-toggle");
  if (fontToggleBtn) {
    fontToggleBtn.addEventListener("click", () => {
      SoundSystem.playClick();
      currentFontScale = currentFontScale === 1 ? 1.18 : (currentFontScale === 1.18 ? 1.35 : 1);
      document.documentElement.style.setProperty("--font-scale", currentFontScale);
      
      const scaleText = currentFontScale === 1 ? "標準" : (currentFontScale === 1.18 ? "放大" : "特大");
      fontToggleBtn.title = `當前字體：${scaleText}`;
    });
  }

  // 3. 音效切換按鈕
  const soundToggleBtn = document.getElementById("btn-sound-toggle");
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      const muted = SoundSystem.toggleMute();
      soundToggleBtn.classList.toggle("active", !muted);
      soundToggleBtn.innerHTML = muted ? "🔇" : "🔊";
      if (!muted) SoundSystem.playClick();
    });
  }

  // 4. 一鍵下載 Word (.docx) 按鈕
  const wordExportBtn = document.getElementById("btn-word-export");
  if (wordExportBtn) {
    wordExportBtn.addEventListener("click", () => {
      WordExporter.exportToWord();
    });
  }

  // 5. 初始化章節教學瀏覽器 (Course Viewer)
  initCourseViewer();

  // 6. 初始化 DIY 資訊圖表 Studio
  initInfographicStudio();

  // 7. 初始化線上測驗
  initQuizUI();

  // 8. 學習歷程初始化
  renderPortfolioDashboard();

  // 9. 學習時間定時器 (每分鐘紀錄一次)
  setInterval(() => {
    LearningStorage.addStudyTime(1);
  }, 60000);
});

/* ==========================================================================
   章節教學瀏覽器邏輯
   ========================================================================== */
function initCourseViewer() {
  const chapterMenuList = document.getElementById("chapter-menu-list");
  const contentDisplay = document.getElementById("course-content-display");

  if (!chapterMenuList || !contentDisplay) return;

  // 構建導覽選單
  let menuHTML = "";
  CourseData.modules.forEach((mod, modIdx) => {
    menuHTML += `<div style="font-weight: bold; padding: 0.5rem 0.75rem; color: var(--primary-color); font-size: 0.9em; margin-top: 0.5rem;">${mod.title}</div>`;
    mod.chapters.forEach(ch => {
      menuHTML += `
        <button class="chapter-btn" data-ch-id="${ch.id}" data-mod-idx="${modIdx}">
          <span>📄 ${ch.title}</span>
        </button>
      `;
    });
  });
  chapterMenuList.innerHTML = menuHTML;

  // 綁定點擊章節事件
  const chapterBtns = chapterMenuList.querySelectorAll(".chapter-btn");
  chapterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const chId = btn.getAttribute("data-ch-id");
      const modIdx = btn.getAttribute("data-mod-idx");
      
      chapterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // 搜尋章節內容
      const mod = CourseData.modules[modIdx];
      const ch = mod.chapters.find(c => c.id === chId);

      if (ch) {
        contentDisplay.innerHTML = `
          <div class="badge badge-primary mb-2">${mod.title}</div>
          <h2>${ch.title}</h2>
          <hr style="margin: 1rem 0; border: none; border-top: 1px solid var(--border-color);" />
          <div class="chapter-body">${ch.content}</div>
        `;
        
        // 紀錄章節閱讀學習歷程
        LearningStorage.markChapterComplete(ch.id);
        SoundSystem.playClick();
      }
    });
  });

  // 預設點擊第一個章節
  if (chapterBtns.length > 0) {
    chapterBtns[0].click();
  }
}

/* ==========================================================================
   DIY 資訊圖表 Studio 邏輯
   ========================================================================== */
function initInfographicStudio() {
  InfographicMaker.init("studio-canvas");

  const titleInput = document.getElementById("studio-title");
  const typeSelect = document.getElementById("studio-type");
  const themeSelect = document.getElementById("studio-theme");
  const labelsInput = document.getElementById("studio-labels");
  const valuesInput = document.getElementById("studio-values");
  const downloadBtn = document.getElementById("studio-download-btn");

  if (!titleInput) return;

  const inputs = [titleInput, typeSelect, themeSelect, labelsInput, valuesInput];
  inputs.forEach(input => {
    if (input) {
      input.addEventListener("input", updateStudioChart);
      input.addEventListener("change", updateStudioChart);
    }
  });

  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      InfographicMaker.downloadPNG("高中資訊圖表_實作作品.png");
      LearningStorage.incrementWorkshop();
      SoundSystem.playCorrect();
      alert("🎉 恭喜！你的資訊圖表作品已成功匯出圖片，並記錄至學習歷程！");
    });
  }

  // 預設渲染一次
  updateStudioChart();
}

function updateStudioChart() {
  const title = document.getElementById("studio-title")?.value || "高中生社團參與度調查";
  const chartType = document.getElementById("studio-type")?.value || "bar";
  const colorTheme = document.getElementById("studio-theme")?.value || "indigo";
  
  const labelsRaw = document.getElementById("studio-labels")?.value || "熱舞社,吉他社,熱音社,康輔社";
  const valuesRaw = document.getElementById("studio-values")?.value || "45,38,29,52";

  const labels = labelsRaw.split(",").map(s => s.trim());
  const values = valuesRaw.split(",").map(s => parseFloat(s.trim()) || 0);

  InfographicMaker.render({
    title,
    chartType,
    colorTheme,
    labels,
    values
  });
}

/* ==========================================================================
   線上測驗 UI 邏輯
   ========================================================================== */
function initQuizUI() {
  QuizSystem.init(CourseData.quizQuestions);

  const container = document.getElementById("quiz-card-content");
  if (!container) return;

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const container = document.getElementById("quiz-card-content");
  if (!container) return;

  const current = QuizSystem.getCurrentQuestion();
  const q = current.data;
  const isSubmitted = QuizSystem.isSubmitted();

  let optionsHTML = "";
  q.options.forEach((opt, idx) => {
    let optionClass = "quiz-option-btn";
    if (current.userSelected === idx) optionClass += " selected";
    
    if (isSubmitted) {
      if (idx === q.answerIndex) optionClass += " correct";
      else if (current.userSelected === idx) optionClass += " wrong";
    }

    optionsHTML += `
      <button class="${optionClass}" onclick="handleQuizSelect(${idx})">
        <span>${String.fromCharCode(65 + idx)}. ${opt}</span>
        ${current.userSelected === idx ? '<span>✓</span>' : ''}
      </button>
    `;
  });

  let navigationHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 2rem;">
      <button class="btn btn-outline" onclick="handleQuizNav(-1)" ${current.index === 0 ? 'disabled' : ''}>← 上一題</button>
      <span>第 ${current.index + 1} / ${current.total} 題</span>
      ${current.index === current.total - 1 && !isSubmitted
        ? `<button class="btn btn-accent" onclick="handleQuizSubmit()">提交答案 🚀</button>`
        : `<button class="btn btn-primary" onclick="handleQuizNav(1)" ${current.index === current.total - 1 ? 'disabled' : ''}>下一題 →</button>`
      }
    </div>
  `;

  container.innerHTML = `
    <div class="badge badge-purple mb-2">隨堂測驗小考</div>
    <h3 style="margin-bottom: 1.25rem;">${current.index + 1}. ${q.question}</h3>
    <div class="quiz-option-list">${optionsHTML}</div>
    ${navigationHTML}
  `;
}

function handleQuizSelect(optIdx) {
  QuizSystem.selectAnswer(optIdx);
  renderQuizQuestion();
}

function handleQuizNav(dir) {
  const current = QuizSystem.getCurrentQuestion();
  QuizSystem.goToQuestion(current.index + dir);
  renderQuizQuestion();
}

function handleQuizSubmit() {
  const result = QuizSystem.submitQuiz();
  const container = document.getElementById("quiz-card-content");
  
  let gradeBadgeClass = result.grade === 'S' ? 'badge-success' : 'badge-primary';

  container.innerHTML = `
    <div class="text-center">
      <div style="font-size: 64px;">🏆</div>
      <h2>測驗完成！你的得分：<span style="color: var(--primary-color);">${result.score}</span> 分</h2>
      <div class="badge ${gradeBadgeClass}" style="font-size: 1.2rem; padding: 0.5rem 1.5rem; margin: 1rem 0;">
        評定等級：${result.grade} 級
      </div>
      <p style="color: var(--text-muted);">測驗紀錄已儲存至您的「學習歷程紀錄」中。</p>
      
      <div style="margin-top: 2rem; display: flex; justify-content: center; gap: 1rem;">
        <button class="btn btn-primary" onclick="initQuizUI()">🔄 重新測驗</button>
        <button class="btn btn-secondary" onclick="document.querySelector('[data-tab=tab-portfolio]').click()">🎓 查看學習歷程</button>
      </div>
    </div>
  `;

  renderPortfolioDashboard();
}

/* ==========================================================================
   學習歷程儀表板渲染 (Portfolio Dashboard)
   ========================================================================== */
function renderPortfolioDashboard() {
  const profile = LearningStorage.getProfile();
  
  const nameEl = document.getElementById("portfolio-student-name");
  const chCountEl = document.getElementById("portfolio-ch-count");
  const workshopEl = document.getElementById("portfolio-workshop-count");
  const quizAvgEl = document.getElementById("portfolio-quiz-avg");
  const timeEl = document.getElementById("portfolio-study-time");
  const badgeContainer = document.getElementById("portfolio-badges");
  const downloadJsonBtn = document.getElementById("portfolio-download-json-btn");

  if (nameEl) nameEl.value = profile.studentName;
  if (chCountEl) chCountEl.textContent = `${profile.completedChapters.length} / 4`;
  if (workshopEl) workshopEl.textContent = `${profile.workshopCount} 次`;
  if (timeEl) timeEl.textContent = `${profile.studyTimeMinutes} 分鐘`;

  // 計算平均分
  if (quizAvgEl) {
    if (profile.quizScores.length > 0) {
      const sum = profile.quizScores.reduce((acc, curr) => acc + curr.score, 0);
      const avg = Math.round(sum / profile.quizScores.length);
      quizAvgEl.textContent = `${avg} 分 (${profile.quizScores.length} 次)`;
    } else {
      quizAvgEl.textContent = "尚未測驗";
    }
  }

  // 渲染徽章
  if (badgeContainer) {
    const allBadges = [
      { id: "b1", icon: "🌱", name: "初入學堂", desc: "開啟資訊圖表學習網" },
      { id: "b2", icon: "📖", name: "章節大師", desc: "完成全部4個單元研讀" },
      { id: "b3", icon: "🌟", name: "視覺化學霸", desc: "線上測驗獲得 S 級高分" },
      { id: "b4", icon: "🎨", name: "創意設計師", desc: "完成 3 次以上 DIY 演練" }
    ];

    badgeContainer.innerHTML = allBadges.map(b => {
      const isUnlocked = profile.unlockedBadges.includes(b.id);
      return `
        <div class="badge-item ${isUnlocked ? '' : 'locked'}">
          <div class="badge-icon">${b.icon}</div>
          <div style="font-weight: bold; font-size: 0.9em;">${b.name}</div>
          <div style="font-size: 0.75em; color: var(--text-muted);">${b.desc}</div>
        </div>
      `;
    }).join("");
  }

  // 學生姓名變更
  if (nameEl) {
    nameEl.onchange = (e) => {
      LearningStorage.setStudentName(e.target.value);
    };
  }

  // 下載 JSON 按鈕
  if (downloadJsonBtn) {
    downloadJsonBtn.onclick = () => {
      LearningStorage.downloadJSON();
      SoundSystem.playCorrect();
    };
  }
}
