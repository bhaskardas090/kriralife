"use client";

import { useEffect, useState } from "react";
import { HEADING_FONT, NV } from "./theme";

// Five of the talas in the Navaras metronome (navaras.in/tala-metronome), with its thekas, hand signs and marks:
// X is sam, a number is a clap and 0 is a wave. Rupak begins on the wave. Navaras plays 30 to 120 beats a minute.

const MIN = 30;
const MAX = 120;
const STEP = 10;

type Part = { mark: string; bols: string[]; signs: string[] };
type Tala = { name: string; tradition: string; parts: Part[] };

const part = (mark: string, bols: string, signs: string): Part => ({ mark, bols: bols.split(" "), signs: signs.split(" ") });

const TALAS: Tala[] = [
  {
    name: "Teentaal",
    tradition: "Hindustani",
    parts: [
      part("X", "dha dhin dhin dha", "Clap Index Middle Ring"),
      part("2", "dha dhin dhin dha", "Clap Index Middle Ring"),
      part("0", "dha tin tin ta", "Wave Index Middle Ring"),
      part("3", "ta dhin dhin dha", "Clap Index Middle Ring"),
    ],
  },
  {
    name: "Jhaptaal",
    tradition: "Hindustani",
    parts: [
      part("X", "dhi na", "Clap Index"),
      part("2", "dhi dhi na", "Clap Index Middle"),
      part("0", "ti na", "Wave Index"),
      part("3", "dhi dhi na", "Clap Index Middle"),
    ],
  },
  {
    name: "Rupak",
    tradition: "Hindustani",
    parts: [part("0", "tin tin na", "Wave Index Middle"), part("1", "dhin na", "Clap Index"), part("2", "dhin na", "Clap Index")],
  },
  {
    name: "Dadra",
    tradition: "Hindustani",
    parts: [part("X", "dha dhi na", "Clap Index Middle"), part("0", "na ti na", "Wave Index Middle")],
  },
  {
    name: "Adi",
    tradition: "Carnatic",
    parts: [part("Laghu", "ta ka dhi mi", "Clap Little Ring Middle"), part("Druta", "ta ka", "Clap Wave"), part("Druta", "ta ka", "Clap Wave")],
  },
];

const beatsIn = (tala: Tala) => tala.parts.reduce((sum, p) => sum + p.bols.length, 0);

export default function TalaDemo() {
  const [index, setIndex] = useState(0);
  const [beat, setBeat] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [tempo, setTempo] = useState(60);
  const tala = TALAS[index];
  const total = beatsIn(tala);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setBeat((b) => (b + 1) % total), 60000 / tempo);
    return () => window.clearInterval(timer);
  }, [playing, tempo, total]);

  const choose = (i: number) => {
    setIndex(i);
    setBeat(0);
  };
  const changeTempo = (delta: number) => setTempo((t) => Math.min(MAX, Math.max(MIN, t + delta)));

  const columns = Math.max(...tala.parts.map((p) => p.bols.length));
  const sign = tala.parts.flatMap((p) => p.signs)[beat];
  let count = 0;

  return (
    <div className="kl-reveal" style={{ flex: "1 1 460px", minWidth: "0", maxWidth: "540px", padding: "clamp(18px, 3vw, 28px)", borderRadius: "28px", background: NV.surface, border: `1.5px solid ${NV.lineGold}`, boxShadow: "0 30px 70px rgba(94,26,38,0.12)", display: "flex", flexDirection: "column", gap: "18px" }}>
      <div role="group" aria-label="Choose a tala" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {TALAS.map((t, i) => (
          <button key={t.name} type="button" className="nv-chip" aria-pressed={i === index} onClick={() => choose(i)}>
            {t.name}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "4px 16px" }}>
        <span style={{ fontFamily: HEADING_FONT, fontSize: "26px", fontWeight: "700", lineHeight: "1.2", color: NV.maroon }}>{tala.name}</span>
        <span style={{ fontSize: "15px", color: NV.muted }}>
          {tala.tradition} · {total} beats
        </span>
      </div>
      {/* Tall enough for the longest tala, so switching doesn't move the controls. */}
      <div style={{ minHeight: "274px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {tala.parts.map((p, pi) => (
          <div key={`${tala.name}-${pi}`} style={{ display: "grid", gridTemplateColumns: `44px repeat(${columns}, minmax(0, 1fr))`, alignItems: "center", gap: "8px" }}>
            <span style={{ fontFamily: p.mark.length > 1 ? undefined : HEADING_FONT, fontSize: p.mark.length > 1 ? "14px" : "20px", fontWeight: "700", color: NV.roseDeep }}>{p.mark}</span>
            {p.bols.map((bol, bi) => {
              const here = count++;
              const on = here === beat;
              return (
                <span key={here} style={{ height: "61px", borderRadius: "14px", border: `1.5px solid ${on ? NV.maroon : NV.line}`, background: on ? NV.maroon : bi === 0 ? NV.band : NV.bg, color: on ? NV.onMaroon : NV.ink, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: "1.2" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700" }}>{bol}</span>
                  <span style={{ fontSize: "13px", color: on ? NV.goldSoft : NV.muted, fontVariantNumeric: "tabular-nums" }}>{here + 1}</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p style={{ margin: "0", padding: "12px 16px", borderRadius: "16px", background: NV.band, display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "16px" }}>
        <span style={{ fontVariantNumeric: "tabular-nums" }}>
          Beat {beat + 1} of {total}
        </span>
        <span style={{ fontWeight: "700", color: NV.roseDeep }}>{sign === "Clap" || sign === "Wave" ? sign : `${sign} finger`}</span>
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
        <button type="button" className="nv-play" onClick={() => setPlaying((v) => !v)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M7 4.5v15l12-7.5z" />}
          </svg>
          {playing ? "Pause" : "Play"}
        </button>
        <span role="group" aria-label="Tempo" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
          <button type="button" className="nv-step" onClick={() => changeTempo(-STEP)} disabled={tempo <= MIN} aria-label="Slower">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h14" />
            </svg>
          </button>
          <output aria-live="polite" style={{ minWidth: "112px", textAlign: "center", fontSize: "16px", fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>
            {tempo} beats/min
          </output>
          <button type="button" className="nv-step" onClick={() => changeTempo(STEP)} disabled={tempo >= MAX} aria-label="Faster">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </span>
      </div>
      <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: NV.muted }}>This preview is silent. On Navaras, every stroke is played on a real tabla or mridangam.</p>
    </div>
  );
}
