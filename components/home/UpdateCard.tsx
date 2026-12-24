import SocialIcon from "@/components/home/SocialIcon";
import type { Platform, SocialUpdate } from "@/lib/updates";

export const PLATFORM_NAMES: Record<Platform, string> = { youtube: "YouTube", instagram: "Instagram", linkedin: "LinkedIn" };

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export default function UpdateCard({ update, headingLevel: Heading = "h3" }: { update: SocialUpdate; headingLevel?: "h2" | "h3" }) {
  const platform = PLATFORM_NAMES[update.platform];
  return (
    <article className="kl-lift" style={{ height: "100%", background: "#FFFFFF", border: "1px solid #E3ECE8", borderRadius: "26px", overflow: "hidden" }}>
      <a href={update.url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", height: "100%", color: "#1B2A44", textDecoration: "none" }}>
        <span style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "16 / 9", background: "#EEF8F3", color: "#0A7D6B" }}>
          {update.image ? (
            <img src={update.image} alt="" width="1280" height="720" loading="lazy" decoding="async" referrerPolicy="no-referrer" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <SocialIcon name={platform} size={44} />
          )}
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "22px 24px 26px" }}>
          <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 12px", fontSize: "14px", fontWeight: "600", color: "#51607A" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "5px 11px", borderRadius: "999px", background: "#1B2A44", color: "#FFFFFF", fontSize: "12px", fontWeight: "700" }}>
              <SocialIcon name={platform} size={13} />
              {platform} {update.kind}
            </span>
            <time dateTime={update.date}>{formatDate(update.date)}</time>
          </span>
          <Heading style={{ margin: "0", fontFamily: "var(--font-nunito), var(--font-nunito-sans), sans-serif", fontWeight: "800", fontSize: "21px", lineHeight: "1.25", letterSpacing: "-0.015em" }}>
            {update.title}
          </Heading>
          {update.description && (
            <span style={{ display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 3, overflow: "hidden", fontSize: "15px", lineHeight: "1.6", color: "#51607A" }}>
              {update.description}
            </span>
          )}
        </span>
      </a>
    </article>
  );
}
