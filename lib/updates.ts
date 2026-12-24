import { SOCIAL_POSTS } from "./social-posts";

export type Platform = "youtube" | "instagram" | "linkedin";

export type SocialUpdate = {
  platform: Platform;
  kind: "Short" | "Video" | "Reel" | "Post";
  title: string;
  description?: string;
  url: string;
  /** ISO date or date-time. */
  date: string;
  image?: string;
};

// The Kriralife channel (youtube.com/@kriralife). Its public feed lists the 15 newest videos and Shorts.
const YOUTUBE_FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=UCz5znqBpP6mMp477uusok1w";

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (text: string) =>
  text.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (match, hex, dec, name) =>
    hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : (ENTITIES[name] ?? match),
  );

const tag = (xml: string, name: string) => {
  const match = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return match ? decode(match[1]).trim() : undefined;
};

async function thumbnail(id: string): Promise<string> {
  // Not every video has the large widescreen image; the small one always exists.
  const large = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  const found = await fetch(large, { method: "HEAD" }).then((res) => res.ok, () => false);
  return found ? large : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

async function fetchVideos(): Promise<SocialUpdate[]> {
  // The time in the address keeps Next from reusing the feed cached by an earlier build.
  const res = await fetch(`${YOUTUBE_FEED}&build=${Date.now()}`, { cache: "force-cache" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const entries = (await res.text()).match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const videos = await Promise.all(
    entries.map(async (entry): Promise<SocialUpdate | null> => {
      const id = tag(entry, "yt:videoId");
      const title = tag(entry, "title");
      const date = tag(entry, "published");
      if (!id || !title || !date) return null;
      const isShort = entry.includes(`youtube.com/shorts/${id}`);
      return {
        platform: "youtube",
        kind: isShort ? "Short" : "Video",
        title,
        // The first line says what the video is about; the rest is links.
        description: tag(entry, "media:description")?.split("\n")[0].trim() || undefined,
        url: isShort ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`,
        date,
        image: await thumbnail(id),
      };
    }),
  );
  return videos.filter((video) => video !== null);
}

// This site is a static export, so this runs once during `next build`: rebuild to pick up new
// videos. YouTube's feed fails now and then, so it's tried a few times. If it still fails, the
// videos are left out rather than failing the build.
export async function getUpdates(limit?: number): Promise<SocialUpdate[]> {
  let videos: SocialUpdate[] = [];
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      videos = await fetchVideos();
      break;
    } catch (error) {
      console.warn(`Could not load YouTube videos, try ${attempt} of 3 (${error instanceof Error ? error.message : error})`);
      await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
    }
  }
  const updates = [...videos, ...SOCIAL_POSTS].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  return limit ? updates.slice(0, limit) : updates;
}
