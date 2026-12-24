"use client";

import { useRef, useState, type CSSProperties } from "react";
import SocialIcon from "@/components/home/SocialIcon";
import UpdateCard, { PLATFORM_NAMES } from "@/components/home/UpdateCard";
import type { Platform, SocialUpdate } from "@/lib/updates";

type Filter = "all" | Platform;
const FILTERS: Filter[] = ["all", "youtube", "instagram", "linkedin"];
const PAGE_SIZE = 6;

const emptyBox: CSSProperties = { margin: "36px 0 0", padding: "40px 28px", borderRadius: "26px", background: "#F3F9F6", fontSize: "17px", lineHeight: "1.6", color: "#51607A" };

function Follow({ platform, href }: { platform: Platform; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ fontWeight: "700" }}>
      {PLATFORM_NAMES[platform]}
    </a>
  );
}

const pageButton: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: "46px", minHeight: "46px", padding: "0 16px", borderRadius: "999px", border: "1.5px solid #CBD6E2", background: "#FFFFFF", color: "#1B2A44", font: "inherit", fontWeight: "700", fontSize: "15px", cursor: "pointer" };
const currentPageButton: CSSProperties = { ...pageButton, border: "1.5px solid #0A7D6B", background: "#0A7D6B", color: "#FFFFFF" };
const disabledPageButton: CSSProperties = { ...pageButton, color: "#8A96A8", cursor: "default" };

// Every update, newest first, a page at a time, with buttons to show one platform.
export default function UpdatesFeed({ updates, profiles }: { updates: SocialUpdate[]; profiles: Record<Platform, string> }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const matching = filter === "all" ? updates : updates.filter((update) => update.platform === filter);
  const pageCount = Math.ceil(matching.length / PAGE_SIZE);
  const shown = matching.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ block: "start" });
  };

  if (updates.length === 0) {
    return (
      <p style={emptyBox}>
        New videos and posts are on their way. Until then, find us on <Follow platform="youtube" href={profiles.youtube} />,{" "}
        <Follow platform="instagram" href={profiles.instagram} /> and <Follow platform="linkedin" href={profiles.linkedin} />.
      </p>
    );
  }

  return (
    <>
      <div ref={top} role="group" aria-label="Filter updates" style={{ scrollMarginTop: "96px", marginTop: "36px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {FILTERS.map((option) => {
          const active = option === filter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(option);
                setPage(1);
              }}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "46px", padding: "0 20px", borderRadius: "999px", border: `1.5px solid ${active ? "#0A7D6B" : "#CBD6E2"}`, background: active ? "#0A7D6B" : "#FFFFFF", color: active ? "#FFFFFF" : "#1B2A44", font: "inherit", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}
            >
              {option !== "all" && <SocialIcon name={PLATFORM_NAMES[option]} size={16} />}
              {option === "all" ? "All" : PLATFORM_NAMES[option]}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {shown.length > 0 ? (
          <ul style={{ margin: "36px 0 0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
            {shown.map((update) => (
              <li key={update.url}>
                <UpdateCard update={update} headingLevel="h2" />
              </li>
            ))}
          </ul>
        ) : (
          <p style={emptyBox}>
            Nothing from {PLATFORM_NAMES[filter as Platform]} here yet. Find us on <Follow platform={filter as Platform} href={profiles[filter as Platform]} />.
          </p>
        )}
      </div>
      {pageCount > 1 && (
        <nav aria-label="Updates pages" style={{ marginTop: "44px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
          <button type="button" disabled={page === 1} onClick={() => goTo(page - 1)} style={page === 1 ? disabledPageButton : pageButton}>
            Previous
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((number) => (
            <button key={number} type="button" aria-label={`Page ${number}`} aria-current={number === page ? "page" : undefined} onClick={() => goTo(number)} style={number === page ? currentPageButton : pageButton}>
              {number}
            </button>
          ))}
          <button type="button" disabled={page === pageCount} onClick={() => goTo(page + 1)} style={page === pageCount ? disabledPageButton : pageButton}>
            Next
          </button>
        </nav>
      )}
    </>
  );
}
