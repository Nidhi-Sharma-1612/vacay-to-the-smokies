import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmokiesCircle } from "@/components/marketing/SmokiesCircle";

export const metadata: Metadata = {
  title: "Join the Smokies Circle | Vacay To The Smokies",
  description: "Stayed with us before? Join the Smokies Circle for repeat-guest savings, special offers, first looks at new cabins and a welcome-back gift.",
  alternates: { canonical: "/smokies-circle" },
};

/**
 * /smokies-circle: a direct link the owner can text or email to past guests (or put on a QR code),
 * opening straight onto the Smokies Circle sign-up. Same card and Akia form as the band above
 * every page's footer, so the footer leaves that band out here.
 */
export default function SmokiesCirclePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream-50 pt-20">
        <SmokiesCircle page />
      </main>
      <Footer circle={false} />
    </>
  );
}
