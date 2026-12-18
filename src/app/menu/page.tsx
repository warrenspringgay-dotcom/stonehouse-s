import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StonehouseMenu from "@/components/StonehouseMenu";

const title = "Stonehouse’s Menu & Prices | Fish & Chips Lingdale";
const description = "View Stonehouse’s Lingdale menu and prices: traditional fish and chips cooked in beef dripping, meal deals, kids meals, sides and chip-shop favourites.";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/menu" },
  openGraph: { title, description, url: "/menu", images: ["/images/stonehouses-fish-and-chips-branded.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/stonehouses-fish-and-chips-branded.png"] },
};

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#0b0d0b] text-white">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <p className="text-sm font-bold uppercase tracking-widest text-[#d4b56b]">1 High Street, Lingdale</p>
        <h1 className="mt-3 font-serif text-4xl font-black md:text-6xl">Stonehouse’s menu &amp; prices</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">Traditional fish and chips cooked in beef dripping, with chip-shop classics and family favourites. Call ahead for collection. Please ask us about dietary requirements before ordering.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="tel:+441287658777" className="rounded-2xl bg-[#b89757] px-6 py-3 font-black text-black">Call 01287 658777</a>
          <Link href="/#visit" className="rounded-2xl border border-white/20 px-6 py-3 font-bold">Opening times &amp; directions</Link>
          <Link href="/our-history" className="rounded-2xl border border-white/20 px-6 py-3 font-bold">Our family tradition</Link>
        </div>
      </section>
      <StonehouseMenu />
      <SiteFooter />
    </main>
  );
}
