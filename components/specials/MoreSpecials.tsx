import Image from "next/image";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { objList, str, type Section } from "@/lib/cms";
import { isLive, safeHref, safeImage } from "@/lib/specials";

const FIELDS = ["show", "title", "offer", "description", "dates", "startDate", "endDate", "image", "buttonLabel", "buttonLink"] as const;

/**
 * Seasonal and limited-time specials the owner adds from the admin panel, shown after the
 * permanent Midweek Escape. The whole section stays hidden while there are no live cards.
 */
export function MoreSpecials({ section, contactHref }: { section: Section; contactHref: string }) {
  const cards = objList(section, "cards", FIELDS, []).filter((c) => isLive(c) && c.title.trim());
  if (cards.length === 0) return null;

  return (
    <section id="more-specials" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-ember-500">{str(section, "eyebrow", "Seasonal specials")}</p>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-forest-900">{str(section, "heading", "More Ways to Stay")}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">
            {str(section, "description", "Limited-time offers for the season. Call or text us to claim any of these specials.")}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => {
            const image = safeImage(card.image);
            return (
              <li key={`${card.title}-${i}`} className="min-w-0">
                <Reveal delay={i * 0.06} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest-900/5">
                    <div className="relative aspect-[16/10] bg-gradient-to-br from-forest-800 to-forest-950">
                      {image ? (
                        <Image src={image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                      ) : (
                        <Sparkles className="absolute top-1/2 left-1/2 size-10 -translate-1/2 text-ember-300/70" aria-hidden />
                      )}
                      {card.offer.trim() && (
                        <p className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-full bg-cream-50/95 px-3.5 py-1.5 text-sm font-bold text-forest-900">
                          {card.offer}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-serif text-2xl font-medium text-forest-900">{card.title}</h3>
                      {card.dates.trim() && (
                        <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-ember-600">
                          <CalendarDays className="size-4" aria-hidden /> {card.dates}
                        </p>
                      )}
                      <p className="mt-3 flex-1 leading-relaxed text-ink-600">{card.description}</p>
                      <ButtonLink href={safeHref(card.buttonLink, contactHref)} variant="outline-dark" className="mt-6 self-start">
                        {card.buttonLabel.trim() || "Ask About This Special"} <ArrowRight className="size-4" aria-hidden />
                      </ButtonLink>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
