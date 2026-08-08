/* ==========================================================================
   InfoGraph Master - Word (.docx) 文件導出引擎 (word-export.js)
   將課程教材與學習歷程無縫轉譯匯出為微軟 Word 講義文件
   ========================================================================== */

const WordExporter = (function () {
  // 生成相容 Word 的完整 HTML DOM 結構
  function generateWordHTML(profile) {
    const today = new Date().toLocaleDateString('zh-TW');

    let modulesHTML = "";
    CourseData.modules.forEach(mod => {
      modulesHTML += `
        <h2 style="color: #4F46E5; border-bottom: 2px solid #818CF8; padding-bottom: 5px; margin-top: 25px;">${mod.title}</h2>
        <p style="font-size: 11pt; color: #475569; font-style: italic;">${mod.subtitle}</p>
        <p><strong>單元摘要：</strong>${mod.summary}</p>
      `;

      mod.chapters.forEach(ch => {
        modulesHTML += `
          <h3 style="color: #0E7490; margin-top: 15px;">${ch.title}</h3>
          <div style="background-color: #F8FAFC; padding: 12px; border-left: 4px solid #06B6D4; margin: 10px 0;">
            ${ch.content}
          </div>
        `;
      });
    });

    let quizHTML = "<h2>📚 全套隨堂測驗與觀念解析題庫</h2><ol>";
    CourseData.quizQuestions.forEach(q => {
      quizHTML += `
        <li style="margin-bottom: 12px;">
          <strong>${q.question}</strong><br/>
          選項：${q.options.join(" / ")}<br/>
          <span style="color: #059669;">【正確答案】：${q.options[q.answerIndex]}</span><br/>
          <span style="color: #64748B;">【觀念解析】：${q.explanation}</span>
        </li>
      `;
    });
    quizHTML += "</ol>";

    let profileHTML = `
      <h2 style="color: #EC4899; border-bottom: 2px solid #F472B6; padding-bottom: 5px; margin-top: 30px;">🎓 個人學習歷程摘要報告</h2>
      <table border="1" cellspacing="0" cellpadding="8" style="width: 100%; border-collapse: collapse; border-color: #CBD5E1;">
        <tr style="background-color: #EEF2FF;">
          <th>學員姓名</th>
          <th>起始日期</th>
          <th>完成章節數</th>
          <th>演練次數</th>
          <th>累積學習時間</th>
        </tr>
        <tr style="text-align: center;">
          <td>${profile.studentName || '高中自學者'}</td>
          <td>${profile.startedAt}</td>
          <td>${profile.completedChapters.length} / 4 章節</td>
          <td>${profile.workshopCount} 次</td>
          <td>${profile.studyTimeMinutes} 分鐘</td>
        </tr>
      </table>
    `;

    // 構建完整 Mhtml / Html 標頭檔
    return `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>資訊圖表視覺化設計 - 完整教學講義</title>
        <style>
          body { font-family: 'Microsoft JhengHei', 'Noto Sans TC', sans-serif; font-size: 12pt; line-height: 1.6; color: #1E293B; }
          h1 { font-size: 22pt; text-align: center; color: #4F46E5; }
          h2 { font-size: 16pt; }
          h3 { font-size: 14pt; }
          .header-box { text-align: center; padding: 20px; background: #EEF2FF; margin-bottom: 30px; }
        </style>
      </head>
      <body>
        <div class="header-box">
          <h1>🎨 資訊圖表視覺化設計 - 完整教學講義與學習歷程</h1>
          <p>高中視覺化互動教學網站備課講義 | 匯出日期：${today}</p>
        </div>

        ${profileHTML}
        <hr style="margin: 30px 0; border: 0; border-top: 1px solid #E2E8F0;" />

        <h2>📖 課程完整單元教材內容</h2>
        ${modulesHTML}

        <hr style="margin: 30px 0; border: 0; border-top: 1px solid #E2E8F0;" />
        ${quizHTML}

        <div style="margin-top: 40px; text-align: center; font-size: 10pt; color: #94A3B8;">
          <p>本文件由 InfoGraph Master 資訊圖表教學網自動生成匯出</p>
        </div>
      </body>
      </html>
    `;
  }

  return {
    // 匯出 Word 檔案
    exportToWord() {
      const profile = LearningStorage.getProfile();
      const htmlContent = generateWordHTML(profile);
      
      // 使用 Blob 保存為 .doc / .docx 相容檔案
      const blob = new Blob(['\ufeff' + htmlContent], {
        type: 'application/msword;charset=utf-8'
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `資訊圖表視覺化設計_完整講義與學習歷程_${new Date().toISOString().slice(0,10)}.doc`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // 音效提醒
      SoundSystem.playCorrect();
    }
  };
})();
