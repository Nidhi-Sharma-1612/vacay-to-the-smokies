import Image from "next/image";
import { Check } from "lucide-react";
import { Accent } from "@/components/ui/Accent";
import { Reveal } from "@/components/ui/Reveal";
import { accentStr, getPageSections, img, str, strList } from "@/lib/cms";
import { SmokiesCircleForm } from "./SmokiesCircleForm";

/**
 * "Smokies Circle": the owner's Akia marketing opt-in, in a band just above the footer on every
 * page (the owner chose this placement, Dec 2026). One card split in two: a lit cabin at dusk with
 * the headline and perks (echoing the form's "the porchlight's always on" message without
 * repeating its paragraph), and the Akia form on clean white. Copy and photo are editable in the
 * admin panel under Global → smokiesCircle; the defaults below show until it's filled in.
 *
 * `page` renders the same card as the main content of /smokies-circle (the direct link the owner
 * sends to guests): a page heading (h1) and no scroll-in animation, so it's there on arrival.
 */
export async function SmokiesCircle({ page = false }: { page?: boolean }) {
  const global = await getPageSections("global");
  const s = global.smokiesCircle ?? {};
  const Heading = page ? "h1" : "h2";
  const Wrap = page ? "div" : Reveal;
  const perks = strList(s, "perks", ["Repeat-guest savings", "Special offers", "First looks at new cabins", "A welcome-back gift"]);

  return (
    <section aria-labelledby="smokies-circle" className={page ? "bg-cream-50 pt-8 pb-16 sm:pt-12 sm:pb-24" : "bg-cream-50 pt-20 pb-8 sm:pt-24"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Wrap>
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5 lg:grid-cols-2">
            {/* Photo with the headline */}
            <div
              className={`relative isolate flex flex-col justify-end p-6 text-cream-50 sm:p-10 lg:min-h-full ${page ? "min-h-[17rem] sm:min-h-[22rem] lg:min-h-[36rem]" : "min-h-[22rem]"}`}
            >
              <Image
                src={img(s, "image", "/images/cabins/just-opened.jpg")}
                alt="A log cabin glowing with warm lights at dusk among fall trees"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="-z-10 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/90 via-forest-950/45 to-forest-950/5" aria-hidden />

              <p className="eyebrow text-ember-300">{str(s, "eyebrow", "Smokies Circle")}</p>
              <Heading id="smokies-circle" className="mt-3 font-serif text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-5xl">
                <Accent text={accentStr(s, "heading", "The porchlight's *always on.*")} className="text-ember-300" />
              </Heading>
              <p className="mt-3 max-w-md text-cream-50/80">{str(s, "description", "Stayed with us before? Join our circle of returning guests.")}</p>
              <ul className={`mt-6 flex-wrap gap-2 ${page ? "hidden sm:flex" : "flex"}`}>
                {perks.map((perk) => (
                  <li key={perk} className="inline-flex items-center gap-1.5 rounded-full border border-cream-50/20 bg-forest-950/40 px-3 py-1.5 text-sm backdrop-blur-sm">
                    <Check className="size-3.5 text-ember-300" aria-hidden /> {perk}
                  </li>
                ))}
              </ul>
            </div>

            {/* The Akia form on clean white */}
            <div className="flex items-center justify-center px-2 py-6 sm:px-6 sm:py-8">
              <SmokiesCircleForm />
            </div>
          </div>
        </Wrap>
      </div>
    </section>
  );
}
