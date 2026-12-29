import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { PresentlyFooter, PresentlyHeader } from "@/components/presently/PresentlyChrome";
import { BODY_FONT, HEADING_FONT, PR } from "@/components/presently/theme";
import { presentlyFonts } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, ROUTES, SITE_NAME, WEBSITE_REF, absoluteUrl } from "@/lib/site";

// Every statement here should match what the Presently apps actually do (ai-projects/presently: AndroidManifest.xml, the
// ads package, DataBackup.kt and shared/rules.md; for the "iphone" section ios/ and release/ios/app-privacy.md). This is
// the policy URL for the Google Play and App Store listings. When the app starts sending or keeping something new, update this page and LAST_UPDATED
// before shipping that version.
const LAST_UPDATED = { iso: "2026-12-29", label: "December 29, 2026" };

const title = "Presently Privacy Policy";
const description =
  "How the Presently app handles your data: what stays on your phone, what Google AdMob collects for the optional videos, the permissions it uses, and how to delete everything.";

export const metadata: Metadata = pageMetadata({
  path: ROUTES.presentlyPrivacy,
  title,
  socialTitle: `${title} | ${SITE_NAME}`,
  description,
});

export const viewport: Viewport = { themeColor: PR.bg };

const pageUrl = absoluteUrl(ROUTES.presentlyPrivacy);
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: WEBSITE_REF,
      about: { "@id": `${absoluteUrl(ROUTES.presently)}#app` },
      dateModified: LAST_UPDATED.iso,
      inLanguage: "en",
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl(ROUTES.home) },
        { "@type": "ListItem", position: 2, name: "Presently", item: absoluteUrl(ROUTES.presently) },
        { "@type": "ListItem", position: 3, name: "Privacy Policy", item: pageUrl },
      ],
    },
  ],
};

const SECTIONS = [
  { id: "summary", title: "The short version" },
  { id: "who", title: "Who we are" },
  { id: "on-device", title: "What stays on your phone" },
  { id: "ads", title: "What leaves your phone: the optional videos" },
  { id: "choices", title: "Your ad choices" },
  { id: "not-collect", title: "What we don't collect" },
  { id: "permissions", title: "Permissions and why Presently needs them" },
  { id: "iphone", title: "Presently for iPhone" },
  { id: "sharing", title: "Sharing" },
  { id: "deletion", title: "Keeping and deleting your data" },
  { id: "security", title: "Security" },
  { id: "rights", title: "Your rights" },
  { id: "children", title: "Children" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const ink = PR.ink;
const muted = "#454F4B";
const accent = PR.primary;

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const heading = SECTIONS.find((s) => s.id === id)!.title;
  return (
    <section id={id} aria-labelledby={`${id}-title`} style={{ scrollMarginTop: "96px", paddingTop: "40px", marginTop: "40px", borderTop: `1px solid ${PR.line}` }}>
      <h2 id={`${id}-title`} style={{ margin: "0", fontFamily: HEADING_FONT, fontWeight: "800", fontSize: "clamp(26px, 3vw, 34px)", lineHeight: "1.15", letterSpacing: "-0.02em", color: ink }}>
        {heading}
      </h2>
      {children}
    </section>
  );
}

function H3({ children }: { children: ReactNode }) {
  return <h3 style={{ margin: "28px 0 0", fontFamily: HEADING_FONT, fontSize: "19px", fontWeight: "800", lineHeight: "1.4", color: ink }}>{children}</h3>;
}

function P({ children }: { children: ReactNode }) {
  return <p style={{ margin: "14px 0 0", fontSize: "17px", lineHeight: "1.7", color: muted }}>{children}</p>;
}

function List({ children }: { children: ReactNode }) {
  return <ul style={{ margin: "14px 0 0", paddingLeft: "22px", fontSize: "17px", lineHeight: "1.7", color: muted, display: "flex", flexDirection: "column", gap: "8px" }}>{children}</ul>;
}

function B({ children }: { children: ReactNode }) {
  return <strong style={{ color: ink, fontWeight: "700" }}>{children}</strong>;
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: accent }}>
      {children}
    </a>
  );
}

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: accent, fontWeight: "700" }}>{CONTACT_EMAIL}</a>;

