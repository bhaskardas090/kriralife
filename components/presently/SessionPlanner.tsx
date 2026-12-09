"use client";

import { useState, type ReactNode } from "react";
import { HEADING_FONT, PR } from "./theme";

// The three sessions as Presently has them (presently/shared/rules.md): fixed windows that cover the whole day,
// each with an allowance of 5 to 60 minutes in 5-minute steps, 30 on a new install. The allowance covers all
// chosen apps together, and unused minutes don't carry over.

const MIN = 5;
const MAX = 60;
const STEP = 5;

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const SESSIONS: { key: string; name: string; window: string; bg: string; ink: string; icon: ReactNode }[] = [
  {
    key: "morning",
    name: "Morning",
    window: "4:00 am – 12:00 pm",
    bg: PR.morning,
    ink: PR.warm,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 8V5M5.6 10.6 4.2 9.2M18.4 10.6l1.4-1.4M3 21h18" />
      </svg>
    ),
  },
  {
    key: "afternoon",
    name: "Afternoon",
    window: "12:00 – 6:00 pm",
    bg: PR.accent,
    ink: PR.primary,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    ),
  },
  {
    key: "evening",
    name: "Evening",
    window: "6:00 pm – 4:00 am",
    bg: PR.evening,
    ink: PR.eveningInk,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    ),
  },
];

function formatTotal(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

export default function SessionPlanner() {
  const [allowances, setAllowances] = useState<Record<string, number>>({ morning: 30, afternoon: 30, evening: 30 });
  const total = SESSIONS.reduce((sum, s) => sum + allowances[s.key], 0);
  const change = (key: string, delta: number) =>
    setAllowances((prev) => ({ ...prev, [key]: Math.min(MAX, Math.max(MIN, prev[key] + delta)) }));

  return (
    <div className="kl-reveal" style={{ flex: "1 1 460px", minWidth: "0", maxWidth: "500px", padding: "clamp(18px, 3vw, 28px)", borderRadius: "34px", background: PR.surface, boxShadow: "0 1px 2px rgba(64,52,30,0.06), 0 30px 70px rgba(64,52,30,0.12)", display: "flex", flexDirection: "column", gap: "12px" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", padding: "0 4px 4px" }}>
        <span style={{ fontFamily: HEADING_FONT, fontSize: "20px", fontWeight: "800" }}>Today&apos;s sessions</span>
        <span style={{ fontSize: "14px", color: PR.muted }}>Allowance</span>
      </div>
      {SESSIONS.map((s) => {
        const value = allowances[s.key];
        return (
          <div key={s.key} role="group" aria-label={`${s.name}, ${s.window}`} style={{ padding: "14px 14px 14px 16px", borderRadius: "22px", background: s.bg, display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
            <span aria-hidden="true" style={{ width: "44px", height: "44px", flex: "none", borderRadius: "14px", background: "rgba(255,252,246,0.75)", color: s.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {s.icon}
            </span>
            <span style={{ flex: "1 1 120px", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px" }}>
              <span style={{ fontFamily: HEADING_FONT, fontSize: "18px", fontWeight: "800", lineHeight: "1.2" }}>{s.name}</span>
              <span style={{ fontSize: "14px", color: PR.muted }}>{s.window}</span>
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", padding: "4px", borderRadius: "999px", background: PR.surface }}>
              <button type="button" className="pr-step" onClick={() => change(s.key, -STEP)} disabled={value <= MIN} aria-label={`Less time for ${s.name}`} style={{ width: "40px", height: "40px", borderRadius: "999px", border: "none", background: "transparent", color: PR.primary, cursor: value <= MIN ? "not-allowed" : "pointer", opacity: value <= MIN ? "0.35" : "1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...stroke} strokeWidth={2.4}>
                  <path d="M5 12h14" />
                </svg>
              </button>
              <output aria-live="polite" style={{ minWidth: "64px", textAlign: "center", fontFamily: HEADING_FONT, fontSize: "17px", fontWeight: "800", fontVariantNumeric: "tabular-nums" }}>
                {value} min
              </output>
              <button type="button" className="pr-step" onClick={() => change(s.key, STEP)} disabled={value >= MAX} aria-label={`More time for ${s.name}`} style={{ width: "40px", height: "40px", borderRadius: "999px", border: "none", background: "transparent", color: PR.primary, cursor: value >= MAX ? "not-allowed" : "pointer", opacity: value >= MAX ? "0.35" : "1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...stroke} strokeWidth={2.4}>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </span>
          </div>
        );
      })}
      <div style={{ marginTop: "6px", padding: "16px 18px", borderRadius: "20px", background: PR.primaryContainer, color: PR.onPrimaryContainer, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "4px 16px" }}>
        <span style={{ fontSize: "15px" }}>At most, in your chosen apps</span>
        <span aria-live="polite" style={{ fontFamily: HEADING_FONT, fontSize: "22px", fontWeight: "900", fontVariantNumeric: "tabular-nums" }}>
          {formatTotal(total)} a day
        </span>
      </div>
      <p style={{ margin: "2px 4px 0", fontSize: "14px", lineHeight: "1.5", color: PR.muted }}>
        Each allowance covers all your chosen apps together. Unused minutes don&apos;t carry over to the next session.
      </p>
    </div>
  );
}
