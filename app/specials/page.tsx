import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, CalendarDays, Check, Info, MessageSquareText, Moon, Phone, Sparkles, Sun } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { Accent } from "@/components/ui/Accent";
import { Reveal } from "@/components/ui/Reveal";
import { MoreSpecials } from "@/components/specials/MoreSpecials";
import { RoomEnhancements } from "@/components/specials/RoomEnhancements";
import { site } from "@/data/site";
import { getCmsCabins } from "@/lib/cabin-cms";
import { accentStr, getPageSections, getSiteSettings, img, objList, str, strList } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Special Offers | Smoky Mountain Midweek Escape | Vacay To The Smokies",
  description:
    "Stay five nights for $495 with our Smoky Mountain Midweek Escape, a direct-booking special for our Gatlinburg and Pigeon Forge cabins. Sunday check-in, Friday check-out.",
  alternates: { canonical: "/specials" },
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Which cabins each Midweek Escape rate applies to, in the same order as the offer cards.
const OFFER_CABINS = [
  ["emerald-forest", "golden-forest", "ladyslipper", "wild-columbine", "firefly-bungalow-1"],
  ["firefly-bungalow-2"],
];

const DEFAULT_OFFERS = [
  {
    label: "A Getaway for Two",
    price: "$495",
    perNight: "Just $99 per night!",
    description:
      "Perfect for couples looking for a little more time together. Whether you're celebrating something special or simply escaping the everyday, settle in, slow down, and make yourself at home in the Smokies.",
    availability: "Available at our studio cabins and Firefly Bungalow #1.",
  },
  {
    label: "A Getaway for Family & Friends",
    price: "$595",
    perNight: "Just $119 per night!",
    description:
      "Bringing family or friends? Enjoy two king bedrooms, a full kitchen, private hot tub, and a fantastic location steps from the Pigeon Forge Parkway. More space to spread out, more time to explore, and more memories to bring home.",
    availability: "Available at Firefly Bungalow #2.",
  },
];

const DEFAULT_TERMS = [
  "Midweek special rates are for five consecutive nights, checking in Sunday and checking out Friday morning.",
  "The $495 rate applies to our studio cabins and Firefly Bungalow #1.",
  "The $595 rate applies to our two-bedroom Firefly Bungalow #2.",
  "Cleaning fees and applicable taxes are additional.",
  "Valid during January, February, March, April, May, June, and August.",
  "Holiday weeks are excluded.",
  "All offers are subject to property availability.",
  "Special rates are available exclusively through direct booking and require a personalized quote by phone or text.",
  "Special rates are not automatically applied through the online booking calendar.",
];

/** "January, February, March, August" → "Jan–Mar & Aug": consecutive months collapse into ranges. */
function monthSummary(isOpen: (m: string) => boolean): string {
  const runs: string[] = [];
  for (let i = 0; i < 12; i++) {
    if (!isOpen(MONTHS[i])) continue;
    let j = i;
    while (j + 1 < 12 && isOpen(MONTHS[j + 1])) j++;
    runs.push(i === j ? MONTHS[i].slice(0, 3) : `${MONTHS[i].slice(0, 3)}–${MONTHS[j].slice(0, 3)}`);
    i = j;
  }
  return runs.length > 1 ? `${runs.slice(0, -1).join(", ")} & ${runs.at(-1)}` : (runs[0] ?? "");
}

