import Link from "next/link";
import type { CSSProperties } from "react";
import ResponsiveNav from "@/components/ResponsiveNav";
import { ROUTES, WHATSAPP_URL } from "@/lib/site";
import { PR } from "./theme";

// Header and footer shared by the Presently landing page and its privacy policy.

const navLink: CSSProperties = { display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 14px", borderRadius: "999px", textDecoration: "none", color: "#3F4945", fontSize: "15px", fontWeight: "600" };
const footerLink: CSSProperties = { display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#3F4945", textDecoration: "none", fontSize: "15px" };

export function PresentlyHeader({ current }: { current: "app" | "privacy" }) {
  return (
    <header style={{ position: "sticky", top: "0", zIndex: "20", background: "rgba(247,243,234,0.92)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${PR.line}` }}>
      <nav aria-label="Primary" className="kl-header-nav" style={{ maxWidth: "1200px", margin: "0 auto", padding: "12px clamp(16px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 24px" }}>
        <Link href={ROUTES.home} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", textDecoration: "none" }}>
          <img src="/images/kriralife-logo.png" alt="Kriralife" width="121" height="34" style={{ display: "block", width: "auto", height: "34px" }} decoding="async" />
        </Link>
        <ResponsiveNav
          theme={{ ink: PR.ink, border: PR.outline, panelBg: PR.bg }}
          cta={
            <Link href={`${ROUTES.presently}#get`} style={{ ...navLink, padding: "0 18px", marginLeft: "8px", color: "#FFFFFF", background: PR.primary, fontWeight: "700" }}>
              Get the app
            </Link>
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
          <Link href={ROUTES.presently} aria-current={current === "app" ? "page" : undefined} style={{ ...navLink, color: PR.primaryDark, background: PR.accent, fontWeight: "700" }}>
            <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "3px", background: PR.leaf }} />
            Presently
          </Link>
          <Link href={ROUTES.navaras} style={navLink}>
            <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "3px", background: "#E89A2C" }} />
            Navaras
          </Link>
        </ResponsiveNav>
      </nav>
    </header>
  );
}

export function PresentlyFooter({ current }: { current: "app" | "privacy" }) {
  return (
    <footer style={{ borderTop: `1px solid ${PR.line}` }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "28px clamp(16px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 24px" }}>
        <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.6", color: PR.muted }}>
          {"Presently is made by Bhaskar Das at Kriralife. Also from the studio: "}
          <Link href={ROUTES.codeveda} style={{ color: PR.ink, fontWeight: "700" }}>
            Codeveda
          </Link>
          {", "}
          <Link href={ROUTES.foreverdays} style={{ color: PR.ink, fontWeight: "700" }}>
            ForeverDays
          </Link>
          {" and "}
          <Link href={ROUTES.navaras} style={{ color: PR.ink, fontWeight: "700" }}>
            Navaras
          </Link>
        </p>
        <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "0 22px" }}>
          <Link href={ROUTES.home} style={footerLink}>
            All products
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={footerLink}>
            Contact
          </a>
          <Link href={ROUTES.presentlyPrivacy} aria-current={current === "privacy" ? "page" : undefined} style={footerLink}>
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
