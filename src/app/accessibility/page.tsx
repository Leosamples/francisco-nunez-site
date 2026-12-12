import type { Metadata } from "next";
import { site } from "@/content/site";
import { Container } from "@/components/site/Container";
import { Logo } from "@/components/site/Logo";
import { SiteFooter } from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "Accessibility",
  description: `How ${site.name}'s website approaches accessibility, known limitations, and how to report a problem.`,
};

// No public contact email is published on this site yet. Replace the placeholder
// below (and in the report) once one is confirmed.
const CONTACT_EMAIL = "";

const DONE = [
  "A “Skip to content” link is the first thing a keyboard reaches, and every link and button shows a visible focus outline.",
  "A Pause motion button stops the looping animation (the chapter ticker, the drifting light and the laser glow). If your device is set to reduce motion, that animation is off already.",
  "The cursor light and laser effects follow your pointer only. They never hide text, and they switch off with reduce motion.",
  "Text colours are checked against the background, links have at least a 24-pixel tap height, and lists and headings are marked up so screen readers can navigate them.",
];

const LIMITS = [
  {
    title: "Email updates",
    body: "The sign-up field is a preview and is turned off until email updates launch. Nothing typed there is sent.",
  },
  {
    title: "Animated effects",
    body: "Some decorative effects respond to the pointer. They carry no information you would miss without them.",
  },
  {
    title: "Testing",
    body: "We test with automated accessibility checkers and keyboard-only use. We haven’t had an independent audit, so some issues may remain.",
  },
];

export default function AccessibilityPage() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="border-b border-ink-line">
        <Container className="flex h-20 items-center">
          <Logo />
        </Container>
      </header>
      <main id="main" tabIndex={-1} className="outline-none">
        <Container className="max-w-3xl py-20 sm:py-28">
          <p className="font-sans text-xs font-semibold tracking-[0.12em] text-amber uppercase">Accessibility</p>
          <h1 className="mt-5 font-serif text-4xl leading-tight font-medium text-balance text-paper sm:text-5xl">
            This site should work for everyone who visits it.
          </h1>
          <p className="mt-6 font-serif text-xl leading-relaxed text-paper/80">
            {site.name} aims to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA, whatever device or
            assistive technology you use.
          </p>

          <h2 className="mt-16 font-serif text-2xl font-medium text-paper">What we’ve done</h2>
          <ul className="mt-6 space-y-4 text-paper/80">
            {DONE.map((d) => (
              <li key={d} className="grid grid-cols-[1.5rem_1fr]">
                <span aria-hidden="true" className="text-amber">·</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 font-serif text-2xl font-medium text-paper">Known limitations</h2>
          <dl className="mt-6 divide-y divide-ink-line border-y border-ink-line">
            {LIMITS.map((l) => (
              <div key={l.title} className="py-5">
                <dt className="font-semibold text-paper">{l.title}</dt>
                <dd className="mt-1.5 text-paper/80">{l.body}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-16 font-serif text-2xl font-medium text-paper">Report a problem</h2>
          <p className="mt-4 text-paper/80">
            If something here is hard to use, or you need the content in another format, email{" "}
            {CONTACT_EMAIL ? (
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-paper underline underline-offset-4 hover:text-amber">
                {CONTACT_EMAIL}
              </a>
            ) : (
              <span className="rounded-[3px] bg-amber/15 px-1.5 py-0.5 text-amber">[accessibility contact email to be added]</span>
            )}{" "}
            with the page and what happened.
          </p>
          <p className="mt-6 text-sm text-muted">Last reviewed: December 12, 2026.</p>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
