import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { NavarasFooter, NavarasHeader } from "@/components/navaras/NavarasChrome";
import TalaDemo from "@/components/navaras/TalaDemo";
import { BODY_FONT, HEADING_FONT, NV } from "@/components/navaras/theme";
import { navarasFonts } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import { NAVARAS_URL, ORG_REF, ROUTES, SITE_NAME, WEBSITE_REF, absoluteUrl } from "@/lib/site";

// Every claim here should match what navaras.in says and does. The section, chapter and quiz counts
// come from navaras.in/natyashastra-hub, so update them when the Hub grows.

const title = "Navaras — Learn the Natyashastra, practise every tala";
const description =
  "Navaras explains the theory of Indian classical dance in simple words, with a free tala metronome played on real tabla and mridangam, and a private practice journal for dancers.";

export const metadata: Metadata = pageMetadata({
  path: ROUTES.navaras,
  title,
  socialTitle: `${title} | ${SITE_NAME}`,
  description,
  keywords: ["Navaras", "Natyashastra", "Indian classical dance theory", "tala metronome", "Teentaal", "Carnatic tala practice", "hasta mudra", "rasa", "dance practice journal"],
});

export const viewport: Viewport = { themeColor: NV.surface };

const HUB_URL = `${NAVARAS_URL}/natyashastra-hub`;
const METRONOME_URL = `${NAVARAS_URL}/tala-metronome`;
const ABHYAS_URL = `${NAVARAS_URL}/abhyas`;

const pageUrl = absoluteUrl(ROUTES.navaras);
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${pageUrl}#app`,
      name: "Navaras",
      url: NAVARAS_URL,
      description,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      screenshot: [
        absoluteUrl("/images/navaras-home.webp"),
        absoluteUrl("/images/navaras-metronome.webp"),
        absoluteUrl("/images/navaras-library.webp"),
        absoluteUrl("/images/navaras-chapter.webp"),
        absoluteUrl("/images/navaras-abhyas.webp"),
      ],
      featureList: [
        "Natyashastra Hub: the theory of Indian classical dance in short chapters",
        "Quizzes and saved progress with a free account",
        "Tala metronome with Hindustani and Carnatic talas",
        "Real tabla and mridangam recordings",
        "Abhyas, a private practice journal",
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
      primaryImageOfPage: absoluteUrl("/images/navaras-home.webp"),
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl(ROUTES.home) },
        { "@type": "ListItem", position: 2, name: "Navaras", item: pageUrl },
      ],
    },
  ],
};