export default function PresentlyPrivacyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <div className={`page-presently ${presentlyFonts}`} style={{ width: "100%", background: PR.bg, color: ink, fontFamily: BODY_FONT }}>
        <PresentlyHeader current="privacy" />
        <main id="main" style={{ maxWidth: "780px", margin: "0 auto", padding: "clamp(40px, 6vw, 80px) clamp(16px, 4vw, 40px) clamp(56px, 7vw, 96px)" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: PR.muted }}>
            <Link href={ROUTES.presently} style={{ color: accent, textDecoration: "none", fontWeight: "700" }}>
              ← Presently
            </Link>
          </nav>
          <h1 style={{ margin: "20px 0 0", fontFamily: HEADING_FONT, fontWeight: "900", fontSize: "clamp(42px, 6vw, 68px)", lineHeight: "1.02", letterSpacing: "-0.03em" }}>
            Privacy <span className="pr-mark">Policy</span>
          </h1>
          <p style={{ margin: "18px 0 0", fontSize: "15px", color: PR.muted }}>
            Last updated <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.label}</time> · Applies to the Presently app for Android and for iPhone.
          </p>

          <nav aria-label="On this page" style={{ marginTop: "36px", padding: "22px 24px", background: PR.surface, border: `1px solid ${PR.line}`, borderRadius: "20px" }}>
            <p style={{ margin: "0", fontSize: "13px", fontWeight: "800", letterSpacing: "0.08em", textTransform: "uppercase", color: PR.muted }}>On this page</p>
            <ol style={{ margin: "12px 0 0", paddingLeft: "22px", columns: "2 240px", columnGap: "32px", fontSize: "15px", lineHeight: "1.9" }}>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} style={{ color: muted, textDecoration: "none" }}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <Section id="summary">
            <List>
              <li>Presently works entirely on your phone. There&apos;s no account, no login and no cloud.</li>
              <li>Your selected apps, screen time, sessions, focus times, journal, scores and PIN stay on your phone. Presently never sends them to us or to advertisers.</li>
              <li>Presently uses the internet for two things: on iPhone, asking the App Store whether a newer version of Presently is out, which sends nothing about you; and <B>Google AdMob</B>, which supplies the short videos you can choose to watch, for more time or to unlock an animal companion for a week. AdMob collects some device information to do that, under Google&apos;s policies.</li>
              <li>The camera and the microphone are optional: for a time-lapse of a focus, and for speaking into the journal. If your phone can&apos;t turn speech into text itself, its own speech service does it and may use the internet.</li>
              <li>Presently has no analytics or crash reporting of its own, and we don&apos;t sell or share your data.</li>
              <li>You can export or delete everything from Settings, and uninstalling Presently removes it all.</li>
              <li>A few things work differently on iPhone. They&apos;re in <a href="#iphone" style={{ color: accent }}>Presently for iPhone</a>.</li>
            </List>
          </Section>

          <Section id="who">
            <P>
              Presently is made by Bhaskar Das at {SITE_NAME} (&quot;we&quot;, &quot;us&quot;). We&apos;re responsible for how the app handles your data. Because Presently keeps your data on your phone, we never receive it. Questions or requests go to <Email />.
            </P>
          </Section>

          <Section id="on-device">
            <P>To do its job, Presently keeps the following in its private storage on your phone. Other apps can&apos;t read it, and Presently never uploads it.</P>
            <H3>The apps you choose</H3>
            <P>
              To let you pick the apps you want to limit, Presently shows a list of the apps on your phone that have a launcher icon. It saves only the apps you select.
            </P>
            <H3>Screen time</H3>
            <P>
              With your permission (Usage Access), Presently reads Android&apos;s record of which app was in use and for how long. It uses that to add up the time you spend in your selected apps in each session and on each day, and it saves those totals. It can&apos;t see what you do, read or type inside any app.
            </P>
            <P>
              When a session is close to running out, Presently checks which app is on screen every couple of seconds so it can step in on time. That check happens on the phone and isn&apos;t saved.
            </P>
            <P>
              To suggest an app you may want to limit, Presently also looks at which apps you used most today. This happens only on your phone, and the times of apps you haven&apos;t chosen are never saved.
            </P>
            <H3>What you set up and do in the app</H3>
            <List>
              <li><B>Sessions</B> — your Morning, Afternoon and Evening allowances and which sessions are on.</li>
              <li><B>Focus</B> — each focus you do: when, for how long, whether it ended early, and how often you went to a closed app.</li>
              <li><B>Journal</B> — what you write or say in it, as text.</li>
              <li><B>Time-lapses</B> — if you turn them on: a short, silent video of a focus. It stays inside Presently, and not in your phone&apos;s photos, unless you share it.</li>
              <li><B>Tasks</B> — only in Android versions that still have them, and if you turn them on: the tasks and must-dos you add and which ones you tick.</li>
              <li><B>History</B> — each day&apos;s screen time per session and, on Android, per selected app, your score and mood, and the extra time you took: videos watched, and PIN extensions with their length and the reason you picked (Work, Study, Someone needs me or Other).</li>
              <li><B>Settings</B> — appearance, motion and similar choices, which animal companions you&apos;ve unlocked, and which of your phone&apos;s battery and background settings screens you&apos;ve opened from Presently.</li>
            </List>
            <H3>Your PIN</H3>
            <P>
              Presently never stores your PIN itself. It keeps only a salted, one-way hash of it, made with a key held in Android&apos;s secure Keystore, so the PIN can&apos;t be read back — not by anyone, including us. It also remembers wrong tries so it can pause the PIN pad after too many.
            </P>
            <H3>Backups and exports</H3>
            <P>
              Android&apos;s cloud backup and device-to-device transfer are turned off for Presently, so none of this is copied to Google Drive or to a new phone. To move your data, use <B>Settings › Your data › Export my data</B>: it creates a file (JSON) with everything above except your PIN, your time-lapses and your unlocked companions, and hands it to Android&apos;s share sheet. Where that file goes is up to you. <B>Import data</B> reads an exported file you choose and replaces what&apos;s on the phone.
            </P>
          </Section>

          <Section id="ads">
            <P>
              Presently shows ads only as short videos you choose to watch: for more time when a session runs out, or in <B>Settings › Avatar</B>, to unlock an animal companion for a week. They&apos;re rewarded ads from <B>Google AdMob</B>, built into the app through the Google Mobile Ads SDK. You never have to watch one — extending with your PIN or closing the app never shows an ad.
            </P>
            <P>
              Google&apos;s consent tool contacts Google when the app opens. Presently also asks AdMob for a video ahead of time — when a session has 5 minutes or less left, when its over-limit screen opens, or when you open an animal companion you haven&apos;t unlocked — so one is ready if you choose to watch. When it loads or shows a video, the Google Mobile Ads SDK collects, under Google&apos;s policies:
            </P>
            <List>
              <li>your device&apos;s <B>advertising ID</B>;</li>
              <li>your <B>IP address</B>, which can indicate your approximate location;</li>
              <li><B>device and app information</B>, such as phone model, Android version, language and app version;</li>
              <li>how you <B>interact with the ad</B>, such as whether it played to the end, and <B>diagnostics</B> about how ads load and perform.</li>
            </List>
            <P>
              Google uses this to deliver and measure the ads, to prevent fraud and, where you allow it, to personalise ads. Presently never passes anything about your apps, screen time, sessions, focus times, journal, tasks, score or PIN to AdMob: every ad request is a plain one. Presently also removes the Android permissions that would let the ads use Android&apos;s ad topics and ad attribution features, and limits ads to Google&apos;s PG content rating.
            </P>
            <P>
              Read <Ext href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps that use its services</Ext> and <Ext href="https://policies.google.com/privacy">Google&apos;s Privacy Policy</Ext>.
            </P>
          </Section>

          <Section id="choices">
            <List>
              <li>
                <B>Consent.</B> Where the law requires it — for example in the European Economic Area, the UK and Switzerland — Presently asks for your consent through Google&apos;s consent tool before any ad loads. You can change your answer any time in <B>Settings › Ad privacy choices</B>.
              </li>
              <li>
                <B>Advertising ID.</B> You can reset or delete your advertising ID in your phone&apos;s settings, usually under <B>Privacy › Ads</B> or <B>Google › Ads</B>.
              </li>
              <li>
                <B>Ad personalisation.</B> You can manage how Google personalises ads at <Ext href="https://myadcenter.google.com/">My Ad Center</Ext>.
              </li>
              <li>
                <B>No ads at all.</B> Just don&apos;t tap the video button. If a video for more time doesn&apos;t load, a calm 15-second pause counts instead.
              </li>
            </List>
          </Section>

          <Section id="not-collect">
            <P>
              Presently does <B>not</B> ask for or collect your name, email address, phone number, contacts, photos, precise location or health data. It can&apos;t see your messages, what other apps show or what you type in them. It has no account, no analytics and no crash reporting of its own.
            </P>
            <P>
              The camera and the microphone are used only if you turn on a focus time-lapse or speak into the journal. We never receive the pictures, the sound or the words.
            </P>
          </Section>

          <Section id="permissions">
            <P>These are Android&apos;s. The iPhone&apos;s are in <a href="#iphone" style={{ color: accent }}>Presently for iPhone</a>.</P>
            <List>
              <li><B>Usage Access</B> — to measure time in the apps you selected. Without it, Presently can&apos;t track anything.</li>
              <li><B>Display over other apps</B> — to open Presently&apos;s own screen when a session&apos;s time runs out or you open a closed app during a focus, and to show a small timer while a PIN extension you started runs. It never reads or changes what other apps show.</li>
              <li><B>Alarms and reminders</B> (optional) — to check at the exact moment a session could run out.</li>
              <li><B>Notifications</B> — a note when a session&apos;s time is up, and the quiet notification Android requires while Presently is checking a session, or a PIN extension or a focus is running.</li>
              <li><B>Camera</B> (optional) — for a focus time-lapse, only while the focus screen is open.</li>
              <li><B>Microphone</B> (optional) — for speaking into the journal, only while you speak. No recording is kept.</li>
              <li><B>Do Not Disturb access</B> (optional) — to quiet your phone while a focus runs.</li>
              <li><B>Running in the background</B> — the battery setting and, on some phones, the maker&apos;s autostart and background settings, so Android doesn&apos;t stop Presently before it can step in, and so a focus sound can play with the screen off.</li>
              <li><B>Starting at boot</B> — to set its alarms again after your phone restarts.</li>
              <li><B>Internet and network state</B> — only for the AdMob videos.</li>
              <li><B>Advertising ID</B> — added by the Google Mobile Ads SDK and used for the videos.</li>
            </List>
            <P>Older Android versions that still have Tasks also use alarms and notifications for the &quot;Plan tomorrow&quot; reminder.</P>
          </Section>

          <Section id="iphone">
            <P>
              Presently does the same on iPhone, with Apple&apos;s own tools. The rest of this policy applies there too, apart from what it says about Android itself and the differences below. There are no Tasks on iPhone.
            </P>
            <H3>The apps you choose</H3>
            <P>
              You pick them in Apple&apos;s own picker. Apple gives Presently a code for each one, not its name, and Presently keeps those codes on your iPhone.
            </P>
            <H3>Screen time</H3>
            <P>
              With your permission, Apple&apos;s Screen Time tells Presently when your chosen apps reach each minute of a session, and Presently adds those minutes up. When a session&apos;s time is up, Presently asks iOS to cover the chosen apps.
            </P>
            <P>
              Stats can show the five of them you used most. Apple lets a closed-off part of Presently draw that list on your screen; it can&apos;t save it or send it anywhere. Presently never sees anything you do in your apps.
            </P>
            <H3>Focus and the journal</H3>
            <P>
              The journal&apos;s text stays on your iPhone, and so do time-lapses. The camera is used only if you turn the time-lapse on, and only while the focus screen is open. The microphone is used only while you speak into the journal, and no recording is kept. Your iPhone turns speech into text itself where it can. If it can&apos;t, Apple&apos;s speech service does, and the journal tells you so. A focus covers your other apps until it ends.
            </P>
            <H3>Your PIN</H3>
            <P>
              Only a salted, one-way hash is kept, made with a key in the iPhone&apos;s Keychain that never leaves that iPhone. <B>Delete all data</B> and resetting your PIN remove that key. If you only uninstall Presently, iOS may keep the key in the Keychain. It&apos;s a random number that says nothing about you or your PIN.
            </P>
            <H3>Backups and exports</H3>
            <P>
              Presently marks its data to stay out of iCloud and computer backups, so it isn&apos;t copied to a new iPhone. To move it, use <B>Settings › Your data › Export my data</B>. The file has your sessions, history, journal and settings, and not your PIN, your chosen apps, your time-lapses or your unlocked companions.
            </P>
            <H3>The optional videos</H3>
            <P>
              Google AdMob collects what&apos;s described above, with these differences. Presently never asks to track you, so iOS gives Google no advertising ID, and there&apos;s none to reset. Presently also turns off personalised ads, Google&apos;s own ID for people who use this app, and location.
            </P>
            <P>
              Google still gets your IP address (which can show roughly where you are), device and app information, how you use the ad, and diagnostics. It may also use a device ID that works only within an app or one developer&apos;s apps, not across other companies&apos; apps.
            </P>
            <H3>Permissions</H3>
            <List>
              <li><B>Screen Time</B> — needed, to measure and cover your chosen apps.</li>
              <li><B>Notifications</B> — a way to your options from a covered app, and the end of an extension or a focus.</li>
              <li><B>Camera</B> (optional) — for a focus time-lapse.</li>
              <li><B>Microphone and speech recognition</B> (optional) — for speaking into the journal.</li>
            </List>
            <P>The timer on the Lock Screen and in the Dynamic Island shows only while a PIN extension or video time runs.</P>
          </Section>

          <Section id="sharing">
            <P>
              We don&apos;t sell your data, and we don&apos;t have it to share: it stays on your phone. The only information that leaves the app is what Google AdMob collects to supply the optional videos, described above, with one exception: if you speak into the journal and your phone can&apos;t turn speech into text itself, its speech service (Apple&apos;s on iPhone) gets the sound to do it. If you export your data or share a time-lapse, you decide where it goes.
            </P>
          </Section>

          <Section id="deletion">
            <P>Your data stays on your phone until you delete it. You stay in control:</P>
            <List>
              <li><B>Settings › Your data › Delete all data</B> permanently removes everything Presently keeps on the phone — your history, journal, time-lapses, tasks, sessions, selected apps, PIN and settings. It can&apos;t be undone, so you&apos;re offered an export first.</li>
              <li><B>Resetting a forgotten PIN</B> erases all of Presently&apos;s data on the phone too. There&apos;s no other way to recover a PIN.</li>
              <li><B>Uninstalling Presently</B> deletes all of its data from the phone.</li>
              <li><B>Exported files</B> are yours. Delete them wherever you saved or shared them.</li>
            </List>
            <P>
              We don&apos;t hold any of your Presently data, so there&apos;s nothing for us to delete on a server. Google keeps AdMob data under its own retention rules; you can delete your advertising ID in your phone&apos;s settings.
            </P>
          </Section>

          <Section id="security">
            <P>
              Your data lives in Presently&apos;s private storage, protected by Android&apos;s app sandbox and your phone&apos;s screen lock. Your PIN is kept only as a salted hash tied to a key in Android Keystore, and the PIN pad pauses after 5 wrong tries. Exported files aren&apos;t encrypted, so keep them somewhere private. No system is perfectly secure, but because Presently has no servers, there&apos;s no copy of your data anywhere else to be exposed.
            </P>
          </Section>

          <Section id="rights">
            <P>
              Depending on where you live (for example under the GDPR in Europe, the UK GDPR, India&apos;s Digital Personal Data Protection Act or California&apos;s CCPA), you may have the right to access, correct, export or delete your personal data, to object to or restrict some processing, and to withdraw consent. Your Presently data is on your phone, so you can see, export and delete it yourself in the app. For data Google collects through AdMob, use your ad privacy choices and Google&apos;s own tools. For anything else, email <Email /> — we&apos;ll reply within 30 days. You can also complain to your local data-protection authority.
            </P>
          </Section>

          <Section id="children">
            <P>
              Presently is made for adults. It isn&apos;t directed to children under 13 (or the minimum age in your country), and we don&apos;t knowingly collect personal data from children. If you believe a child&apos;s data has been collected through the app, contact us and we&apos;ll help.
            </P>
          </Section>

          <Section id="changes">
            <P>
              If we change how Presently handles your data — for example, if a new version starts sending something off your phone — we&apos;ll update this page and the date at the top before that version is released, and say so in the app&apos;s release notes.
            </P>
          </Section>

          <Section id="contact">
            <P>
              Questions, requests or concerns about your privacy: <Email />. Presently is made by Bhaskar Das at {SITE_NAME}.
            </P>
          </Section>
        </main>
        <PresentlyFooter current="privacy" />
      </div>
    </>
  );
}
