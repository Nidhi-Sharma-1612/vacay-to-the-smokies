import { ArrowRight, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getPageSections, str } from "@/lib/cms";

/** Homepage banner for the permanent Midweek Escape special, linking to /specials. */
export async function SpecialsTeaser() {
  const sections = await getPageSections("home");
  const s = sections.specialsTeaser ?? {};
  return (
    <section aria-labelledby="specials-teaser" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <Reveal className="grain mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-forest-900 p-8 text-cream-50 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-ember-300 uppercase">
            <Sparkles className="size-3.5" aria-hidden /> {str(s, "eyebrow", "Book direct special")}
          </p>
          <h2 id="specials-teaser" className="mt-3 font-serif text-3xl font-medium sm:text-4xl">
            {str(s, "heading", "The Smoky Mountain Midweek Escape")}
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-mist-200/85">
            {str(
              s,
              "description",
              "Five nights from $495 — Sunday check-in, Friday check-out. More time for slow mountain mornings and cozy evenings, exclusively when you book with us.",
            )}
          </p>
        </div>
        <ButtonLink href="/specials" size="lg" className="justify-self-start">
          {str(s, "buttonLabel", "See Special Offers")} <ArrowRight className="size-4" aria-hidden />
        </ButtonLink>
      </Reveal>
    </section>
  );
}
