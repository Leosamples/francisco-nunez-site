import { book, buy } from "@/content/book";
import { ArticleSection } from "@/components/site/Article";
import { ButtonLink } from "@/components/site/Button";
import { Reveal } from "@/components/site/Reveal";

/** Closing call to action: the book is sold on Amazon. */
export function GetTheBook() {
  return (
    <ArticleSection id="buy" numeral="VII" label="Get the book" heading="Ready to focus?">
      <Reveal>
        <p className="max-w-xl font-serif text-xl leading-relaxed text-paper/80">
          Get your copy of <span className="italic">{book.title}</span> by {book.author} on Amazon.
        </p>
        <div className="mt-10">
          <ButtonLink href={buy.href} size="lg">
            {buy.cta}
          </ButtonLink>
        </div>
      </Reveal>
    </ArticleSection>
  );
}
