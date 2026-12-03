import Image from "next/image";
import { ExternalLink, Gift } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { objList, str, strList, type Section } from "@/lib/cms";
import { isLive, safeHref, safeImage } from "@/lib/specials";

const FIELDS = ["show", "name", "price", "description", "image"] as const;

// The owner's current Akia menu, which takes the order, delivery time and payment.
const ORDER_URL = "https://mi.ni.app/u9enLfgW";

const DEFAULT_ITEMS = [
  {
    show: "yes",
    name: "Birthday Celebration",
    price: "$129",
    description: "Indulgent birthday cake, birthday card, and your choice of a mixed flower bouquet or balloon arrangement for the birthday guest!",
    image: "/images/enhancements/birthday-celebration.jpg",
  },
  {
    show: "yes",
    name: "DIY Charcuterie Board",
    price: "$145",
    description:
      "A gourmet and hand selected array of cheese, meats, crackers and local goodies waiting for your arrival. Includes a commemorative wood board, and instructions on how to prepare and enjoy with your special someone.",
    image: "/images/enhancements/charcuterie-board.jpg",
  },
  {
    show: "yes",
    name: "Flower Bouquet",
    price: "$129",
    description: "Arrange to have two dozen roses waiting for you upon your arrival. Let us know your preferred color and what you would like a note to say.",
    image: "/images/enhancements/flower-bouquet.jpg",
  },
  {
    show: "yes",
    name: "Roses and Chocolate",
    price: "$139",
    description: "Roses in a commemorative vase, along with an assortment of local chocolates and goodies waiting for you upon arrival.",
    image: "/images/enhancements/roses-and-chocolate.jpg",
  },
  {
    show: "yes",
    name: "Valentine's Day Special",
    price: "$189",
    description:
      "Let us create an extra special memory for your valentine by preparing your space prior to your arrival with a bouquet of roses, heart shaped rose petals on the bed, themed balloons, assorted chocolates, and a bottle of sparkling cider for toasting your love.",
    image: "/images/enhancements/valentines-day.jpg",
  },
];

/**
 * Add-ons guests can have waiting in the cabin, shown in the site's design. Ordering itself
 * stays in the owner's Akia menu (delivery window, fee, tax and payment), opened in a new tab.
 */
export function RoomEnhancements({ section }: { section: Section }) {
  const items = objList(section, "items", FIELDS, DEFAULT_ITEMS).filter((item) => isLive(item) && item.name.trim());
  if (items.length === 0) return null;
  const orderUrl = safeHref(str(section, "orderUrl", ORDER_URL), ORDER_URL);
  const buttonLabel = str(section, "buttonLabel", "Booked guests: order enhancements");

  return (
    <section id="room-enhancements" className="grain scroll-mt-24 border-t border-linen-200 bg-linen-100 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2 text-ember-500">
              <Gift className="size-4" aria-hidden /> {str(section, "eyebrow", "Room enhancements")}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-forest-900">
              {str(section, "heading", "Make It Extra Special")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              {str(
                section,
                "description",
                "Celebrating something? Have a little something waiting for you when you arrive. Already booked? Add any of these to your stay at least 3 days before you arrive and we'll have it ready in your cabin.",
              )}
            </p>
          </Reveal>
          <ButtonLink href={orderUrl} target="_blank" rel="noopener" size="lg" className="shrink-0 self-start lg:self-auto">
            {buttonLabel} <ExternalLink className="size-4" aria-hidden />
          </ButtonLink>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const image = safeImage(item.image);
            return (
              <li key={`${item.name}-${i}`} className="min-w-0">
                <Reveal delay={i * 0.05} className="h-full">
                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noopener"
                    className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-forest-900/5 transition-shadow hover:shadow-lift"
                  >
                    <div className="relative aspect-[3/2] overflow-hidden bg-linen-200">
                      {image && (
                        <Image
                          src={image}
                          alt={item.name}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-xl font-medium text-forest-900">{item.name}</h3>
                        {item.price.trim() && <p className="shrink-0 font-serif text-xl text-ember-600">{item.price}</p>}
                      </div>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{item.description}</p>
                    </div>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-600">
          {strList(section, "notes", [
            "For guests with a confirmed booking. Please order at least 3 days prior to your arrival.",
            "A $25 delivery fee and applicable tax are due when you purchase the package.",
          ]).map((note) => (
            <li key={note} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-ember-500" aria-hidden /> {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
