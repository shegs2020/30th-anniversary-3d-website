"use client";

import { useCallback, useRef, useState } from "react";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import InviteThreeStage from "@/components/InviteThreeStage";
import { MEDIA } from "@/lib/media";
import { exportInviteCardJpeg } from "@/lib/inviteTextures";

export default function InvitePage() {
  const [senderName, setSenderName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [openedReady, setOpenedReady] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [statusMsg, setStatusMsg] = useState("");
  const [exportingVideo, setExportingVideo] = useState(false);
  const stageCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleOpenInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenedReady(false);
    setStatusMsg("");
    setModalOpen(true);
    setReplayNonce((n) => n + 1);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setOpenedReady(false);
    setStatusMsg("");
  };

  const handleCanvasReady = useCallback((canvas: HTMLCanvasElement | null) => {
    stageCanvasRef.current = canvas;
  }, []);

  const handleOpened = useCallback(() => {
    setOpenedReady(true);
  }, []);

  const handleDownloadJpeg = async () => {
    setStatusMsg("Rendering high-resolution JPEG...");
    const blob = await exportInviteCardJpeg(senderName, recipientName);
    if (!blob) {
      setStatusMsg("Unable to generate image.");
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dunamis30-invite-${(recipientName || "guest").toLowerCase().replace(/\s+/g, "-")}.jpg`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Invitation image downloaded.");
  };

  const handleShare = async () => {
    const blob = await exportInviteCardJpeg(senderName, recipientName);
    if (blob && navigator.share && navigator.canShare) {
      const file = new File([blob], "dunamis30-invite.jpg", { type: "image/jpeg" });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: "Dunamis at 30 Invitation",
          text: `${recipientName || "Friend"}, you are invited to Dunamis 30th Anniversary!`,
          files: [file],
        }).catch(() => {});
        return;
      }
    }
    await handleDownloadJpeg();
  };

  const handleExportVideo = async () => {
    const canvas = stageCanvasRef.current;
    if (!canvas || typeof MediaRecorder === "undefined") {
      setStatusMsg("Video recording is not supported in this browser.");
      return;
    }
    setExportingVideo(true);
    setOpenedReady(false);
    setReplayNonce((n) => n + 1);
    setStatusMsg("Recording 3D opening animation...");

    try {
      const stream = canvas.captureStream(30);
      const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_000_000 });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "dunamis30-3d-invite.webm";
        a.click();
        URL.revokeObjectURL(url);
        setExportingVideo(false);
        setStatusMsg("3D video downloaded.");
      };
      recorder.start();
      window.setTimeout(() => {
        if (recorder.state === "recording") recorder.stop();
      }, 6000);
    } catch {
      setExportingVideo(false);
      setStatusMsg("Could not capture video stream.");
    }
  };

  const displayTo = recipientName.trim() || "your friend";
  const displayFrom = senderName.trim() || "friend";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080808] pt-28 pb-24 px-4 sm:px-8">
      <AmbientBackdrop showFlare />

      {/* Decorative refractive glass bubbles */}
      <img
        src={MEDIA.sprites.glassBubble}
        alt=""
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -right-12 top-16 w-[240px] opacity-85"
      />
      <img
        src={MEDIA.sprites.glassBubble}
        alt=""
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -left-16 top-72 w-[220px] rotate-45 opacity-80"
      />

      {/* Page Header */}
      <div className="relative z-10 mx-auto max-w-[780px] text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212] px-3.5 py-1 text-xs text-white/85">
          <span aria-hidden="true">✦</span> Invite someone
        </span>
        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
          Invite someone
          <br />
          to Dunamis at 30
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-white/65">
          Write your name on the envelope, add who it&apos;s for, and open it. Inside
          is a personal invitation addressed to them, ready to send on WhatsApp,
          Instagram or Facebook.
        </p>
      </div>

      {/* Interactive 3D Envelope Studio */}
      <div className="relative z-10 mx-auto mt-14 grid max-w-[1140px] grid-cols-1 items-center gap-6 rounded-3xl border border-white/10 bg-[#101012]/90 p-5 sm:p-8 lg:grid-cols-12">
        <form onSubmit={handleOpenInvite} className="lg:col-span-5 space-y-5 p-2 sm:p-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Write your name on the envelope
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              The envelope carries your name. Add who it&apos;s for, and the letter inside
              is written to them, with the dates, the venue and this year&apos;s guest
              ministers, to send as a picture or a short video.
            </p>
          </div>

          <div>
            <label htmlFor="sender-name" className="block text-xs font-medium text-white/85">
              Your name (engraved on the envelope)
            </label>
            <input
              id="sender-name"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. Eaden"
              maxLength={32}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#e8ab36] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="recipient-name" className="block text-xs font-medium text-white/85">
              Who is this invitation for?
            </label>
            <input
              id="recipient-name"
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="e.g. David"
              maxLength={32}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#e8ab36] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#e8ab36] px-6 py-3.5 text-sm font-semibold text-[#080808] shadow-[0_12px_30px_rgba(232,171,54,0.28)] transition hover:bg-[#f6c453] cursor-pointer"
          >
            Open my invitation
          </button>
        </form>

        {/* Live 3D Stage */}
        <div className="lg:col-span-7 h-[390px] sm:h-[470px] w-full overflow-hidden rounded-2xl border border-white/8 bg-[#0b0b0c]/75">
          {!modalOpen && (
            <InviteThreeStage
              senderName={senderName}
              recipientName={recipientName}
              mode="stage"
              replayNonce={0}
            />
          )}
        </div>
      </div>

      {/* Fullscreen Opening Celebration Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080705]/95 backdrop-blur-md">
          <div className="flare-dots pointer-events-none absolute inset-0 opacity-35" />

          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close 3D invitation modal"
            className="absolute right-5 top-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white/80 hover:border-white hover:text-white cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>

          <div className="relative z-10 flex-1 min-h-0 w-full">
            <InviteThreeStage
              senderName={senderName}
              recipientName={recipientName}
              mode="opening"
              replayNonce={replayNonce}
              onOpened={handleOpened}
              onCanvasReady={handleCanvasReady}
            />
          </div>

          {/* Action Bar */}
          <div className="relative z-20 mx-auto w-full max-w-[740px] px-4 pb-8 text-center">
            <p className="text-sm text-white/85">
              {openedReady
                ? `Your invitation for ${displayTo} is ready, ${displayFrom}. Send it to them and we'll see them at the Glory Dome.`
                : "Opening your personalized Dunamis@30 invitation..."}
            </p>
            {statusMsg && (
              <p className="mt-1.5 text-xs text-[#e8ab36]">{statusMsg}</p>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#111] transition hover:bg-[#f6c453] cursor-pointer"
              >
                Share
              </button>
              <button
                type="button"
                onClick={handleDownloadJpeg}
                className="inline-flex items-center rounded-xl border border-[#e8ab36]/60 bg-black/40 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#e8ab36] cursor-pointer"
              >
                Download
              </button>
              <button
                type="button"
                onClick={handleExportVideo}
                disabled={exportingVideo}
                className="inline-flex items-center rounded-xl border border-[#e8ab36]/60 bg-black/40 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#e8ab36] disabled:opacity-50 cursor-pointer"
              >
                {exportingVideo ? "Recording..." : "Video"}
              </button>
              <button
                type="button"
                onClick={handleCloseModal}
                className="inline-flex items-center rounded-xl border border-[#e8ab36]/60 bg-black/40 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#e8ab36] cursor-pointer"
              >
                Change names
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
