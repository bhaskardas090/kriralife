import Link from "next/link";
import type { CSSProperties } from "react";
import ResponsiveNav from "@/components/ResponsiveNav";
import { NAVARAS_URL, ROUTES, WHATSAPP_URL } from "@/lib/site";
import { NV } from "./theme";

// Header and footer of the Navaras landing page.

const navLink: CSSProperties = { display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 14px", borderRadius: "999px", textDecoration: "none", color: NV.ink, fontSize: "15px", fontWeight: "500" };
const footerLink: CSSProperties = { display: "inline-flex", alignItems: "center", minHeight: "44px", color: NV.ink, textDecoration: "none", fontSize: "15px" };
const studioLink: CSSProperties = { color: NV.ink, fontWeight: "700" };

export function NavarasHeader() {
  return (
    <header style={{ position: "sticky", top: "0", zIndex: "20", background: "rgba(255,251,243,0.94)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${NV.line}` }}>
      <nav aria-label="Primary" className="kl-header-nav" style={{ maxWidth: "1200px", margin: "0 auto", padding: "12px clamp(16px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 24px" }}>
        <Link href={ROUTES.home} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", textDecoration: "none" }}>
          <img src="/images/kriralife-logo.png" alt="Kriralife" width="121" height="34" style={{ display: "block", width: "auto", height: "34px" }} decoding="async" />
        </Link>
        <ResponsiveNav
          theme={{ ink: NV.ink, border: NV.lineGold, panelBg: NV.surface }}
          cta={
            <a href={NAVARAS_URL} style={{ ...navLink, padding: "0 18px", marginLeft: "8px", background: NV.saffron, fontWeight: "700" }}>
              Open Navaras
            </a>
          }
        >
          <Link href={ROUTES.home} style={navLink}>
            Home
          </Link>
          <Link href={ROUTES.codeveda} style={navLink}>
            <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "3px", background: "#6B4CF6" }} />
            Codeveda
          </Link>
          <Link href={ROUTES.foreverdays} style={navLink}>
            <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "3px", background: "#B33650" }} />
            ForeverDays
          </Link>
          <Link href={ROUTES.presently} style={navLink}>
            <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "3px", background: "#6CAB4A" }} />
            Presently
          </Link>
          <Link href={ROUTES.navaras} aria-current="page" style={{ ...navLink, color: NV.maroon, background: NV.band, fontWeight: "700" }}>
            <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "3px", background: NV.saffron }} />
            Navaras
          </Link>
        </ResponsiveNav>
      </nav>
    </header>
  );
}

export function NavarasFooter() {
  return (
    <footer style={{ borderTop: `1px solid ${NV.line}` }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "28px clamp(16px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 24px" }}>
        <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: NV.muted }}>
          {"Navaras is made at Kriralife. Also from the studio: "}
          <Link href={ROUTES.codeveda} style={studioLink}>Codeveda</Link>
          {", "}
          <Link href={ROUTES.foreverdays} style={studioLink}>ForeverDays</Link>
          {" and "}
          <Link href={ROUTES.presently} style={studioLink}>Presently</Link>
        </p>
        <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "0 22px" }}>
          <Link href={ROUTES.home} style={footerLink}>
            All products
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={footerLink}>
            Contact
          </a>
          <a href={`${NAVARAS_URL}/privacy`} style={footerLink}>
            Privacy
          </a>
        </nav>
      </div>
    </footer>
  );
}
