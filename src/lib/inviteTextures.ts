import { MEDIA } from "@/lib/media";

export function createStarburstCanvas(width = 1024, height = 654): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const base = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    20,
    width * 0.5,
    height * 0.5,
    width * 0.65
  );
  base.addColorStop(0, "#242428");
  base.addColorStop(0.55, "#151518");
  base.addColorStop(1, "#0d0d10");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);

  // Subtle metallic radial pleats radiating from seal center
  const cx = width * 0.5;
  const cy = height * 0.5;
  const spokes = 48;
  for (let i = 0; i < spokes; i++) {
    const a1 = (i / spokes) * Math.PI * 2;
    const a2 = ((i + 0.45) / spokes) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a1) * width, cy + Math.sin(a1) * width);
    ctx.lineTo(cx + Math.cos(a2) * width, cy + Math.sin(a2) * width);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.032)" : "rgba(0,0,0,0.16)";
    ctx.fill();
  }

  return canvas;
}

export function createQuiltedGoldCanvas(width = 1024, height = 654): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#b98026");
  grad.addColorStop(0.4, "#ecc76c");
  grad.addColorStop(0.7, "#d49b38");
  grad.addColorStop(1, "#9c6718");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  const step = 48;
  ctx.strokeStyle = "rgba(85, 50, 8, 0.35)";
  ctx.lineWidth = 1.6;
  for (let x = -height; x < width + height; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height, height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, height);
    ctx.lineTo(x + height, 0);
    ctx.stroke();
  }

  // Subtle highlight diamonds at intersections
  ctx.fillStyle = "rgba(255, 244, 200, 0.42)";
  for (let y = 0; y <= height; y += step / 2) {
    const rowOffset = Math.round(y / (step / 2)) % 2 === 0 ? 0 : step / 2;
    for (let x = rowOffset; x <= width; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return canvas;
}

export function paintSenderEngraving(
  canvas: HTMLCanvasElement,
  senderName: string,
  showCursor = false
) {
  const ctx = canvas.getContext("2d")!;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(232, 193, 108, 0.82)";
  ctx.font = "600 28px Onest, system-ui, sans-serif";
  ctx.fillText("A N   I N V I T A T I O N   F R O M", w / 2, h * 0.34);

  const label = senderName.trim() || "Your Name";
  const isPlaceholder = !senderName.trim();

  const textGrad = ctx.createLinearGradient(w * 0.25, 0, w * 0.75, 0);
  textGrad.addColorStop(0, isPlaceholder ? "rgba(232,171,54,0.45)" : "#f8dd8e");
  textGrad.addColorStop(0.5, isPlaceholder ? "rgba(232,171,54,0.55)" : "#ffd268");
  textGrad.addColorStop(1, isPlaceholder ? "rgba(232,171,54,0.45)" : "#d69828");

  ctx.fillStyle = textGrad;
  ctx.font = "700 66px Onest, system-ui, sans-serif";
  const display = showCursor ? `${label}|` : label;
  ctx.fillText(display, w / 2, h * 0.72, w * 0.9);
}

export function createSparkleSpriteCanvas(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 60);
  glow.addColorStop(0, "rgba(255, 250, 220, 1)");
  glow.addColorStop(0.28, "rgba(246, 196, 83, 0.65)");
  glow.addColorStop(1, "rgba(246, 196, 83, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);

  // 4-point star flare
  ctx.fillStyle = "rgba(255, 252, 240, 0.95)";
  ctx.beginPath();
  ctx.moveTo(64, 6);
  ctx.quadraticCurveTo(68, 60, 122, 64);
  ctx.quadraticCurveTo(68, 68, 64, 122);
  ctx.quadraticCurveTo(60, 68, 6, 64);
  ctx.quadraticCurveTo(60, 60, 64, 6);
  ctx.fill();
  return c;
}

export function createLetterFrontBackCanvas(variant: "back" | "front"): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 860;
  c.height = 540;
  const ctx = c.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 860, 540);
  bg.addColorStop(0, "#fdfaf2");
  bg.addColorStop(1, "#f3e9d2");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 860, 540);

  ctx.strokeStyle = "#c99b3b";
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, 820, 500);

  if (variant === "back") {
    ctx.textAlign = "center";
    ctx.fillStyle = "#4d4029";
    ctx.font = "600 18px Onest, system-ui, sans-serif";
    ctx.fillText("DUNAMIS INTERNATIONAL GOSPEL CENTRE", 430, 190);

    ctx.fillStyle = "#b8821d";
    ctx.font = "700 44px Onest, system-ui, sans-serif";
    ctx.fillText("YOU ARE INVITED", 430, 260);

    ctx.strokeStyle = "#d1a854";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(310, 295);
    ctx.lineTo(550, 295);
    ctx.stroke();

    ctx.fillStyle = "#2b2213";
    ctx.font = "600 22px Onest, system-ui, sans-serif";
    ctx.fillText("D U N A M I S @ 3 0", 430, 345);
  }
  return c;
}

