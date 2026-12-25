import Link from "next/link";
import type { CSSProperties } from "react";
import { CONTACT_EMAIL, ROUTES, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/site";

const footerLink: CSSProperties = { display: "inline-flex", alignItems: "center", minHeight: "40px", color: "#E6ECF3", textDecoration: "none", fontSize: "15px" };
const columnHeading: CSSProperties = { margin: "0 0 8px", fontSize: "12px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "#A9B6C9" };
const legalLink: CSSProperties = { display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#A9B6C9", textDecoration: "none", fontSize: "14px" };
const list: CSSProperties = { margin: "0", padding: "0", listStyle: "none" };
const column: CSSProperties = { flex: "1 1 150px", minWidth: "0" };

export default function SiteFooter() {
  return (
    <footer id="contact" style={{ background: "#12203A", color: "#FFFFFF" }}>
      <div aria-hidden="true" style={{ display: "flex", height: "6px" }}>
        <span style={{ flex: "1", background: "#1BA982" }} />
        <span style={{ flex: "1", background: "#0780F0" }} />
        <span style={{ flex: "1", background: "#FEAE33" }} />
      </div>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(64px, 8vw, 104px) clamp(16px, 4vw, 40px) 36px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "32px" }}>
          <div style={{ flex: "1 1 560px", minWidth: "0" }}>
            <p style={{ margin: "0", fontSize: "13px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "#8FDF73" }}>
              Get in touch
            </p>
            <h2 style={{ margin: "14px 0 0", maxWidth: "18ch", fontFamily: "var(--font-nunito), var(--font-nunito-sans), sans-serif", fontWeight: "900", fontSize: "clamp(34px, 4.4vw, 58px)", lineHeight: "1.04", letterSpacing: "-0.03em", color: "#FFFFFF" }}>
              Ideas, feedback or a bug to report? We'd love to hear it.
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "100%" }}>
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "58px", padding: "0 28px", borderRadius: "999px", background: "#FEAE33", color: "#1B2A44", textDecoration: "none", fontWeight: "800", fontSize: "17px", maxWidth: "100%", overflowWrap: "anywhere" }}>
              {CONTACT_EMAIL}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "58px", padding: "0 28px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.28)", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true" style={{ flexShrink: 0 }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Message on WhatsApp
            </a>
          </div>
        </div>
        <div style={{ marginTop: "72px", paddingTop: "48px", borderTop: "1px solid rgba(255,255,255,0.12)", display: "flex", flexWrap: "wrap", gap: "40px 48px" }}>
          <div style={{ flex: "2 1 300px", minWidth: "0" }}>
            <Link href={ROUTES.home} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", textDecoration: "none" }}>
              <img src="/images/kriralife-logo-light.png" alt="Kriralife" width="163" height="46" style={{ display: "block", width: "auto", height: "46px" }} loading="lazy" decoding="async" />
            </Link>
            <p style={{ margin: "14px 0 0", maxWidth: "320px", fontSize: "15px", lineHeight: "1.6", color: "#A9B6C9" }}>
              Thoughtful software for everyday life. Independent, focused and built to last.
            </p>
          </div>
          <nav aria-label="Products" style={column}>
            <p style={columnHeading}>Products</p>
            <ul style={list}>
              <li>
                <Link href={ROUTES.codeveda} style={footerLink}>Codeveda</Link>
              </li>
              <li>
                <Link href={ROUTES.foreverdays} style={footerLink}>ForeverDays</Link>
              </li>
              <li>
                <Link href={ROUTES.presently} style={footerLink}>Presently</Link>
              </li>
              <li>
                <Link href={ROUTES.navaras} style={footerLink}>Navaras</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Studio" style={column}>
            <p style={columnHeading}>Studio</p>
            <ul style={list}>
              <li>
                <Link href="/#about" style={footerLink}>About</Link>
              </li>
              <li>
                <Link href={ROUTES.updates} style={footerLink}>Updates</Link>
              </li>
              <li>
                <Link href="/#follow" style={footerLink}>Follow along</Link>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={footerLink}>Contact</a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Follow Kriralife" style={column}>
            <p style={columnHeading}>Follow</p>
            <ul style={list}>
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" style={footerLink}>
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div style={{ marginTop: "48px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.12)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 24px" }}>
          <p style={{ margin: "0", fontSize: "14px", color: "#A9B6C9" }}>
            © 2026 Kriralife. All rights reserved.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0 22px" }}>
            <a href="#main" style={legalLink}>
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
