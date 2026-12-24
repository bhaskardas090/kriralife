import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/home/SiteFooter";
import SiteHeader from "@/components/home/SiteHeader";
import UpdatesFeed from "@/components/home/UpdatesFeed";
import { homeFonts } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import { ORG_REF, ROUTES, WEBSITE_REF, absoluteUrl, socialLink } from "@/lib/site";
import { getUpdates } from "@/lib/updates";

const title = "Updates from YouTube, Instagram & LinkedIn";
const description = "The latest videos and posts from Kriralife on YouTube, Instagram and LinkedIn, newest first.";

export const metadata: Metadata = pageMetadata({ path: ROUTES.updates, title, description });

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default async function UpdatesPage() {
  const updates = await getUpdates();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(ROUTES.updates)}#webpage`,
    url: absoluteUrl(ROUTES.updates),
    name: title,
    description,
    inLanguage: "en",
    isPartOf: WEBSITE_REF,
    publisher: ORG_REF,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: updates.map((update, i) => ({ "@type": "ListItem", position: i + 1, name: update.title, url: update.url })),
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className={`page-home ${homeFonts}`} style={{ width: "100%", background: "#FFFFFF", color: "#1B2A44", fontFamily: "var(--font-nunito-sans), system-ui, sans-serif" }}>
        <SiteHeader current="updates" />
        <main id="main" style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(56px, 7vw, 96px) clamp(16px, 4vw, 40px) clamp(64px, 8vw, 112px)" }}>
          <p style={{ margin: "0", fontSize: "13px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "#0A7D6B" }}>
            Updates
          </p>
          <h1 style={{ margin: "14px 0 0", fontFamily: "var(--font-nunito), var(--font-nunito-sans), sans-serif", fontWeight: "900", fontSize: "clamp(40px, 5.4vw, 68px)", lineHeight: "1.02", letterSpacing: "-0.03em", color: "#1B2A44" }}>
            Fresh from the studio.
          </h1>
          <p style={{ margin: "18px 0 0", maxWidth: "560px", fontSize: "clamp(17px, 1.6vw, 19px)", lineHeight: "1.6", color: "#51607A" }}>
            Our latest from YouTube, Instagram and LinkedIn, newest first.
          </p>
          <UpdatesFeed
            updates={updates}
            profiles={{ youtube: socialLink("YouTube"), instagram: socialLink("Instagram"), linkedin: socialLink("LinkedIn") }}
          />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