export default async function SpecialsPage() {
  const [sections, settings, cabins] = await Promise.all([getPageSections("specials"), getSiteSettings(), getCmsCabins()]);
  const intro = sections.intro ?? {};
  const midweek = sections.midweek ?? {};
  const when = sections.when ?? {};
  const claim = sections.claim ?? {};
  const terms = sections.terms ?? {};
  const closing = sections.closing ?? {};
  const moreSpecials = sections.moreSpecials ?? {};
  const enhancements = sections.enhancements ?? {};

  const phone = settings?.phone || site.phone;
  const digits = phone.replace(/[^\d+]/g, "");
  const phoneHref = phone === site.phone ? site.phoneHref : `tel:${digits}`;
  const smsHref = `sms:${phone === site.phone ? site.phoneHref.slice(4) : digits}?body=${encodeURIComponent(
    str(claim, "textMessage", "Hi! I'd like to ask about the Midweek Escape Special. My preferred dates and cabin are: "),
  )}`;

  const offers = objList(midweek, "offers", ["label", "price", "perNight", "description", "availability"] as const, DEFAULT_OFFERS).map(
    (offer, i) => ({ ...offer, cabins: (OFFER_CABINS[i] ?? []).map((slug) => cabins.find((c) => c.slug === slug)).filter((c) => !!c) }),
  );
  const months = strList(when, "months", ["January", "February", "March", "April", "May", "June", "August"]);
  const isOpen = (m: string) => months.some((x) => x.trim().slice(0, 3).toLowerCase() === m.slice(0, 3).toLowerCase());
  const feeNote = str(midweek, "feeNote", "Cleaning fee and applicable taxes are additional.");

  const contactButtons = (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href={phoneHref} size="lg">
        <Phone className="size-4" aria-hidden /> Call {phone}
      </ButtonLink>
      <ButtonLink href={smsHref} variant="outline-light" size="lg">
        <MessageSquareText className="size-4" aria-hidden /> Text Us
      </ButtonLink>
    </div>
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="relative isolate overflow-hidden bg-forest-950">
          <Image
            src={img(intro, "image", "/images/cabins/emerald-forest-interior.webp")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-950/40" />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
            <div className="text-cream-50">
              <p className="eyebrow text-ember-300">{str(intro, "eyebrow", "Special Offers")}</p>
              <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.04] font-medium tracking-tight text-balance sm:text-6xl">
                <Accent text={accentStr(intro, "heading", "A Weekend Just *Isn't Enough.*")} className="text-ember-300" />
              </h1>
              <p className="mt-6 max-w-xl font-serif text-xl leading-snug text-cream-50/95 sm:text-2xl">
                {str(intro, "lead", "So we're making it a little easier to stay awhile—with special rates just for guests who book with us.")}
              </p>
              <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-cream-50/75 sm:text-lg">
                {strList(intro, "paragraphs", [
                  "We believe the best mountain memories happen when there's time to slow down and enjoy them. Whether you're escaping for a little romance, exploring the Great Smoky Mountains, or simply enjoying a change of scenery, a few extra days can make all the difference.",
                  "That's why we're offering something special to our guests who book directly with Vacay To The Smokies.",
                ]).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            {/* The offer at a glance, so it's visible without scrolling. */}
            <div className="rounded-[2rem] bg-cream-50 p-6 shadow-lift sm:p-8">
              <p className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-3.5 py-1.5 text-[0.7rem] font-bold tracking-[0.2em] text-ember-300 uppercase">
                <Sparkles className="size-3.5" aria-hidden /> {str(midweek, "badge", "Book direct exclusive")}
              </p>
              <p className="mt-5 font-serif text-2xl text-forest-900">{str(midweek, "eyebrow", "The Smoky Mountain Midweek Escape")}</p>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-forest-900">
                <span className="text-sm font-semibold text-ink-600">5 nights from</span>
                <span className="font-serif text-5xl leading-none font-medium">{offers[0]?.price}</span>
              </p>
              <ul className="mt-6 space-y-3 border-t border-linen-200 pt-5 text-[0.95rem] text-forest-900">
                {[
                  { icon: Moon, text: offers.map((o) => o.perNight.replace(/!$/, "")).join(" · ") },
                  { icon: CalendarDays, text: "Sunday check-in · Friday check-out" },
                  { icon: Sun, text: monthSummary(isOpen) },
                  { icon: Phone, text: "Claim it by phone or text" },
                ]
                  .filter((f) => f.text)
                  .map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-start gap-3">
                      <Icon className="mt-0.5 size-4 shrink-0 text-ember-500" aria-hidden />
                      {text}
                    </li>
                  ))}
              </ul>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <ButtonLink href="#midweek-escape">
                  See the offer <ArrowDown className="size-4" aria-hidden />
                </ButtonLink>
                <ButtonLink href={smsHref} variant="outline-dark">
                  <MessageSquareText className="size-4" aria-hidden /> Text Us
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* The permanent offer: always the first special guests see. */}
        <section id="midweek-escape" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="eyebrow text-ember-500">{str(midweek, "eyebrow", "The Smoky Mountain Midweek Escape")}</p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-balance text-forest-900 sm:text-5xl">
                <Accent text={accentStr(midweek, "heading", "Five Nights. *More Time for the Smokies.*")} />
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-600">
                {str(
                  midweek,
                  "description",
                  "Trade the weekend rush for slow mountain mornings, scenic adventures, and cozy evenings. With five nights in the Smokies, there's time to explore Gatlinburg, Pigeon Forge, and Great Smoky Mountains National Park—and still enjoy doing absolutely nothing.",
                )}
              </p>
            </Reveal>

            <ul className="mt-14 grid gap-6 lg:grid-cols-2">
              {offers.map((offer, i) => (
                <li key={offer.label} className="min-w-0">
                  <Reveal delay={i * 0.08} className="h-full">
                    <article className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5">
                      {offer.cabins[0] && (
                        <div className="relative aspect-[16/9]">
                          <Image src={offer.cabins[0].image} alt={offer.cabins[0].name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/10 to-transparent" />
                          <p className="absolute bottom-5 left-6 font-serif text-2xl text-cream-50 sm:text-3xl">{offer.label}</p>
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-7 sm:p-9">
                        {!offer.cabins[0] && <h3 className="font-serif text-2xl text-forest-900">{offer.label}</h3>}
                        <p className="flex flex-wrap items-baseline gap-x-3">
                          <span className="font-serif text-6xl leading-none font-medium text-forest-900">{offer.price}</span>
                          <span className="text-lg font-semibold text-forest-800">for 5 nights</span>
                        </p>
                        <p className="mt-3 inline-flex w-fit rounded-full bg-ember-500/10 px-3 py-1 text-sm font-bold text-ember-600">{offer.perNight}</p>
                        <p className="mt-5 flex-1 leading-relaxed text-ink-600">{offer.description}</p>
                        <p className="mt-6 text-sm font-semibold text-forest-900">{offer.availability}</p>
                        {offer.cabins.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {offer.cabins.map((c) => (
                              <li key={c.slug}>
                                <Link
                                  href={`/cabins/${c.slug}`}
                                  className="inline-flex rounded-full bg-linen-100 px-3 py-1.5 text-xs font-semibold text-forest-800 transition-colors hover:bg-forest-900 hover:text-cream-50"
                                >
                                  {c.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                        <p className="mt-6 border-t border-linen-200 pt-4 text-sm text-ink-600 italic">{feeNote}</p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-linen-200 bg-linen-100/60 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
            <Reveal>
              <p className="eyebrow text-ember-500">{str(when, "eyebrow", "When can you visit?")}</p>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-forest-900">
                <Accent text={accentStr(when, "heading", "Sunday Check‑In · *Friday Morning Check‑Out*")} />
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-600">
                {str(
                  when,
                  "description",
                  "Whether you're looking forward to quiet winter mornings, spring wildflowers, or long summer days, there's always something beautiful waiting in the Smokies.",
                )}
              </p>
              <p className="mt-4 text-sm text-ink-600 italic">
                {str(when, "note", "Holiday weeks are excluded. All specials are subject to availability.")}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-forest-900/5 sm:p-8">
              <div className="flex items-center gap-4 rounded-2xl bg-forest-900 p-5 text-cream-50">
                <CalendarDays className="size-8 shrink-0 text-ember-300" aria-hidden />
                {/* Stacked on phones; one row from sm up. */}
                <div className="flex min-w-0 flex-1 flex-col gap-1 font-serif text-lg sm:grid sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-3 sm:text-xl">
                  <span>Sun check&#8209;in</span>
                  <span className="font-sans text-xs font-semibold tracking-wide text-mist-200 sm:text-center sm:text-sm">5 nights →</span>
                  <span>Fri check&#8209;out</span>
                </div>
              </div>
              <p className="mt-6 text-sm font-semibold text-forest-900">{str(when, "monthsLabel", "Available in these months")}</p>
              <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4" aria-label="Months the Midweek Escape is available">
                {MONTHS.map((m) => {
                  const open = isOpen(m);
                  return (
                    <li
                      key={m}
                      className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-sm font-semibold ${
                        open ? "bg-ember-500/10 text-forest-900 ring-1 ring-ember-500/30" : "bg-linen-100/60 text-ink-600/50 line-through"
                      }`}
                    >
                      {open && <Check className="size-3.5 text-ember-600" aria-hidden />}
                      {m.slice(0, 3)}
                      <span className="sr-only">{open ? " available" : " not available"}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="claim" className="grain scroll-mt-24 bg-forest-900 py-20 text-cream-50 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <Reveal>
                <p className="eyebrow text-ember-300">{str(claim, "eyebrow", "How to claim your Midweek Escape")}</p>
                <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight">
                  <Accent text={accentStr(claim, "heading", "A special rate, *just for booking with us.*")} className="text-ember-300" />
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-mist-200/85">
                  {str(claim, "description", "This offer is exclusively available when booking directly with Vacay To The Smokies.")}
                </p>
                <div className="mt-8">{contactButtons}</div>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-mist-200/70 italic">
                  {str(
                    claim,
                    "note",
                    "The special rate won't appear in our online booking calendar, so be sure to contact us directly to take advantage of this offer.",
                  )}
                </p>
              </Reveal>
              <ol className="space-y-4">
                {strList(claim, "steps", [
                  "Call or text our Guest Services team.",
                  "Mention the Midweek Escape Special, and let us know your preferred dates and cabin.",
                  "We'll check availability and put together your personalized quote!",
                ]).map((step, i) => (
                  <li key={step}>
                    <Reveal delay={i * 0.08} className="flex items-start gap-5 rounded-3xl bg-cream-50/5 p-6 ring-1 ring-cream-50/10">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ember-500 font-serif text-xl text-cream-50">{i + 1}</span>
                      <p className="pt-2 text-lg leading-relaxed">{step}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal className="rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-forest-900/5 sm:p-10">
              <h2 className="flex items-center gap-3 font-serif text-3xl font-medium text-forest-900">
                <Info className="size-6 text-ember-500" aria-hidden /> {str(terms, "heading", "A Few Things to Know")}
              </h2>
              <ul className="mt-7 grid gap-x-10 sm:grid-cols-2">
                {strList(terms, "items", DEFAULT_TERMS).map((t) => (
                  <li key={t} className="flex gap-3 border-t border-linen-200 py-3.5 text-[0.95rem] leading-relaxed text-ink-600">
                    <Check className="mt-1 size-4 shrink-0 text-ember-500" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <MoreSpecials section={moreSpecials} contactHref="/contact" />
        <RoomEnhancements section={enhancements} />

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="grain mx-auto max-w-7xl rounded-[2rem] bg-linen-100 px-6 py-14 text-center sm:px-12">
            <p className="eyebrow text-ember-500">{str(closing, "eyebrow", "The best part? There's no rush to leave.")}</p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-balance text-forest-900 sm:text-5xl">
              <Accent text={accentStr(closing, "heading", "Ready to stay a *little longer?*")} />
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-600">
              {str(closing, "description", "Call or text us and let's find your place in the Smokies.")}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href={phoneHref} size="lg">
                <Phone className="size-4" aria-hidden /> Call {phone}
              </ButtonLink>
              <ButtonLink href={smsHref} variant="outline-dark" size="lg">
                <MessageSquareText className="size-4" aria-hidden /> Text Us
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