export function paintFullLetterCanvas(
  canvas: HTMLCanvasElement,
  senderName: string,
  recipientName: string,
  emblemImg?: HTMLImageElement | null,
  ministersImg?: HTMLImageElement | null
) {
  canvas.width = 860;
  canvas.height = 1620;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 860, 1620);
  bg.addColorStop(0, "#fdfaf2");
  bg.addColorStop(0.55, "#faf3e3");
  bg.addColorStop(1, "#f4e8cd");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 860, 1620);

  // Outer gold double frame
  ctx.strokeStyle = "#c99b3b";
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 22, 816, 1576);
  ctx.strokeStyle = "rgba(201,155,59,0.45)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(32, 32, 796, 1556);

  ctx.textAlign = "center";

  // Top emblem & heading
  if (emblemImg && emblemImg.complete && emblemImg.naturalWidth > 0) {
    ctx.drawImage(emblemImg, 382, 54, 96, 96);
  }

  ctx.fillStyle = "#5c4c2f";
  ctx.font = "600 19px Onest, system-ui, sans-serif";
  ctx.fillText("DUNAMIS INTERNATIONAL GOSPEL CENTRE", 430, 182);

  // Subtle horizontal divider + diamond
  ctx.strokeStyle = "rgba(184,130,29,0.5)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(290, 204);
  ctx.lineTo(570, 204);
  ctx.stroke();

  ctx.fillStyle = "#8a6d37";
  ctx.font = "600 20px Onest, system-ui, sans-serif";
  ctx.fillText("A PERSONAL INVITATION FOR", 430, 266);

  const toText = recipientName.trim() || "Special Guest";
  ctx.fillStyle = "#9b6b12";
  ctx.font = "700 58px Onest, system-ui, sans-serif";
  ctx.fillText(toText, 430, 336, 740);

  const fromText = senderName.trim() || "a Friend";
  ctx.fillStyle = "#3f3628";
  ctx.font = "500 26px Onest, system-ui, sans-serif";
  ctx.fillText(`You are invited by ${fromText} to the`, 430, 396, 740);

  ctx.fillStyle = "#18140d";
  ctx.font = "700 48px Onest, system-ui, sans-serif";
  ctx.fillText("Dunamis 30th", 430, 466);
  ctx.fillText("Anniversary Celebration", 430, 524);

  // Fold crease lines at y=540 & y=1080
  ctx.strokeStyle = "rgba(0,0,0,0.06)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(24, 540);
  ctx.lineTo(836, 540);
  ctx.moveTo(24, 1080);
  ctx.lineTo(836, 1080);
  ctx.stroke();

  // Middle third details
  ctx.fillStyle = "#332c1f";
  ctx.font = "600 27px Onest, system-ui, sans-serif";
  ctx.fillText("Kingdom Power & Glory World Conference", 430, 622);

  ctx.fillStyle = "#6e5c3a";
  ctx.font = "500 22px Onest, system-ui, sans-serif";
  ctx.fillText("Theme: Open Heavens", 430, 662);

  ctx.fillStyle = "#966611";
  ctx.font = "700 44px Onest, system-ui, sans-serif";
  ctx.fillText("23rd to 29th November 2026", 430, 744);

  ctx.fillStyle = "#1c1810";
  ctx.font = "600 32px Onest, system-ui, sans-serif";
  ctx.fillText("The Glory Dome, Abuja", 430, 796);

  // Guest Ministers composite image
  if (ministersImg && ministersImg.complete && ministersImg.naturalWidth > 0) {
    const targetW = 730;
    const ratio = ministersImg.naturalHeight / ministersImg.naturalWidth;
    const targetH = Math.min(620, targetW * ratio);
    ctx.drawImage(ministersImg, (860 - targetW) / 2, 875, targetW, targetH);
  }

  ctx.fillStyle = "#6e5c3a";
  ctx.font = "600 21px Onest, system-ui, sans-serif";
  ctx.fillText("#Dunamis@30   ·   dunamis30thanniversary.com", 430, 1556);
}

export async function loadImageAsync(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function exportInviteCardJpeg(senderName: string, recipientName: string): Promise<Blob | null> {
  const [emblemImg, ministersImg] = await Promise.all([
    loadImageAsync(MEDIA.textures.emblemOfficial),
    loadImageAsync(MEDIA.textures.cardMinisters),
  ]);

  const letterCanvas = document.createElement("canvas");
  paintFullLetterCanvas(letterCanvas, senderName, recipientName, emblemImg, ministersImg);

  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = 1080;
  exportCanvas.height = 1920;
  const ctx = exportCanvas.getContext("2d")!;

  const bg = ctx.createRadialGradient(540, 820, 80, 540, 960, 1100);
  bg.addColorStop(0, "#3b2c12");
  bg.addColorStop(0.55, "#120f0a");
  bg.addColorStop(1, "#070707");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  // Frame letter centered cleanly
  const lw = 860;
  const lh = 1620;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.65)";
  ctx.shadowBlur = 45;
  ctx.shadowOffsetY = 20;
  ctx.drawImage(letterCanvas, (1080 - lw) / 2, (1920 - lh) / 2, lw, lh);
  ctx.restore();

  return new Promise((resolve) => {
    exportCanvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.92);
  });
}
