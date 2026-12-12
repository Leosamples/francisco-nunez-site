import { site, type NavItem } from "@/content/site";
import { Container } from "./Container";
import { Logo } from "./Logo";

export function SiteFooter({ links = [] }: { links?: NavItem[] }) {
  return (
    <footer className="relative z-10 border-t border-ink-line bg-ink">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <Logo size="footer" />
          <p className="text-sm text-muted">{site.tagline}</p>
        </div>
        {links.length > 0 && (
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-1 transition hover:text-amber">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
      <Container className="border-t border-ink-line py-6">
        <div className="flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href="/accessibility" className="inline-block py-1 transition hover:text-amber">
            Accessibility
          </a>
        </div>
      </Container>
    </footer>
  );
}
