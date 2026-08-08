/* ==========================================================================
   InfoGraph Master - 學習歷程與 LocalStorage 管理模組 (storage.js)
   ========================================================================== */

const LearningStorage = (function () {
  const STORAGE_KEY = "infograph_master_student_profile_v1";

  // 預設學生學習歷程 Initial State
  const defaultProfile = {
    studentName: "高中自學者",
    startedAt: new Date().toLocaleDateString('zh-TW'),
    lastActive: new Date().toLocaleDateString('zh-TW'),
    completedChapters: [],      // 已閱讀的章節 ID 列表
    quizScores: [],             // 歷次測驗分數列表 { score, total, date, grade }
    workshopCount: 0,           // DIY 練習演練次數
    unlockedBadges: ["b1"],     // 已解鎖徽章 ID (預設送出 b1 新手探索者)
    studyTimeMinutes: 5         // 累積學習分鐘數
  };

  // 取得學習紀錄
  function getProfile() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return defaultProfile;
      return { ...defaultProfile, ...JSON.parse(data) };
    } catch (e) {
      console.warn("Error reading LocalStorage:", e);
      return defaultProfile;
    }
  }

  // 儲存學習紀錄
  function saveProfile(profile) {
    try {
      profile.lastActive = new Date().toLocaleDateString('zh-TW');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {
      console.warn("Error writing LocalStorage:", e);
    }
  }

  return {
    getProfile,

    // 紀錄章節完成
    markChapterComplete(chapterId) {
      const profile = getProfile();
      if (!profile.completedChapters.includes(chapterId)) {
        profile.completedChapters.push(chapterId);
        // 檢查解鎖徽章
        if (profile.completedChapters.length >= 4 && !profile.unlockedBadges.includes("b2")) {
          profile.unlockedBadges.push("b2"); // 大師學徒徽章
        }
        saveProfile(profile);
      }
    },

    // 紀錄測驗結果
    recordQuizResult(score, total, grade) {
      const profile = getProfile();
      profile.quizScores.push({
        score,
        total,
        grade,
        date: new Date().toLocaleString('zh-TW')
      });

      // 最高分或 S 級解鎖滿分徽章
      if (grade === 'S' && !profile.unlockedBadges.includes("b3")) {
        profile.unlockedBadges.push("b3"); // 視覺化學霸徽章
      }

      saveProfile(profile);
    },

    // 紀錄 DIY 演練
    incrementWorkshop() {
      const profile = getProfile();
      profile.workshopCount += 1;
      if (profile.workshopCount >= 3 && !profile.unlockedBadges.includes("b4")) {
        profile.unlockedBadges.push("b4"); // 創作出神入化徽章
      }
      saveProfile(profile);
    },

    // 增加學習分鐘數
    addStudyTime(mins = 1) {
      const profile = getProfile();
      profile.studyTimeMinutes += mins;
      saveProfile(profile);
    },

    // 設定學生姓名
    setStudentName(name) {
      const profile = getProfile();
      profile.studentName = name || "高中自學者";
      saveProfile(profile);
    },

    // 下載學習歷程檔案 (JSON 格式)
    downloadJSON() {
      const profile = getProfile();
      const jsonStr = JSON.stringify(profile, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement("a");
      a.href = url;
      a.download = `資訊圖表學習歷程_${profile.studentName}_${new Date().toISOString().slice(0,10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    // 重設歷程
    resetProfile() {
      saveProfile(defaultProfile);
      return defaultProfile;
    }
  };
})();
