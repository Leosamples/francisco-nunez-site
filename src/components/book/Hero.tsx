import { book, buy } from "@/content/book";
import { ButtonLink } from "@/components/site/Button";
import { Container } from "@/components/site/Container";
import { Eyebrow } from "@/components/site/SectionHeading";
import { BookCuboid } from "./BookCuboid";
import { FlashlightField } from "./FlashlightField";
import { withLaser } from "./LaserWord";

export function Hero() {
  const dek = book.subtitle.charAt(0).toUpperCase() + book.subtitle.slice(1) + ".";
  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-20"
    >
      <FlashlightField />
      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
        <div className="max-w-2xl">
          <Eyebrow className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-red" />A book preview
          </Eyebrow>
          <h1 className="mt-8 font-serif text-6xl leading-[0.95] font-medium tracking-[-0.025em] sm:text-7xl lg:text-[6.25rem]">
            <span className="block text-paper">{book.titleLead}</span>
            <span className="text-glow block">{book.titleGlow}</span>
          </h1>
          <p className="mt-8 max-w-lg font-serif text-2xl leading-snug font-light text-paper/80 italic sm:text-[1.75rem]">
            {withLaser(dek)}
          </p>
          <p className="mt-8 font-sans text-sm text-muted">
            By <span className="text-paper">{book.author}</span>
          </p>
          <div className="mt-12">
            <a
              href="#excerpt"
              className="inline-block py-1.5 font-sans text-sm font-semibold text-paper underline decoration-red underline-offset-8 transition hover:decoration-amber"
            >
              Read an excerpt
            </a>
          </div>
        </div>
        {/* the book with its Amazon button directly beneath: the focal pairing */}
        <div className="flex flex-col items-center">
          <BookCuboid />
          <ButtonLink href={buy.href} size="lg" className="mt-2">
            {buy.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
