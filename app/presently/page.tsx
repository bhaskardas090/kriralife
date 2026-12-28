import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import OverLimitDemo from "@/components/presently/OverLimitDemo";
import { PresentlyFooter, PresentlyHeader } from "@/components/presently/PresentlyChrome";
import PresentlyMark from "@/components/presently/PresentlyMark";
import SessionPlanner from "@/components/presently/SessionPlanner";
import { BODY_FONT, HEADING_FONT, PR } from "@/components/presently/theme";
import { presentlyFonts } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, ORG_REF, ROUTES, SITE_NAME, WEBSITE_REF, absoluteUrl } from "@/lib/site";

// Every claim here should match what the Presently apps for Android and iPhone do (ai-projects/presently, shared/rules.md).
// The app isn't in the stores yet: when it is, swap the early-access email for the store links. The pictures are the app's
// own screens, from design/store/captures there.

const title = "Presently — Screen time limits for the apps that pull you in";
const description =
  "Less scrolling, more living. Presently gives your most distracting apps a time limit for each part of the day, steps in calmly when it runs out, and keeps your usage on your phone.";

export const metadata: Metadata = pageMetadata({
  path: ROUTES.presently,
  title,
  socialTitle: `${title} | ${SITE_NAME}`,
  description,
  keywords: ["Presently", "screen time app", "app time limits", "stop doomscrolling", "digital wellbeing", "app blocker for iPhone", "app blocker for Android", "mindful phone use", "focus app"],
});

export const viewport: Viewport = { themeColor: PR.bg };

const EARLY_ACCESS = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Presently early access")}`;

const pageUrl = absoluteUrl(ROUTES.presently);
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MobileApplication",
      "@id": `${pageUrl}#app`,
      name: "Presently",
      alternateName: "Presently — Be Present. Less scrolling. More living.",
      url: pageUrl,
      description,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android, iOS",
      screenshot: [
        absoluteUrl("/images/presently-home.webp"),
        absoluteUrl("/images/presently-over-limit.webp"),
        absoluteUrl("/images/presently-stats-week.webp"),
        absoluteUrl("/images/presently-focus.webp"),
        absoluteUrl("/images/presently-journal.webp"),
      ],
      featureList: [
        "Time limits for chosen apps in three daily sessions",
        "A calm block screen when a session's time runs out",
        "More time only at a cost: short videos or a PIN extension",
        "A companion that shows a daily score and mood",
        "Focus with every other app closed, with calm sounds",
        "A journal of what you got done",
        "Day, week and month stats",
        "No account; usage stays on the phone",
      ],
      publisher: ORG_REF,
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: WEBSITE_REF,
      about: { "@id": `${pageUrl}#app` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      primaryImageOfPage: absoluteUrl("/images/presently-home.webp"),
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl(ROUTES.home) },
        { "@type": "ListItem", position: 2, name: "Presently", item: pageUrl },
      ],
    },
  ],
};

const eyebrow = { margin: "0", fontSize: "13px", fontWeight: "800", letterSpacing: "0.08em", textTransform: "uppercase", color: PR.muted } as const;
const h2 = { margin: "14px 0 0", fontFamily: HEADING_FONT, fontWeight: "900", fontSize: "clamp(38px, 5vw, 64px)", lineHeight: "1.04", letterSpacing: "-0.025em" } as const;
const lead = { margin: "22px 0 0", maxWidth: "460px", fontSize: "18px", lineHeight: "1.6", color: PR.muted } as const;
const tryIt = { margin: "18px 0 0", fontSize: "15px", fontWeight: "700", color: PR.primaryDark } as const;
const phone = { padding: "8px", borderRadius: "44px", background: PR.frame } as const;
const shot = { display: "block", width: "100%", height: "auto", borderRadius: "37px" } as const;

