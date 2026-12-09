"use client";

import { useState } from "react";
import PresentlyMark from "./PresentlyMark";
import { HEADING_FONT, PR } from "./theme";

// A try-it copy of Presently's over-limit screen, following the app's rules (presently/shared/rules.md):
// the 1st extra 5 minutes in a session takes 1 video, the 2nd takes 2, and so on; a PIN extension costs a flat
// 10 points and there are 3 a day; and there's always a way out.

const PIN_LIMIT = 3;

type Last = { kind: "none" } | { kind: "video" } | { kind: "pin" } | { kind: "close" };

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function OverLimitDemo() {
  const [blocks, setBlocks] = useState(0);
  const [pins, setPins] = useState(0);
  const [last, setLast] = useState<Last>({ kind: "none" });

  const nextVideos = blocks + 1;
  const videosWatched = (blocks * (blocks + 1)) / 2;
  const pinsLeft = PIN_LIMIT - pins;
  const changed = blocks > 0 || pins > 0 || last.kind !== "none";

  const watch = () => {
    setBlocks((b) => b + 1);
    setLast({ kind: "video" });
  };
  const extend = () => {
    if (pinsLeft <= 0) return;
    setPins((p) => p + 1);
    setLast({ kind: "pin" });
  };
  const reset = () => {
    setBlocks(0);
    setPins(0);
    setLast({ kind: "none" });
  };

  let status = "";
  if (last.kind === "video") {
    status = `+${blocks * 5} min of video time from ${plural(videosWatched, "video")}. The next 5 min takes ${plural(nextVideos, "video")}, and video time still counts as time over.`;
  } else if (last.kind === "pin") {
    status = `In the app you'd type your PIN twice, then pick how long and why. Costs 10 points · ${pinsLeft} of ${PIN_LIMIT} left today.`;
  } else if (last.kind === "close") {
    status = "Back to your tasks. Next up: Read 20 pages.";
  }

  return (
    <div className="kl-reveal" style={{ width: "100%", maxWidth: "480px", padding: "clamp(20px, 3vw, 30px)", borderRadius: "34px", background: PR.bg, border: `1px solid ${PR.line}`, boxShadow: "0 1px 2px rgba(64,52,30,0.06), 0 30px 70px rgba(64,52,30,0.12)", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <PresentlyMark id="pr-overlimit" variant="companion" sparkle size={84} className="kl-float-sm" />
      <span style={{ marginTop: "14px", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "0 14px", borderRadius: "999px", background: PR.warmContainer, color: PR.onWarmContainer, fontSize: "15px", fontWeight: "700" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" />
        </svg>
        11 min over
      </span>
      <p style={{ margin: "14px 0 0", fontFamily: HEADING_FONT, fontSize: "clamp(22px, 2.4vw, 26px)", fontWeight: "800", lineHeight: "1.2" }}>
        You&apos;re 11 min past your Afternoon limit.
      </p>
      <p style={{ margin: "8px 0 0", fontSize: "16px", color: PR.muted }}>That&apos;s okay — here are your options.</p>
      <div style={{ width: "100%", marginTop: "18px", padding: "16px 18px", borderRadius: "20px", background: PR.surfaceLow, textAlign: "left" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "4px 12px", fontSize: "15px" }}>
          <span style={{ fontWeight: "700" }}>Afternoon · 12:00 – 6:00 pm</span>
          <span style={{ color: PR.warm, fontWeight: "700" }}>11 min over</span>
        </div>
        <span aria-hidden="true" style={{ display: "block", marginTop: "10px", height: "8px", borderRadius: "999px", background: PR.warm }} />
        <p style={{ margin: "10px 0 0", fontSize: "14px", lineHeight: "1.45", color: PR.muted }}>41 of 30 min in Photo feed, Short videos and Video app</p>
      </div>
      <div style={{ width: "100%", marginTop: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <button type="button" onClick={watch} style={{ minHeight: "54px", padding: "8px 20px", borderRadius: "999px", border: "none", background: PR.primary, color: "#FFFFFF", fontFamily: "inherit", fontSize: "16px", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M10 9.5v5l4-2.5z" fill="currentColor" />
          </svg>
          {`Watch ${plural(nextVideos, "video")} to continue 5 min`}
        </button>
        <span style={{ fontSize: "13px", color: PR.muted }}>Each 5 more minutes this session takes one more video</span>
        <button type="button" onClick={extend} disabled={pinsLeft <= 0} style={{ minHeight: "52px", padding: "8px 20px", borderRadius: "999px", border: `1.5px solid ${pinsLeft <= 0 ? PR.outline : "#727C78"}`, background: "transparent", color: pinsLeft <= 0 ? PR.muted : PR.primary, fontFamily: "inherit", fontSize: "16px", fontWeight: "700", cursor: pinsLeft <= 0 ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          {pinsLeft <= 0 ? "No PIN extensions left today" : "Extend with PIN"}
        </button>
        <button type="button" onClick={() => setLast({ kind: "close" })} style={{ minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "none", background: "transparent", color: PR.primary, fontFamily: "inherit", fontSize: "16px", fontWeight: "700", cursor: "pointer" }}>
          Back to your tasks
        </button>
      </div>
      <p role="status" style={{ margin: status ? "8px 0 0" : "0", minHeight: status ? "0" : "0", fontSize: "15px", lineHeight: "1.5", color: PR.onPrimaryContainer, background: status ? PR.primaryContainer : "transparent", padding: status ? "12px 16px" : "0", borderRadius: "16px", width: "100%" }}>
        {status}
      </p>
      {changed && (
        <button type="button" onClick={reset} style={{ marginTop: "10px", minHeight: "40px", padding: "0 14px", borderRadius: "999px", border: "none", background: "transparent", color: PR.muted, fontFamily: "inherit", fontSize: "14px", fontWeight: "600", textDecoration: "underline", cursor: "pointer" }}>
          Start over
        </button>
      )}
    </div>
  );
}
