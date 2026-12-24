import type { SocialUpdate } from "./updates";

// Instagram and LinkedIn posts to show in Updates. Neither lets a website read posts without
// account access, so add each one here by hand. YouTube videos load by themselves (lib/updates.ts).
//
// Example:
//   {
//     platform: "instagram", // or "linkedin"
//     kind: "Reel", // "Post", "Reel" or "Video"
//     title: "Meet ForeverDays",
//     description: "One or two sentences about the post.",
//     url: "https://www.instagram.com/p/…/",
//     date: "2026-12-24",
//     image: "/images/updates/meet-foreverdays.webp", // optional; put the file in public/images/updates
//   },
export const SOCIAL_POSTS: SocialUpdate[] = [];