const wrap = { maxWidth: "1200px", margin: "0 auto", padding: "clamp(72px, 9vw, 120px) clamp(16px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 72px" } as const;
const h2 = { margin: "0", fontFamily: HEADING_FONT, fontWeight: "700", fontSize: "clamp(36px, 4.6vw, 58px)", lineHeight: "1.1", letterSpacing: "-0.015em", textWrap: "balance" } as const;
const lead = { margin: "22px 0 0", maxWidth: "480px", fontSize: "19px", lineHeight: "1.6", color: NV.muted } as const;
const checks = { margin: "28px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "14px", fontSize: "17px", lineHeight: "1.5" } as const;
const phone = { padding: "9px", borderRadius: "46px", background: NV.frame } as const;
const shot = { display: "block", width: "100%", height: "auto", borderRadius: "38px" } as const;
const textLink = { display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", marginTop: "24px", fontSize: "17px", fontWeight: "700" } as const;

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Check({ children }: { children: ReactNode }) {
  return (
    <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={NV.rose} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

// From the Rasa chapter: navaras.in/natyashastra-hub/sentiments/rasa
const RASAS = [
  ["Śṛṅgāra", "love"],
  ["Hāsya", "laughter"],
  ["Karuṇa", "compassion"],
  ["Raudra", "fury"],
  ["Vīra", "heroism"],
  ["Bhayānaka", "fear"],
  ["Bībhatsa", "disgust"],
  ["Adbhuta", "wonder"],
];

const SERVICES = [
  { name: "Navaras Dance Company", body: "Live online classical and semi-classical classes, in small groups or one-on-one.", cta: "See classes", path: "/navaras-dance-company" },
  { name: "Navaras Weddings", body: "Sangeet and wedding choreography, even for families spread across countries.", cta: "Plan a sangeet", path: "/navaras-weddings" },
  { name: "Navaras Dresses", body: "Costume rentals and custom stitching for stage, sangeet and arangetram.", cta: "Browse costumes", path: "/navaras-dresses" },
];

export default function NavarasPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <div className={`page-navaras ${navarasFonts}`} style={{ width: "100%", background: NV.bg, color: NV.ink, fontFamily: BODY_FONT }}>
        <NavarasHeader />
        <main id="main">
          <section style={{ position: "relative", overflow: "hidden", background: `linear-gradient(135deg, ${NV.maroonDeep}, ${NV.maroon} 60%, #6B2E28)`, color: NV.onMaroon }}>
            <img src="/images/navaras-mandala.svg" alt="" width="760" height="760" style={{ position: "absolute", right: "-200px", top: "-180px", width: "760px", height: "760px", maxWidth: "none", opacity: "0.14" }} decoding="async" />
            <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", padding: "clamp(40px, 6vw, 80px) clamp(16px, 4vw, 40px) clamp(56px, 7vw, 96px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 64px" }}>
              <div style={{ flex: "1 1 460px", minWidth: "0" }}>
                <div className="kl-in" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ width: "64px", height: "64px", flex: "none", borderRadius: "16px", background: NV.surface, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img src="/images/navaras-icon.webp" alt="Navaras logo" width="50" height="50" style={{ display: "block", width: "50px", height: "50px" }} decoding="async" />
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontFamily: HEADING_FONT, fontSize: "30px", fontWeight: "700", lineHeight: "1.1" }}>Navaras</span>
                    <span lang="sa" style={{ fontSize: "16px", color: NV.goldSoft }}>नाट्यशास्त्र · ताल</span>
                  </div>
                </div>
                <h1 className="kl-in" style={{ animationDelay: "90ms", margin: "32px 0 0", fontFamily: HEADING_FONT, fontWeight: "700", fontSize: "clamp(42px, 5.4vw, 70px)", lineHeight: "1.08", letterSpacing: "-0.015em" }}>
                  {"Learn the "}
                  <span style={{ color: NV.goldSoft }}>Natyashastra.</span>
                  {" Keep time in every "}
                  <span style={{ color: NV.goldSoft }}>tala.</span>
                </h1>
                <p className="kl-in" style={{ animationDelay: "180ms", margin: "24px 0 0", maxWidth: "520px", fontSize: "clamp(18px, 1.5vw, 21px)", lineHeight: "1.6", color: NV.onMaroonMuted }}>
                  The theory of Indian classical dance in simple words, a metronome played on real tabla and mridangam, and a journal for your daily practice.
                </p>
                <div className="kl-in" style={{ animationDelay: "270ms", display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "34px" }}>
                  <a href={NAVARAS_URL} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "54px", padding: "0 26px", borderRadius: "999px", background: NV.saffron, color: NV.ink, textDecoration: "none", fontWeight: "700", fontSize: "18px" }}>
                    Open Navaras
                    <Arrow />
                  </a>
                  <a href="#tala" style={{ display: "inline-flex", alignItems: "center", minHeight: "54px", padding: "0 24px", borderRadius: "999px", color: NV.onMaroon, border: "1.5px solid rgba(255,246,226,0.5)", textDecoration: "none", fontWeight: "700", fontSize: "18px" }}>
                    Try a tala
                  </a>
                </div>
                <p className="kl-in" style={{ animationDelay: "340ms", margin: "22px 0 0", fontSize: "16px", color: NV.onMaroonMuted }}>
                  On the web, for phone and computer · Free to read
                </p>
              </div>
              <div style={{ flex: "1 1 460px", minWidth: "0", display: "flex", justifyContent: "center" }}>
                <div style={{ position: "relative", width: "100%", maxWidth: "500px", height: "620px" }}>
                  <div className="kl-float" style={{ ...phone, animationDuration: "9s", animationDelay: "-3s", position: "absolute", left: "0", top: "84px", width: "236px", maxWidth: "62%", boxShadow: "0 30px 60px rgba(20,4,8,0.35)", transform: "rotate(-7deg)" }}>
                    <img src="/images/navaras-library.webp" alt="Navaras Natyashastra Hub library: sections such as Foundations of Indian Classical Dance and Classical Dances of India, each with its chapters and quiz" style={shot} width="920" height="1840" decoding="async" />
                  </div>
                  <div className="kl-float" style={{ ...phone, animationDuration: "8s", position: "absolute", right: "2%", top: "0", zIndex: "2", width: "286px", maxWidth: "78%", boxShadow: "0 40px 80px rgba(20,4,8,0.45)" }}>
                    <img src="/images/navaras-metronome.webp" alt="Navaras tala metronome on Teentaal: the theka, and a pair of hands showing the clap on beat 1 of 16" style={shot} width="920" height="1840" fetchPriority="high" decoding="async" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="tala" style={{ scrollMarginTop: "72px", ...wrap }}>
            <div style={{ flex: "1 1 380px", minWidth: "0" }}>
              <h2 style={h2}>Know where every clap and wave falls.</h2>
              <p style={lead}>
                Pick a tala and Navaras plays its theka or sollu stroke by stroke, while a pair of hands shows you when to clap, count and wave.
              </p>
              <ul style={checks}>
                <Check>Hindustani talas from Dadra to Teentaal, the five Chapus and all 35 Suladi talas</Check>
                <Check>Every bol and sollu from real tabla and mridangam recordings</Check>
                <Check>30 to 120 beats a minute, at 0.5×, 1×, 2× or 4×</Check>
              </ul>
              <a href={METRONOME_URL} style={textLink}>
                Open the full metronome
                <Arrow />
              </a>
            </div>
            <TalaDemo />
          </section>

          <section style={{ background: NV.surface, borderTop: `1px solid ${NV.line}`, borderBottom: `1px solid ${NV.line}` }}>
            <div style={{ ...wrap, flexWrap: "wrap-reverse" }}>
              <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", justifyContent: "center" }}>
                <div className="kl-float" style={{ ...phone, animationDuration: "8s", width: "300px", maxWidth: "86%", boxShadow: "0 40px 80px rgba(94,26,38,0.2)", transform: "rotate(-2deg)" }}>
                  <img src="/images/navaras-chapter.webp" alt="A Navaras chapter, Asamyukta Hasta: the 28 single-hand gestures, with the shloka in Sanskrit and its transliteration" style={shot} width="920" height="1840" loading="lazy" decoding="async" />
                </div>
              </div>
              <div style={{ flex: "1 1 420px", minWidth: "0" }}>
                <h2 style={h2}>The Natyashastra, one concept at a time.</h2>
                <p style={lead}>
                  The Hub has 79 chapters in 11 sections, from the origins of dance to hasta mudras, abhinaya and the Kathak gharanas, with the original shlokas alongside.
                </p>
                <ul style={checks}>
                  <Check>Every chapter, photo and video is open to read, with no account</Check>
                  <Check>A free account saves your progress and opens the 10 quizzes</Check>
                </ul>
                <p style={{ margin: "30px 0 0", fontSize: "17px", fontWeight: "700" }}>The eight rasas, from the Rasa chapter</p>
                <ul aria-label="The eight rasas" style={{ margin: "12px 0 0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {RASAS.map(([name, meaning]) => (
                    <li key={name} style={{ display: "inline-flex", alignItems: "baseline", gap: "8px", padding: "7px 14px", borderRadius: "999px", background: NV.band, fontSize: "16px" }}>
                      <span lang="sa-Latn" style={{ fontWeight: "700", color: NV.maroon }}>{name}</span>
                      <span style={{ color: NV.muted }}>{meaning}</span>
                    </li>
                  ))}
                </ul>
                <a href={HUB_URL} style={textLink}>
                  Explore the Hub
                  <Arrow />
                </a>
              </div>
            </div>
          </section>

          <section style={wrap}>
            <div style={{ flex: "1 1 400px", minWidth: "0" }}>
              <h2 style={h2}>Keep a journal of your riyaz.</h2>
              <p style={lead}>
                Abhyas is a practice diary for every dancer, in any style. Write what you practised, how it went and what to work on next.
              </p>
              <ul style={checks}>
                <Check>Log a session straight from the metronome, with the time filled in</Check>
                <Check>See your last seven days and keep your streak going</Check>
                <Check>Free with a Navaras login, and only you can see it</Check>
              </ul>
              <a href={ABHYAS_URL} style={textLink}>
                See Abhyas
                <Arrow />
              </a>
            </div>
            <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", justifyContent: "center" }}>
              <div className="kl-float" style={{ ...phone, animationDuration: "8s", width: "300px", maxWidth: "86%", boxShadow: "0 40px 80px rgba(94,26,38,0.2)", transform: "rotate(2deg)" }}>
                <img src="/images/navaras-abhyas.webp" alt="Abhyas, the Navaras practice journal, with an example entry: 45 minutes, Great, and a note for next time" style={shot} width="920" height="1840" loading="lazy" decoding="async" />
              </div>
            </div>
          </section>

          <section style={{ background: NV.band }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(64px, 8vw, 104px) clamp(16px, 4vw, 40px)" }}>
              <h2 style={h2}>Classes, weddings and costumes, too.</h2>
              <ul style={{ margin: "40px 0 0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "28px 48px" }}>
                {SERVICES.map((s) => (
                  <li key={s.name} style={{ flex: "1 1 260px", minWidth: "0", paddingTop: "20px", borderTop: `2px solid ${NV.lineGold}` }}>
                    <h3 style={{ margin: "0", fontFamily: HEADING_FONT, fontSize: "24px", fontWeight: "700", lineHeight: "1.2", color: NV.maroon }}>{s.name}</h3>
                    <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.55", color: NV.muted }}>{s.body}</p>
                    <a href={`${NAVARAS_URL}${s.path}`} style={{ ...textLink, marginTop: "8px", color: NV.roseDeep }}>
                      {s.cta}
                      <Arrow />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section style={{ position: "relative", overflow: "hidden", background: NV.maroon, color: NV.onMaroon, textAlign: "center" }}>
            <img src="/images/navaras-mandala.svg" alt="" width="640" height="640" style={{ position: "absolute", left: "50%", top: "50%", width: "640px", height: "640px", maxWidth: "none", transform: "translate(-50%, -50%)", opacity: "0.12" }} loading="lazy" decoding="async" />
            <div style={{ position: "relative", maxWidth: "760px", margin: "0 auto", padding: "clamp(72px, 9vw, 120px) clamp(16px, 4vw, 40px)" }}>
              <h2 style={{ ...h2, fontSize: "clamp(40px, 5.6vw, 68px)" }}>Start with one chapter, or one tala.</h2>
              <p style={{ margin: "18px 0 0", fontSize: "19px", lineHeight: "1.6", color: NV.onMaroonMuted }}>Navaras opens in your browser. Reading and the metronome are free.</p>
              <div style={{ marginTop: "32px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
                <a href={NAVARAS_URL} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "56px", padding: "0 28px", borderRadius: "999px", background: NV.saffron, color: NV.ink, textDecoration: "none", fontWeight: "700", fontSize: "18px" }}>
                  Open navaras.in
                  <Arrow />
                </a>
              </div>
            </div>
          </section>
        </main>
        <NavarasFooter />
      </div>
    </>
  );
}
