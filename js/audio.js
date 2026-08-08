/* ==========================================================================
   InfoGraph Master - Web Audio API 音效產生與控制模組 (audio.js)
   ========================================================================== */

const SoundSystem = (function () {
  let audioCtx = null;
  let isMuted = false;

  // 初始化 AudioContext (需在用戶首次點擊/互動時啟用)
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // 播放簡短正弦波/三角波聲音
  function playTone(freq, type, duration, startGain = 0.15, endGain = 0.001) {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gainNode.gain.setValueAtTime(startGain, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(endGain, ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio playback error:", e);
    }
  }

  return {
    // 按鈕點擊輕巧音效
    playClick() {
      playTone(600, 'sine', 0.06, 0.1, 0.01);
    },

    // 切換單元/分頁音效
    playTabSwitch() {
      playTone(440, 'triangle', 0.1, 0.12, 0.01);
    },

    // 答對/成功音效 (雙頻響亮叮咚聲)
    playCorrect() {
      if (isMuted) return;
      const ctx = getAudioContext();
      if (!ctx) return;
      
      const now = ctx.currentTime;
      playTone(523.25, 'sine', 0.15, 0.2, 0.01); // C5
      setTimeout(() => {
        playTone(659.25, 'sine', 0.25, 0.25, 0.01); // E5
      }, 100);
      setTimeout(() => {
        playTone(783.99, 'sine', 0.35, 0.3, 0.01); // G5
      }, 200);
    },

    // 答錯/警示音效
    playWrong() {
      if (isMuted) return;
      const ctx = getAudioContext();
      if (!ctx) return;

      playTone(220, 'sawtooth', 0.2, 0.2, 0.01);
      setTimeout(() => {
        playTone(180, 'sawtooth', 0.3, 0.2, 0.01);
      }, 150);
    },

    // 成就通關歡呼長音效
    playFanfare() {
      if (isMuted) return;
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, index) => {
        setTimeout(() => {
          playTone(freq, 'triangle', 0.3, 0.2, 0.01);
        }, index * 120);
      });
    },

    // 切換靜音狀態
    toggleMute() {
      isMuted = !isMuted;
      return isMuted;
    },

    isMuted() {
      return isMuted;
    }
  };
})();
