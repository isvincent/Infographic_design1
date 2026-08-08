/* ==========================================================================
   InfoGraph Master - 線上測驗控制與計分模組 (quiz.js)
   ========================================================================== */

const QuizSystem = (function () {
  let currentQuestionIndex = 0;
  let userAnswers = [];
  let isSubmitted = false;
  let questions = [];

  // 初始化測驗
  function init(questionList) {
    questions = questionList || [];
    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);
    isSubmitted = false;
  }

  // 取得當前題目
  function getCurrentQuestion() {
    return {
      index: currentQuestionIndex,
      total: questions.length,
      data: questions[currentQuestionIndex],
      userSelected: userAnswers[currentQuestionIndex]
    };
  }

  // 選擇答案
  function selectAnswer(optionIndex) {
    if (isSubmitted) return;
    userAnswers[currentQuestionIndex] = optionIndex;
    SoundSystem.playClick();
  }

  // 切換題目
  function goToQuestion(index) {
    if (index >= 0 && index < questions.length) {
      currentQuestionIndex = index;
      SoundSystem.playClick();
      return getCurrentQuestion();
    }
    return null;
  }

  // 計算並提交測驗
  function submitQuiz() {
    isSubmitted = true;
    let score = 0;

    questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.answerIndex) {
        score += 20; // 每題20分，滿分100
      }
    });

    // 評定等級
    let grade = "C";
    if (score >= 90) grade = "S";
    else if (score >= 80) grade = "A";
    else if (score >= 60) grade = "B";

    // 播報音效
    if (score >= 80) {
      SoundSystem.playCorrect();
      setTimeout(() => SoundSystem.playFanfare(), 300);
    } else {
      SoundSystem.playWrong();
    }

    // 寫入學習歷程 LocalStorage
    LearningStorage.recordQuizResult(score, 100, grade);

    return {
      score,
      total: 100,
      grade,
      details: questions.map((q, idx) => ({
        question: q.question,
        userAnswer: userAnswers[idx],
        correctAnswer: q.answerIndex,
        isCorrect: userAnswers[idx] === q.answerIndex,
        explanation: q.explanation
      }))
    };
  }

  return {
    init,
    getCurrentQuestion,
    selectAnswer,
    goToQuestion,
    submitQuiz,
    isSubmitted() { return isSubmitted; }
  };
})();
