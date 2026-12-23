import type { Metadata } from "next";
import { ArrowRight, BadgePercent, Gift, KeyRound, Mail } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmokiesCircle } from "@/components/marketing/SmokiesCircle";
import { Accent } from "@/components/ui/Accent";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { accentStr, getPageSections, objList, str } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Join the Smokies Circle | Vacay To The Smokies",
  description: "Stayed with us before? Join the Smokies Circle for repeat-guest savings, special offers, first looks at new cabins and a welcome-back gift.",
  alternates: { canonical: "/smokies-circle" },
};

const ICONS = [BadgePercent, Mail, KeyRound, Gift];

// Worded from the owner's own copy on the Akia form. Editable in the admin panel under
// Global → smokiesCircle → perkDetails ({ title, text }); these show until that's filled in.
const PERK_DETAILS = [
  { title: "Repeat-guest savings", text: "As a returning guest, enjoy repeat-guest savings on your next qualifying direct-booked stay." },
  { title: "Special offers", text: "Exclusive offers for the circle, plus a little inspiration from the mountains between visits." },
  { title: "First looks at new cabins", text: "Be among the first to see our newest hideaways as they open." },
  { title: "A welcome-back gift", text: "A thoughtful welcome-back gift waiting for you on your next qualifying direct-booked stay." },
];

/**
 * /smokies-circle: a direct link the owner can text or email to past guests (or put on a QR code).
 * The sign-up card comes first so the form is on screen straight away; below it, what members
 * get and a way back into the cabins. The footer leaves out its own Smokies Circle band here.
 */
export default async function SmokiesCirclePage() {
  const global = await getPageSections("global");
  const s = global.smokiesCircle ?? {};
  const perks = objList(s, "perkDetails", ["title", "text"] as const, PERK_DETAILS);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream-50 pt-20">
        <SmokiesCircle page />

        <section aria-labelledby="circle-perks" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-ember-500">{str(s, "perksEyebrow", "Members of the circle")}</p>
              <h2 id="circle-perks" className="mt-3 font-serif text-3xl font-medium tracking-tight text-forest-900 sm:text-4xl">
                <Accent text={accentStr(s, "perksHeading", "A little thank-you for *coming back*")} />
              </h2>
              <p className="mt-3 text-ink-600">
                {str(s, "perksIntro", "Whether you've stayed with us before or are planning your first visit, here's what joining brings.")}
              </p>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <li key={perk.title}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <div className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-forest-900/5">
                      <span className="grid size-11 place-items-center rounded-2xl bg-linen-100 text-ember-500">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <h3 className="mt-5 font-serif text-xl text-forest-900">{perk.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">{perk.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
          <div className="grain relative flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-forest-900 px-6 py-10 text-cream-50 shadow-soft sm:px-10 sm:py-12 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                <Accent text={accentStr(s, "ctaHeading", "Ready for your *next stay?*")} className="text-ember-300" />
              </h2>
              <p className="mt-2 text-cream-50/75">{str(s, "ctaText", "Browse our cabins and book direct with your hosts.")}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/cabins" size="lg">
                Browse cabins <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/specials" size="lg" variant="outline-light">
                See specials
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer circle={false} />
    </>
  );
}
