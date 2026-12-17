import { Accent } from "@/components/ui/Accent";
import { Reveal } from "@/components/ui/Reveal";
import { accentStr, getPageSections, str } from "@/lib/cms";
import { SmokiesCircleForm } from "./SmokiesCircleForm";

/**
 * "Join the Smokies Circle": the owner's Akia marketing opt-in, in a band just above the footer on
 * every page (the owner chose this placement, Dec 2026). Copy is editable in the admin panel under
 * Global → smokiesCircle; the defaults below show until it's filled in.
 */
export async function SmokiesCircle() {
  const global = await getPageSections("global");
  const s = global.smokiesCircle ?? {};

  return (
    <section aria-labelledby="smokies-circle" className="bg-cream-50 pt-20 pb-8 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-[2rem] bg-linen-100 p-6 ring-1 ring-forest-900/5 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:p-12">
          <Reveal>
            <p className="eyebrow text-ember-500">{str(s, "eyebrow", "Smokies Circle")}</p>
            <h2 id="smokies-circle" className="mt-3 font-serif text-4xl font-medium tracking-tight text-balance text-forest-900 sm:text-5xl">
              <Accent text={accentStr(s, "heading", "Join the *Smokies Circle*")} />
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-600">
              {str(s, "description", "Stayed with us before? Join our circle of returning guests for repeat-guest savings, special offers and first looks at new cabins, by email or text.")}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white p-4 shadow-soft ring-1 ring-forest-900/5 sm:p-6">
              <SmokiesCircleForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
