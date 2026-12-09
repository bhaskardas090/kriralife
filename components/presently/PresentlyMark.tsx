import type { CSSProperties } from "react";

// The Presently companion, ported from the app's launcher icon (presently/android/app/src/main/res/drawable/
// ic_launcher_foreground.xml + ic_launcher_background.xml). Drawn in the design's 200×200 companion units.
// "icon" is the launcher icon as a phone shows it: the mint square's visible middle with the companion on it.
// "companion" is the sprout alone. Pass a page-unique `id`: it prefixes the SVG gradient ids.

type Props = {
  id: string;
  size: number;
  variant?: "icon" | "companion";
  /** The little happy rays from the app's Home screen, top right of the companion. */
  sparkle?: boolean;
  /** Accessible name; leave out when the mark is decorative. */
  title?: string;
  className?: string;
  style?: CSSProperties;
};

export default function PresentlyMark({ id, size, variant = "icon", sparkle = false, title, className, style }: Props) {
  const u = (name: string) => `${id}-${name}`;
  const a11y = title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };

  const defs = (
    <defs>
      <radialGradient id={u("bg")} gradientUnits="userSpaceOnUse" cx="50" cy="44" r="72">
        <stop offset="0" stopColor="#E6F2EC" />
        <stop offset="0.6" stopColor="#CFE6DF" />
        <stop offset="1" stopColor="#BCD9CF" />
      </radialGradient>
      <linearGradient id={u("leaf-l")} gradientUnits="userSpaceOnUse" x1="57" y1="22" x2="102" y2="54">
        <stop offset="0" stopColor="#C2E58A" />
        <stop offset="1" stopColor="#6CAB4A" />
      </linearGradient>
      <linearGradient id={u("leaf-r")} gradientUnits="userSpaceOnUse" x1="104" y1="16" x2="147" y2="50">
        <stop offset="0" stopColor="#C2E58A" />
        <stop offset="1" stopColor="#6CAB4A" />
      </linearGradient>
      <radialGradient id={u("body")} gradientUnits="userSpaceOnUse" cx="82" cy="91" r="118">
        <stop offset="0" stopColor="#E8F6DD" />
        <stop offset="0.48" stopColor="#B4DDA2" />
        <stop offset="1" stopColor="#7FB878" />
      </radialGradient>
      <radialGradient id={u("cheek-l")} gradientUnits="userSpaceOnUse" cx="62" cy="130" r="14">
        <stop offset="0" stopColor="#F2A487" stopOpacity="0.7" />
        <stop offset="1" stopColor="#F2A487" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={u("cheek-r")} gradientUnits="userSpaceOnUse" cx="138" cy="130" r="14">
        <stop offset="0" stopColor="#F2A487" stopOpacity="0.7" />
        <stop offset="1" stopColor="#F2A487" stopOpacity="0" />
      </radialGradient>
    </defs>
  );

  const companion = (
    <>
      <ellipse cx="100" cy="176" rx="62" ry="7" fill="#24332A" fillOpacity="0.125" />
      <path d="M100,66 C100,57 101,51 103,44" fill="none" stroke="#69A649" strokeWidth="6" strokeLinecap="round" />
      <path d="M102,46 C93,29 72,22 57,30 C62,48 86,54 102,46 Z" fill={`url(#${u("leaf-l")})`} />
      <path d="M98,44 C88,38 76,34 66,33" fill="none" stroke="#E4F4C6" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      <path d="M104,44 C110,25 130,16 147,22 C144,42 122,50 104,44 Z" fill={`url(#${u("leaf-r")})`} />
      <path d="M28,168 C26,104 58,62 100,62 C142,62 174,104 172,168 C148,177 52,177 28,168 Z" fill={`url(#${u("body")})`} />
      <ellipse cx="74" cy="88" rx="24" ry="11" fill="#FFFFFF" fillOpacity="0.42" transform="rotate(-30 74 88)" />
      <ellipse cx="70" cy="166" rx="18" ry="12" fill="#97CB86" />
      <ellipse cx="130" cy="166" rx="18" ry="12" fill="#97CB86" />
      <ellipse cx="62" cy="130" rx="14" ry="9" fill={`url(#${u("cheek-l")})`} />
      <ellipse cx="138" cy="130" rx="14" ry="9" fill={`url(#${u("cheek-r")})`} />
      <path d="M66,116 Q77,102 88,116 M112,116 Q123,102 134,116" fill="none" stroke="#2E4634" strokeWidth="6" strokeLinecap="round" />
      <path d="M89,129 Q100,140 111,129" fill="none" stroke="#2E4634" strokeWidth="5.5" strokeLinecap="round" />
      {sparkle && (
        <path d="M156,40 L162,28 M166,60 L178,52 M170,78 L184,76" fill="none" stroke="#E5C66A" strokeWidth="5" strokeLinecap="round" />
      )}
    </>
  );

  if (variant === "companion") {
    return (
      <svg viewBox="20 10 172 178" width={size} height={Math.round((size * 178) / 172)} className={className} style={{ display: "block", overflow: "visible", ...style }} {...a11y}>
        {defs}
        {companion}
      </svg>
    );
  }

  return (
    <svg viewBox="18 18 72 72" width={size} height={size} className={className} style={{ display: "block", ...style }} {...a11y}>
      {defs}
      <rect x="0" y="0" width="108" height="108" fill={`url(#${u("bg")})`} />
      <g transform="translate(21 22.3) scale(0.33)">{companion}</g>
    </svg>
  );
}
