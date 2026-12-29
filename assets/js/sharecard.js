// 以 Canvas 生成 1080 × 1350 兒童版分享卡；不使用任何外部圖片或網絡請求。
const FONT_STACK = '"Microsoft JhengHei", "PingFang HK", "Noto Sans TC", sans-serif';
const NAVY = "#173b62";
const CORAL = "#d94b3b";
const ORANGE = "#b95300";
const MUTED = "#4c6b86";

function font(ctx, weight, size) {
  ctx.font = `${weight} ${size}px ${FONT_STACK}`;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function card(ctx, x, y, w, h, r, fill, shadow = 10) {
  roundRect(ctx, x, y + shadow, w, h, r);
  ctx.fillStyle = "rgba(23,59,98,0.22)";
  ctx.fill();
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 7;
  ctx.stroke();
}

function star(ctx, cx, cy, outer, inner, points = 4) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / points;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawSun(ctx, cx, cy) {
  ctx.save();
  ctx.strokeStyle = "#ffcf3f";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  for (let i = 0; i < 10; i += 1) {
    const a = (i * Math.PI * 2) / 10;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 94, cy + Math.sin(a) * 94);
    ctx.lineTo(cx + Math.cos(a) * 112, cy + Math.sin(a) * 112);
    ctx.stroke();
  }
  const body = ctx.createLinearGradient(cx, cy - 78, cx, cy + 78);
  body.addColorStop(0, "#ffe96a");
  body.addColorStop(1, "#ffb13c");
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 6;
  ctx.stroke();

  // 探險護目鏡
  ctx.fillStyle = "#a6f1ff";
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 5;
  for (const dx of [-30, 30]) {
    ctx.beginPath();
    ctx.arc(cx + dx, cy - 24, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx + 12, cy - 24);
  ctx.quadraticCurveTo(cx, cy - 36, cx - 12, cy - 24);
  ctx.stroke();

  // 眼睛、腮紅、笑容
  ctx.fillStyle = "#ffffff";
  for (const dx of [-24, 24]) {
    ctx.beginPath();
    ctx.arc(cx + dx, cy + 10, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = NAVY;
  for (const dx of [-22, 26]) {
    ctx.beginPath();
    ctx.arc(cx + dx, cy + 14, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#ffffff";
  for (const dx of [-26, 22]) {
    ctx.beginPath();
    ctx.arc(cx + dx, cy + 9, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#ff8b7b";
  ctx.beginPath();
  ctx.ellipse(cx - 48, cy + 38, 12, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 48, cy + 38, 12, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = NAVY;
  ctx.beginPath();
  ctx.moveTo(cx - 20, cy + 38);
  ctx.quadraticCurveTo(cx, cy + 62, cx + 20, cy + 38);
  ctx.quadraticCurveTo(cx, cy + 48, cx - 20, cy + 38);
  ctx.fill();

  // 青綠色小圍巾
  ctx.fillStyle = "#2fcdb5";
  ctx.beginPath();
  ctx.moveTo(cx - 30, cy + 68);
  ctx.quadraticCurveTo(cx, cy + 86, cx + 30, cy + 68);
  ctx.lineTo(cx + 20, cy + 88);
  ctx.quadraticCurveTo(cx, cy + 98, cx - 20, cy + 88);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawShareCard(canvas, data) {
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  // 天空到暖陽的明亮底色
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#78ddff");
  bg.addColorStop(0.34, "#c4f4ff");
  bg.addColorStop(0.72, "#fff4cd");
  bg.addColorStop(1, "#ffecb6");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 柔和的雲朵與滿天彩紙圓點
  ctx.fillStyle = "rgba(255,255,255,0.66)";
  for (const [x, y, rx, ry] of [[60, 150, 170, 54], [160, 110, 120, 48], [930, 330, 150, 48], [70, 1140, 130, 44], [1010, 1050, 130, 46]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let row = 0; row < 16; row += 1) {
    for (let col = 0; col < 14; col += 1) {
      const x = 26 + col * 76 + (row % 2) * 32;
      const y = 24 + row * 84 + ((row * 7 + col * 3) % 19);
      ctx.fillStyle = (row + col) % 3 === 0 ? "rgba(255,169,61,0.36)" : "rgba(82,185,229,0.30)";
      ctx.beginPath();
      ctx.arc(x, y, (row + col) % 4 === 0 ? 5.5 : 3.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 右上角小修太陽
  drawSun(ctx, 906, 160);

  // 標題與版本標籤
  roundRect(ctx, 78, 86, 386, 62, 31);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = ORANGE;
  font(ctx, 700, 29);
  ctx.fillText("我的時空護照 ・ 兒童版", 104, 129);

  font(ctx, 700, 84);
  ctx.fillStyle = "rgba(255,255,255,0.86)";
  ctx.fillText("中國歷史知多少", 84, 268);
  ctx.fillStyle = NAVY;
  ctx.fillText("中國歷史知多少", 78, 261);

  roundRect(ctx, 78, 302, 430, 76, 38);
  ctx.fillStyle = "#fff2a8";
  ctx.fill();
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = CORAL;
  font(ctx, 700, 47);
  ctx.fillText("時空文物修復師", 105, 355);

  ctx.fillStyle = MUTED;
  font(ctx, 700, 29);
  ctx.fillText("穿越秦漢唐宋明，親手修復中華記憶", 84, 430);

  // 裝飾小星星
  ctx.fillStyle = "#fff8c9";
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 4;
  star(ctx, 508, 104, 24, 10);
  star(ctx, 566, 206, 15, 6.5);
  ctx.fillStyle = "#ffffff";
  star(ctx, 1002, 486, 19, 8);

  // 統計卡一：已修復文物
  card(ctx, 76, 474, 476, 260, 36, "#ffffff", 10);
  ctx.fillStyle = ORANGE;
  font(ctx, 700, 31);
  ctx.fillText("已修復文物", 112, 534);

  const completed = Math.max(0, Math.min(5, Number(data.completed) || 0));
  ctx.fillStyle = CORAL;
  font(ctx, 700, 166);
  const numText = String(completed);
  ctx.fillText(numText, 102, 686);
  const numW = ctx.measureText(numText).width;
  ctx.fillStyle = NAVY;
  font(ctx, 700, 62);
  ctx.fillText(`/ ${data.total || 5} 件`, 112 + numW + 16, 678);

  // 統計卡二：答對題數
  card(ctx, 590, 474, 412, 260, 36, "#ffe166", 10);
  ctx.fillStyle = "#754700";
  font(ctx, 700, 30);
  ctx.fillText("完成「知多少」", 626, 534);
  ctx.fillStyle = NAVY;
  font(ctx, 700, 104);
  const correctText = String(Number(data.correct) || 0);
  ctx.fillText(correctText, 628, 678);
  const correctW = ctx.measureText(correctText).width;
  ctx.fillStyle = "#4a5b6f";
  font(ctx, 700, 35);
  ctx.fillText(`/ ${data.totalQuestions || 15} 題`, 642 + correctW, 674);

  // 文明足跡
  ctx.fillStyle = ORANGE;
  font(ctx, 700, 34);
  ctx.fillText("文明足跡", 86, 810);
  ctx.fillStyle = MUTED;
  font(ctx, 700, 25);
  ctx.textAlign = "right";
  ctx.fillText("秦 · 漢 · 唐 · 宋 · 明", 1000, 808);
  ctx.textAlign = "left";

  const centers = [140, 340, 540, 740, 940];
  const cy = 920;
  ctx.strokeStyle = "rgba(23,59,98,0.45)";
  ctx.setLineDash([8, 12]);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(centers[0] + 66, cy);
  ctx.lineTo(centers[4] - 66, cy);
  ctx.stroke();
  ctx.setLineDash([]);

  const eras = Array.isArray(data.eras) ? data.eras : [];
  eras.forEach((era, i) => {
    const cx = centers[i] || 140 + i * 200;
    const done = Boolean(era.completed);
    // 立體陰影
    ctx.beginPath();
    ctx.arc(cx, cy + 7, 58, 0, Math.PI * 2);
    ctx.fillStyle = done ? "#b95300" : "#9bb6cc";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 58, 0, Math.PI * 2);
    if (done) {
      const g = ctx.createLinearGradient(cx - 55, cy - 58, cx + 55, cy + 58);
      g.addColorStop(0, "#ffe66f");
      g.addColorStop(1, "#ffb13c");
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = "#ffffff";
    }
    ctx.fill();
    ctx.strokeStyle = NAVY;
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = done ? NAVY : "#8ba3b9";
    font(ctx, 700, 50);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(era.char || "", cx, cy + 2);
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = done ? ORANGE : "#7d93a9";
    font(ctx, 700, 28);
    ctx.fillText(done ? "已修復" : "未解鎖", cx, 1018);
    ctx.fillStyle = MUTED;
    font(ctx, 400, 26);
    ctx.fillText(era.label || "", cx, 1058);
  });
  ctx.textAlign = "left";

  // 底部引言卡
  card(ctx, 76, 1102, 928, 104, 30, "rgba(255,255,255,0.94)", 8);
  ctx.fillStyle = NAVY;
  ctx.textAlign = "center";
  font(ctx, 700, 35);
  ctx.fillText("每一次修復，都把我們與中華文化連得更近。", 540, 1168);

  ctx.fillStyle = MUTED;
  font(ctx, 700, 29);
  ctx.fillText("穿越秦漢唐宋明，親手修復中華記憶。", 540, 1262);
  ctx.textAlign = "left";

  // 分隔線與署名
  ctx.strokeStyle = "rgba(23,59,98,0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, 1294);
  ctx.lineTo(996, 1294);
  ctx.stroke();
  ctx.fillStyle = "#395d7e";
  font(ctx, 400, 26);
  ctx.fillText("鳳溪廖潤琛紀念學校・第 1 隊", 84, 1334);
  ctx.textAlign = "right";
  ctx.fillStyle = "#56728d";
  font(ctx, 400, 22);
  ctx.fillText("國民身份認同應用程式設計比賽 2026/27", 996, 1334);
  ctx.textAlign = "left";
}
