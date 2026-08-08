/* ==========================================================================
   InfoGraph Master - 互動資訊圖表 DIY 編輯器與繪圖引擎 (infographic-maker.js)
   ========================================================================== */

const InfographicMaker = (function () {
  let canvas = null;
  let ctx = null;

  // 初始化繪圖引擎
  function init(canvasId) {
    canvas = document.getElementById(canvasId);
    if (canvas) {
      ctx = canvas.getContext('2d');
    }
  }

  // 渲染資訊圖表
  function render(config) {
    if (!canvas || !ctx) return;

    const { title, chartType, colorTheme, labels, values } = config;
    const width = canvas.width;
    const height = canvas.height;

    // 清空畫布
    ctx.clearRect(0, 0, width, height);

    // 1. 繪製背景圓角卡片
    ctx.fillStyle = "#FFFFFF";
    ctx.shadowColor = "rgba(15, 23, 42, 0.08)";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    
    ctx.beginPath();
    ctx.roundRect(10, 10, width - 20, height - 20, 16);
    ctx.fill();
    ctx.shadowColor = "transparent"; // 重置陰影

    // 2. 主題配色定義
    const palettes = {
      indigo: ["#4F46E5", "#818CF8", "#C7D2FE", "#EEF2FF"],
      pink:   ["#EC4899", "#F472B6", "#FBCFE8", "#FDF2F8"],
      cyan:   ["#06B6D4", "#67E8F9", "#CFFAFE", "#ECFEFF"],
      amber:  ["#F59E0B", "#FBBF24", "#FEF3C7", "#FFFBEB"]
    };
    const colors = palettes[colorTheme] || palettes.indigo;

    // 3. 繪製標題列
    ctx.fillStyle = "#1E293B";
    ctx.font = "bold 24px 'Noto Sans TC', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(title || "我的高中生活資訊圖表", width / 2, 55);

    // 4. 根據類型繪製圖表
    if (chartType === "bar") {
      drawBarChart(width, height, labels, values, colors);
    } else if (chartType === "donut") {
      drawDonutChart(width, height, labels, values, colors);
    } else {
      drawMetricCards(width, height, labels, values, colors);
    }

    // 頁尾 Watermark
    ctx.fillStyle = "#94A3B8";
    ctx.font = "14px 'Noto Sans TC', sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("✨ InfoGraph Master 學員實作成果", width - 30, height - 25);
  }

  // 繪製長條圖
  function drawBarChart(w, h, labels, values, colors) {
    const startX = 80;
    const startY = h - 70;
    const chartW = w - 140;
    const chartH = h - 160;
    const maxVal = Math.max(...values, 10);
    const barWidth = Math.min(60, chartW / values.length - 20);

    labels.forEach((label, i) => {
      const val = values[i] || 0;
      const barH = (val / maxVal) * chartH;
      const x = startX + i * (chartW / values.length) + (chartW / values.length - barWidth) / 2;
      const y = startY - barH;

      // 漸層長條
      const gradient = ctx.createLinearGradient(0, y, 0, startY);
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(1, colors[1]);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barH, [8, 8, 0, 0]);
      ctx.fill();

      // 數值
      ctx.fillStyle = "#1E293B";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(val, x + barWidth / 2, y - 10);

      // 標籤
      ctx.fillStyle = "#475569";
      ctx.font = "14px 'Noto Sans TC', sans-serif";
      ctx.fillText(label, x + barWidth / 2, startY + 25);
    });
  }

  // 繪製環形圖 (Donut)
  function drawDonutChart(w, h, labels, values, colors) {
    const centerX = w / 2 - 80;
    const centerY = h / 2 + 10;
    const radius = 95;
    const innerRadius = 55;
    const total = values.reduce((a, b) => a + b, 0) || 1;

    let startAngle = -Math.PI / 2;

    values.forEach((val, i) => {
      const sliceAngle = (val / total) * 2 * Math.PI;
      const endAngle = startAngle + sliceAngle;

      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fill();

      startAngle = endAngle;
    });

    // 繪製右側圖例 (Legend)
    const legendX = w / 2 + 60;
    let legendY = h / 2 - 50;

    labels.forEach((label, i) => {
      const val = values[i] || 0;
      const percent = Math.round((val / total) * 100);

      // 色塊
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.roundRect(legendX, legendY, 18, 18, 4);
      ctx.fill();

      // 文字
      ctx.fillStyle = "#1E293B";
      ctx.font = "bold 15px 'Noto Sans TC', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`${label}: ${val} (${percent}%)`, legendX + 30, legendY + 14);

      legendY += 35;
    });
  }

  // 繪製指標數據卡 (Metric Cards)
  function drawMetricCards(w, h, labels, values, colors) {
    const cardW = 160;
    const cardH = 150;
    const startX = (w - (labels.length * (cardW + 20) - 20)) / 2;
    const startY = h / 2 - 50;

    labels.forEach((label, i) => {
      const x = startX + i * (cardW + 20);
      
      // 卡片背景
      ctx.fillStyle = colors[3];
      ctx.beginPath();
      ctx.roundRect(x, startY, cardW, cardH, 12);
      ctx.fill();

      ctx.strokeStyle = colors[1];
      ctx.lineWidth = 2;
      ctx.stroke();

      // 數值
      ctx.fillStyle = colors[0];
      ctx.font = "extrabold 36px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(values[i] || 0, x + cardW / 2, startY + 65);

      // 標籤
      ctx.fillStyle = "#334155";
      ctx.font = "bold 16px 'Noto Sans TC', sans-serif";
      ctx.fillText(label, x + cardW / 2, startY + 110);
    });
  }

  return {
    init,
    render,

    // 匯出作品為 PNG 圖片下載
    downloadPNG(filename = "my_infographic.png") {
      if (!canvas) return;
      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };
})();
