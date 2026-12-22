"use client";

import { useEffect, useRef, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { MEDIA } from "@/lib/media";
import { loadImageAsync } from "@/lib/inviteTextures";

const THEMES = [
  { id: "white-gold", name: "White & Gold", bg: "#faf6ed", text: "#141008", accent: "#a87212", frame: "#d2a241" },
  { id: "onyx", name: "Onyx", bg: "#0d0d10", text: "#f5f5f5", accent: "#e8ab36", frame: "#e8ab36" },
  { id: "royal", name: "Royal", bg: "#1c1230", text: "#f9f6ff", accent: "#f2c14e", frame: "#d9a944" },
  { id: "emerald", name: "Emerald", bg: "#0b241c", text: "#f2fbf7", accent: "#eab346", frame: "#e0ac48" },
  { id: "glory-dome", name: "Glory Dome", bg: "#211608", text: "#fff8eb", accent: "#f6c453", frame: "#f6c453" },
  { id: "nations", name: "Nations", bg: "#0c1b2e", text: "#f5f9ff", accent: "#f2be4c", frame: "#e8ab36" },
];

export default function SocialCardPage() {
  const [name, setName] = useState("Your Name");
  const [themeId, setThemeId] = useState("white-gold");
  const [zoom, setZoom] = useState(1.05);
  const [userPhoto, setUserPhoto] = useState<HTMLImageElement | null>(null);
  const [exportStatus, setExportStatus] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => setUserPhoto(img);
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    let active = true;
    const draw = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d")!;
      const [emblemImg, crestImg, ministersImg] = await Promise.all([
        loadImageAsync(MEDIA.textures.emblemOfficial),
        loadImageAsync(MEDIA.textures.crestOfficial),
        loadImageAsync(MEDIA.textures.cardMinisters),
      ]);
      if (!active) return;

      const W = 1080;
      const H = 1920;

      // Background + subtle theme frame
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = theme.frame;
      ctx.lineWidth = 5;
      ctx.strokeRect(24, 24, W - 48, H - 48);

      // Header lockup
      if (emblemImg) ctx.drawImage(emblemImg, 64, 58, 92, 92);
      ctx.fillStyle = theme.text;
      ctx.textAlign = "left";
      ctx.font = "600 28px Onest, system-ui, sans-serif";
      ctx.fillText("Dunamis International", 174, 96);
      ctx.fillText("Gospel Centre", 174, 132);

      ctx.textAlign = "right";
      ctx.fillStyle = theme.accent;
      ctx.font = "800 44px Onest, system-ui, sans-serif";
      ctx.fillText("DUNAMIS@30", W - 64, 122);

      // Photo frame
      const fx = 72;
      const fy = 190;
      const fw = W - 144;
      const fh = 690;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(fx, fy, fw, fh, 26);
      ctx.clip();
      ctx.fillStyle = theme.id === "white-gold" ? "#e8e0cf" : "rgba(255,255,255,0.08)";
      ctx.fillRect(fx, fy, fw, fh);

      if (userPhoto) {
        const scale = Math.max(fw / userPhoto.width, fh / userPhoto.height) * zoom;
        const dw = userPhoto.width * scale;
        const dh = userPhoto.height * scale;
        ctx.drawImage(userPhoto, fx + (fw - dw) / 2, fy + (fh - dh) / 2, dw, dh);
      } else {
        // Silhouette placeholder
        ctx.fillStyle = theme.id === "white-gold" ? "#cfc4ae" : "rgba(255,255,255,0.22)";
        ctx.beginPath();
        ctx.arc(W / 2, fy + 260, 115, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(W / 2, fy + 640, 240, Math.PI, 0);
        ctx.fill();
      }
      ctx.restore();

      ctx.strokeStyle = theme.frame;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(fx, fy, fw, fh, 26);
      ctx.stroke();

      // Crest badge on corner of photo frame
      if (crestImg) {
        ctx.drawImage(crestImg, fx + fw - 175, fy + fh - 175, 195, 195);
      }

      // Personalized declaration
      ctx.textAlign = "center";
      ctx.fillStyle = theme.text;
      ctx.font = "500 46px Onest, system-ui, sans-serif";
      ctx.fillText(`I, ${name.trim() || "Your Name"}, will be`, W / 2, 995, 920);
      ctx.fillText("attending the Kingdom Power", W / 2, 1055, 920);
      ctx.fillText("& Glory World Conference.", W / 2, 1115, 920);

      // Divider
      ctx.strokeStyle = theme.frame;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(90, 1170);
      ctx.lineTo(W - 90, 1170);
      ctx.stroke();

      ctx.fillStyle = theme.accent;
      ctx.font = "700 54px Onest, system-ui, sans-serif";
      ctx.fillText("23rd to 29th November 2026", W / 2, 1252);

      ctx.fillStyle = theme.text;
      ctx.font = "600 32px Onest, system-ui, sans-serif";
      ctx.fillText("The Glory Dome, Abuja", W / 2, 1304);

      ctx.globalAlpha = 0.72;
      ctx.font = "500 26px Onest, system-ui, sans-serif";
      ctx.fillText("#Dunamis@30", W / 2, 1350);
      ctx.globalAlpha = 1;

      if (ministersImg) {
        const mw = 860;
        const mh = (ministersImg.naturalHeight / ministersImg.naturalWidth) * mw;
        ctx.drawImage(ministersImg, (W - mw) / 2, H - mh - 24, mw, mh);
      }
    };
    draw();
    return () => {
      active = false;
    };
  }, [name, theme, zoom, userPhoto]);

  const downloadImage = () => {
    const c = canvasRef.current;
    if (!c) return;
    const link = document.createElement("a");
    link.download = `dunamis30-attending-${(name || "guest").toLowerCase().replace(/\s+/g, "-")}.png`;
    link.href = c.toDataURL("image/png");
    link.click();
    setExportStatus("Social card image downloaded.");
  };

  const downloadVideo = () => {
    const c = canvasRef.current;
    if (!c || typeof MediaRecorder === "undefined") {
      setExportStatus("Video export unavailable in this browser.");
      return;
    }
    setExportStatus("Recording 3s social card clip...");
    const stream = c.captureStream(30);
    const rec = new MediaRecorder(stream, { mimeType: "video/webm" });
    const chunks: BlobPart[] = [];
    rec.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    rec.onstop = () => {
      const url = URL.createObjectURL(new Blob(chunks, { type: "video/webm" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "dunamis30-attending.webm";
      a.click();
      URL.revokeObjectURL(url);
      setExportStatus("Video clip downloaded.");
    };
    rec.start();
    window.setTimeout(() => rec.stop(), 2500);
  };

  return (
    <div className="bg-[#080808] pb-24">
      <PageHeader
        eyebrow="Social Card Studio"
        title="I Am Attending"
        subtitle="Upload your photo, choose your card theme, personalize your name, and download an HD 1080×1920 social card."
      />

      <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-8 px-4 sm:px-8 lg:grid-cols-12 items-start">
        {/* Controls */}
        <div className="space-y-6 rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8 lg:col-span-6">
          <div>
            <label htmlFor="sc-name" className="block text-xs font-medium text-white/85">
              Your Full Name
            </label>
            <input
              id="sc-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={36}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="sc-photo" className="block text-xs font-medium text-white/85">
              Upload Your Portrait Photo
            </label>
            <input
              id="sc-photo"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="mt-1.5 block w-full rounded-xl border border-dashed border-white/20 bg-[#161619] px-4 py-3 text-xs text-white/75 file:mr-4 file:rounded-lg file:border-0 file:bg-[#e8ab36] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#080808] cursor-pointer"
            />
          </div>

          {userPhoto && (
            <div>
              <label htmlFor="sc-zoom" className="block text-xs font-medium text-white/85">
                Photo Zoom ({zoom.toFixed(2)}×)
              </label>
              <input
                id="sc-zoom"
                type="range"
                min={0.85}
                max={2}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="mt-2 w-full accent-[#e8ab36]"
              />
            </div>
          )}

          <div>
            <p className="text-xs font-medium text-white/85">Select Theme ({THEMES.length} styles)</p>
            <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition cursor-pointer ${
                    themeId === t.id
                      ? "border-[#e8ab36] bg-[#e8ab36]/15 text-white"
                      : "border-white/12 bg-[#161619] text-white/70 hover:border-white/30"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-white/30"
                    style={{ backgroundColor: t.bg }}
                  />
                  <span>{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={downloadImage}
              className="flex-1 rounded-xl bg-[#e8ab36] px-5 py-3 text-sm font-semibold text-[#080808] hover:bg-[#f6c453] transition cursor-pointer"
            >
              Download PNG Card
            </button>
            <button
              type="button"
              onClick={downloadVideo}
              className="rounded-xl border border-[#e8ab36]/60 px-5 py-3 text-sm font-medium text-white hover:border-[#e8ab36] transition cursor-pointer"
            >
              Export Video
            </button>
          </div>

          {exportStatus && <p className="text-xs text-[#e8ab36]">{exportStatus}</p>}
        </div>

        {/* Live 1080x1920 Canvas Preview */}
        <div className="flex justify-center lg:col-span-6">
          <canvas
            ref={canvasRef}
            width={1080}
            height={1920}
            className="w-full max-w-[360px] rounded-2xl border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.8)]"
          />
        </div>
      </div>
    </div>
  );
}