function Check({ children }: { children: ReactNode }) {
  return (
    <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={PR.primary} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}>
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

const MOODS = [
  { mood: "Very happy", range: "90–100", bg: PR.accent, ink: PR.onAccent },
  { mood: "Happy", range: "75–89", bg: PR.accent, ink: PR.onAccent },
  { mood: "Okay", range: "50–74", bg: PR.primaryContainer, ink: PR.onPrimaryContainer },
  { mood: "Tired", range: "25–49", bg: PR.morning, ink: PR.onWarmContainer },
  { mood: "Sad", range: "10–24", bg: PR.evening, ink: PR.eveningInk },
  { mood: "Angry", range: "0–9", bg: PR.warmContainer, ink: PR.onWarmContainer },
];

const PROMISES = [
  {
    title: "No account",
    body: "No sign-up and no login. Open it and start.",
    icon: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0M4 4l16 16" />,
  },
  {
    title: "Nothing uploaded",
    body: "Your apps, screen time, sessions and scores never leave your phone.",
    icon: <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 18h2" />,
  },
  {
    title: "Ads only when you ask",
    body: "The only ads are the short videos you choose to watch, for more time or a new companion. They never receive your usage data.",
    icon: <path d="M3 5h18v14H3zM10 9.5v5l4-2.5z" />,
  },
  {
    title: "Yours to keep or delete",
    body: "Export everything to a file, or delete it all from Settings.",
    icon: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />,
  },
];

export default function PresentlyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <div className={`page-presently ${presentlyFonts}`} style={{ width: "100%", background: PR.bg, color: PR.ink, fontFamily: BODY_FONT }}>
        <PresentlyHeader current="app" />
        <main id="main">
          <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(40px, 6vw, 80px) clamp(16px, 4vw, 40px) clamp(56px, 7vw, 96px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 64px" }}>
            <div style={{ flex: "1 1 460px", minWidth: "0" }}>
              <div className="kl-in" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <PresentlyMark id="pr-hero-icon" size={64} title="Presently app icon" style={{ borderRadius: "16px", boxShadow: "0 12px 28px rgba(63,111,104,0.24)" }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontFamily: HEADING_FONT, fontSize: "30px", fontWeight: "900", lineHeight: "1", letterSpacing: "-0.02em" }}>Presently</span>
                  <span style={{ fontSize: "14px", color: PR.muted }}>Be present.</span>
                </div>
              </div>
              <h1 className="kl-in" style={{ animationDelay: "90ms", margin: "32px 0 0", fontFamily: HEADING_FONT, fontWeight: "900", fontSize: "clamp(46px, 6.2vw, 80px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>
                Less scrolling.
                <br />
                <span className="pr-mark">More living.</span>
              </h1>
              <p className="kl-in" style={{ animationDelay: "180ms", margin: "26px 0 0", maxWidth: "520px", fontSize: "clamp(17px, 1.5vw, 20px)", lineHeight: "1.6", color: PR.muted }}>
                Presently gives the apps that pull you in a set amount of time for each part of the day — and calmly steps in when it runs out. No account, and your usage never leaves your phone.
              </p>
              <div className="kl-in" style={{ animationDelay: "270ms", display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "34px" }}>
                <a href="#get" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "54px", padding: "0 26px", borderRadius: "999px", background: PR.primary, color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", boxShadow: "0 10px 24px rgba(63,111,104,0.25)" }}>
                  Get Presently
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a href="#how" style={{ display: "inline-flex", alignItems: "center", minHeight: "54px", padding: "0 24px", borderRadius: "999px", background: PR.surface, color: PR.ink, border: `1px solid ${PR.outline}`, textDecoration: "none", fontWeight: "700", fontSize: "17px" }}>
                  See how it works
                </a>
              </div>
              <p className="kl-in" style={{ animationDelay: "340ms", margin: "22px 0 0", fontSize: "14px", color: PR.muted }}>
                For iPhone and Android · Coming soon
              </p>
            </div>
            <div style={{ flex: "1 1 480px", minWidth: "0", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", width: "100%", maxWidth: "520px", height: "640px" }}>
                <div className="kl-float" style={{ ...phone, animationDuration: "9s", animationDelay: "-3s", position: "absolute", left: "0", top: "70px", width: "236px", maxWidth: "62%", borderRadius: "40px", boxShadow: "0 30px 60px rgba(40,60,50,0.18)", transform: "rotate(-7deg)" }}>
                  <img src="/images/presently-over-limit.webp" alt="Presently's over-limit screen: You're 11 min past your Afternoon limit, with options to watch a video, extend with PIN or close" style={{ ...shot, borderRadius: "33px" }} width="920" height="1999" decoding="async" />
                </div>
                <div className="kl-float" style={{ ...phone, animationDuration: "8s", position: "absolute", right: "2%", top: "0", zIndex: "2", width: "290px", maxWidth: "78%", padding: "9px", borderRadius: "48px", boxShadow: "0 40px 80px rgba(40,60,50,0.25)" }}>
                  <img src="/images/presently-home.webp" alt="Presently Home: the companion is happy with a score of 89 out of 100, and today's sessions below" style={{ ...shot, borderRadius: "40px" }} width="920" height="1999" fetchPriority="high" decoding="async" />
                </div>
                <div className="kl-float-sm" style={{ animationDelay: "-2s", position: "absolute", left: "0", bottom: "28px", zIndex: "3", width: "290px", maxWidth: "86%", padding: "14px 16px", borderRadius: "22px", background: PR.surface, boxShadow: "0 18px 44px rgba(40,60,50,0.16)", display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <span aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none", borderRadius: "12px", background: PR.morning, color: PR.warm, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 8V5M5.6 10.6 4.2 9.2M18.4 10.6l1.4-1.4M3 21h18" />
                    </svg>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontSize: "13px", fontWeight: "700", color: PR.primary }}>Morning · Completed</span>
                    <span aria-hidden="true" style={{ display: "block", height: "7px", borderRadius: "999px", background: PR.surfaceLow, overflow: "hidden" }}>
                      <span style={{ display: "block", width: "73%", height: "100%", borderRadius: "999px", background: PR.primary }} />
                    </span>
                    <span style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "2px 8px", fontSize: "14px" }}>
                      <span style={{ color: PR.muted }}>22 of 30 min</span>
                      <span style={{ fontWeight: "700", color: PR.primary }}>Within limit</span>
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </section>

          <div style={{ borderTop: `1px solid ${PR.line}`, borderBottom: `1px solid ${PR.line}`, background: PR.surface }}>
            <p className="kl-reveal" style={{ maxWidth: "1200px", margin: "0 auto", padding: "26px clamp(16px, 4vw, 40px)", textAlign: "center", fontFamily: HEADING_FONT, fontWeight: "800", fontSize: "clamp(20px, 2.4vw, 30px)", lineHeight: "1.4", letterSpacing: "-0.01em" }}>
              <span style={{ fontSize: "0.6em", fontWeight: "800", letterSpacing: "0.08em", textTransform: "uppercase", color: PR.muted, verticalAlign: "0.2em", marginRight: "10px" }}>More time for</span>
              {"reading "}
              <span style={{ color: PR.outline }}>·</span>
              {" "}
              <span style={{ color: PR.primary }}>walks</span>
              {" "}
              <span style={{ color: PR.outline }}>·</span>
              {" family "}
              <span style={{ color: PR.outline }}>·</span>
              {" "}
              <span style={{ color: PR.eveningInk }}>sleep</span>
              {" "}
              <span style={{ color: PR.outline }}>·</span>
              {" friends "}
              <span style={{ color: PR.outline }}>·</span>
              {" "}
              <span style={{ color: PR.warm }}>cooking</span>
              {" "}
              <span style={{ color: PR.outline }}>·</span>
              {" focus "}
              <span style={{ color: PR.outline }}>·</span>
              {" "}
              <span style={{ color: "#4E8A35" }}>living</span>
            </p>
          </div>

          <section id="how" style={{ scrollMarginTop: "80px", maxWidth: "1200px", margin: "0 auto", padding: "clamp(72px, 9vw, 120px) clamp(16px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 72px" }}>
            <div style={{ flex: "1 1 380px", minWidth: "0" }}>
              <p style={eyebrow}>Three sessions a day</p>
              <h2 style={h2}>
                {"Every part of the day gets "}
                <span className="pr-mark">its own limit.</span>
              </h2>
              <p style={lead}>
                Pick the apps that pull you in. Presently splits the day into Morning, Afternoon and Evening, and you choose how much time those apps get in each. Thirty minutes is a good place to start.
              </p>
              <p style={tryIt}>Try it — set your allowances.</p>
            </div>
            <SessionPlanner />
          </section>

          <section style={{ background: PR.surface, borderTop: `1px solid ${PR.line}`, borderBottom: `1px solid ${PR.line}` }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(72px, 9vw, 120px) clamp(16px, 4vw, 40px)", display: "flex", flexWrap: "wrap-reverse", alignItems: "center", gap: "48px 72px" }}>
              <div style={{ flex: "1 1 480px", minWidth: "0", display: "flex", justifyContent: "center" }}>
                <OverLimitDemo />
              </div>
              <div style={{ flex: "1 1 380px", minWidth: "0" }}>
                <p style={eyebrow}>When time&apos;s up</p>
                <h2 style={h2}>
                  {"A calm stop, "}
                  <span className="pr-mark">never a trap.</span>
                </h2>
                <p style={lead}>
                  When a session&apos;s time runs out, Presently calmly covers the apps you chose. You can still keep going — but every way to keep going has a real cost.
                </p>
                <ul style={{ margin: "28px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "14px", fontSize: "16px", lineHeight: "1.5" }}>
                  <Check>Watch a short video for 5 more minutes. The next 5 take two videos, then three.</Check>
                  <Check>Extend with your PIN when it really matters. It costs half a point a minute, once a day.</Check>
                  <Check>Or close the app and get back to your day.</Check>
                  <Check>It never locks you out. There&apos;s always a way through.</Check>
                </ul>
                <p style={{ ...tryIt, marginTop: "26px" }}>Go on — try to keep scrolling.</p>
              </div>
            </div>
          </section>

          <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(72px, 9vw, 120px) clamp(16px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 72px" }}>
            <div style={{ flex: "1 1 380px", minWidth: "0" }}>
              <p style={eyebrow}>Score · Mood</p>
              <h2 style={h2}>
                {"An honest little "}
                <span className="pr-mark">companion.</span>
              </h2>
              <p style={lead}>
                A sprout keeps you company on Home. It turns your day into a score out of 100 and a mood to match — glowing when you stay within your time, tired or sad when the day goes far over. It states the facts and never shames you.
              </p>
              <p style={{ ...lead, marginTop: "14px" }}>
                Rather have a fox, a cat, a panda or a bunny? Three short videos bring one along for a week.
              </p>
              <ul aria-label="Moods and the scores they come from" style={{ margin: "26px 0 0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {MOODS.map((m) => (
                  <li key={m.mood} style={{ display: "inline-flex", alignItems: "baseline", gap: "8px", minHeight: "38px", padding: "8px 14px", borderRadius: "999px", background: m.bg, color: m.ink, fontSize: "15px" }}>
                    <span style={{ fontWeight: "800" }}>{m.mood}</span>
                    <span style={{ fontVariantNumeric: "tabular-nums", opacity: "0.85" }}>{m.range}</span>
                  </li>
                ))}
              </ul>
              <p style={{ margin: "22px 0 0", maxWidth: "460px", fontSize: "15px", lineHeight: "1.6", color: PR.muted }}>
                No streaks, badges or levels — just an honest read on the day. With no data, it says so instead of guessing.
              </p>
            </div>
            <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", justifyContent: "center" }}>
              <div className="kl-float" style={{ ...phone, animationDuration: "8s", width: "300px", maxWidth: "86%", padding: "9px", borderRadius: "48px", boxShadow: "0 40px 80px rgba(40,60,50,0.22)", transform: "rotate(2deg)" }}>
                <img src="/images/presently-stats-week.webp" alt="Presently Stats, Week view: average score 92, up 10, better than last week, with 1 h 12 min of screen time a day, a day-by-day chart and the most used apps" style={{ ...shot, borderRadius: "40px" }} width="920" height="1999" loading="lazy" decoding="async" />
              </div>
            </div>
          </section>

          <section style={{ background: PR.band, padding: "clamp(72px, 9vw, 120px) 0" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(16px, 4vw, 40px)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 48px" }}>
                <div style={{ flex: "1 1 520px", minWidth: "0" }}>
                  <p style={eyebrow}>A closer look</p>
                  <h2 style={h2}>Built to be put down.</h2>
                </div>
                <p style={{ flex: "0 1 380px", margin: "0", fontSize: "18px", lineHeight: "1.6", color: PR.muted }}>
                  Soft colours, plain words and nothing to chase — a clear view of your day, so you can close the app and get on with it.
                </p>
              </div>
              <div style={{ marginTop: "52px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "40px 32px" }}>
                {[
                  { src: "/images/presently-focus.webp", alt: "Presently Focus: 25 minutes left, with the companion reading by a lake at dusk", title: "Focus, all else closed", body: "Your other apps stay closed until you're done, with rain, waves or soft music if you like.", delay: "0s" },
                  { src: "/images/presently-journal.webp", alt: "Presently Journal: 2 h 35 min focused in the last 7 days, a calendar, and what got done in each focus", title: "What you got done", body: "Write or say what you finished after a focus. A calendar brings back any day.", delay: "-5.3s" },
                  { src: "/images/presently-stats-month.webp", alt: "Presently Stats, Month view: a December calendar with each day's score, and an average of 76", title: "A month at a glance", body: "Every day's score on one calendar, compared fairly with last month.", delay: "-2.7s" },
                ].map((f) => (
                  <figure key={f.src} className="kl-reveal" style={{ margin: "0", flex: "0 1 300px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px" }}>
                    <div className="kl-float" style={{ ...phone, animationDuration: "8s", animationDelay: f.delay, width: "100%", maxWidth: "280px", boxShadow: "0 30px 60px rgba(40,60,50,0.18)" }}>
                      <img src={f.src} alt={f.alt} style={shot} width="920" height="1999" loading="lazy" decoding="async" />
                    </div>
                    <figcaption style={{ textAlign: "center" }}>
                      <span style={{ display: "block", fontFamily: HEADING_FONT, fontSize: "24px", fontWeight: "800" }}>{f.title}</span>
                      <span style={{ display: "block", marginTop: "6px", fontSize: "15px", lineHeight: "1.5", color: PR.muted }}>{f.body}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="privacy-title" style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(72px, 9vw, 120px) clamp(16px, 4vw, 40px) 0" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 48px" }}>
              <div style={{ flex: "1 1 520px", minWidth: "0" }}>
                <p style={eyebrow}>Privacy</p>
                <h2 id="privacy-title" style={h2}>
                  {"Your usage "}
                  <span className="pr-mark">stays on your phone.</span>
                </h2>
              </div>
              <p style={{ flex: "0 1 380px", margin: "0", fontSize: "18px", lineHeight: "1.6", color: PR.muted }}>
                Presently has no account and no cloud. It works entirely on your phone.{" "}
                <Link href={ROUTES.presentlyPrivacy} style={{ fontWeight: "700" }}>Read the privacy policy</Link>
              </p>
            </div>
            <ul style={{ margin: "44px 0 0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "16px" }}>
              {PROMISES.map((p) => (
                <li key={p.title} className="kl-reveal" style={{ flex: "1 1 240px", minWidth: "0", padding: "24px", borderRadius: "26px", background: PR.surface, border: `1px solid ${PR.line}` }}>
                  <span aria-hidden="true" style={{ width: "44px", height: "44px", borderRadius: "14px", background: PR.accent, color: PR.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {p.icon}
                    </svg>
                  </span>
                  <p style={{ margin: "16px 0 0", fontFamily: HEADING_FONT, fontSize: "20px", fontWeight: "800" }}>{p.title}</p>
                  <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.55", color: PR.muted }}>{p.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="get" style={{ scrollMarginTop: "80px", padding: "clamp(72px, 9vw, 120px) clamp(16px, 4vw, 40px)" }}>
            <div className="kl-reveal" style={{ maxWidth: "960px", margin: "0 auto", padding: "clamp(40px, 6vw, 72px) clamp(24px, 5vw, 64px)", borderRadius: "44px", background: PR.surface, boxShadow: "0 30px 80px rgba(40,60,50,0.10)", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <PresentlyMark id="pr-get-icon" size={112} title="Presently app icon" className="kl-float-sm" style={{ borderRadius: "28px", boxShadow: "0 18px 40px rgba(63,111,104,0.28)" }} />
              <h2 style={{ ...h2, margin: "30px 0 0", fontSize: "clamp(40px, 5.6vw, 72px)" }}>
                {"Take your time "}
                <span className="pr-mark">back.</span>
              </h2>
              <p style={{ margin: "18px 0 0", maxWidth: "480px", fontSize: "18px", lineHeight: "1.6", color: PR.muted }}>
                Presently is coming to the App Store and Google Play. Want to try it before then? Ask for early access.
              </p>
              <div style={{ marginTop: "32px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
                <a href={EARLY_ACCESS} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "56px", padding: "0 28px", borderRadius: "999px", background: PR.primary, color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", boxShadow: "0 10px 24px rgba(63,111,104,0.25)" }}>
                  Ask for early access
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
              <p style={{ margin: "18px 0 0", fontSize: "14px", color: PR.muted }}>
                For iPhone and Android · Free, with short videos only if you choose them
              </p>
            </div>
          </section>
        </main>
        <PresentlyFooter current="app" />
      </div>
    </>
  );
}
