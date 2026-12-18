import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const title = "150 Years of Family Tradition | Stonehouse’s Lingdale";
const description = "Discover Stonehouse’s family heritage in Lingdale: over 150 years in the same family and traditional fish and chips still cooked in beef dripping.";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/our-history" },
  openGraph: { title, description, url: "/our-history", images: ["/images/stonehouses-shop-front.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/stonehouses-shop-front.jpg"] },
};
export default function HeritagePage() {
  return (
    <main className="min-h-screen bg-[#0b0d0b] text-white">
      <SiteHeader />
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-[#d4b56b]">Stonehouse’s • Lingdale</p>
          <h1 className="mt-4 font-serif text-5xl font-black leading-tight md:text-6xl">Over 150 years of family tradition</h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">Stonehouse’s has been in the same family for over 150 years. We’re proud of that heritage and of keeping the tradition alive in the food we serve on Lingdale High Street today.</p>
          <p className="mt-4 text-lg leading-8 text-zinc-300">Times change, but our approach stays simple: freshly cooked fish, proper chips and the kind of friendly service you expect from your local chippy.</p>
          <Link href="/menu" className="mt-7 inline-flex rounded-2xl bg-[#b89757] px-6 py-3 font-black text-black">Explore our menu</Link>
        </div>
        <Image src="/images/stonehouses-shop-front.jpg" alt="Stonehouse’s fish and chip shop on Lingdale High Street" width={1200} height={900} priority className="aspect-[4/3] rounded-[2rem] border border-[#b89757]/30 object-cover" />
      </section>
      <section id="beef-dripping" className="scroll-mt-32 border-y border-white/10 bg-[#f5efe3] text-[#161814]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
          <Image src="/images/stonehouses-fish-lift.jpg" alt="Freshly battered fish lifted from the fryer at Stonehouse’s" width={1200} height={900} className="aspect-[4/3] rounded-[2rem] object-cover" />
          <div>
            <h2 className="font-serif text-4xl font-black md:text-5xl">Still cooked in beef dripping</h2>
            <p className="mt-5 text-lg leading-8">Beef dripping is part of the traditional British chip-shop cooking method. We still use it for our fish and chips, giving them that distinctive, traditional flavour.</p>
            <p className="mt-4 leading-7">If you have an allergy or dietary requirement, please speak to us before you order. Beef dripping is an animal fat and is not suitable for vegetarian or vegan diets.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <h2 className="font-serif text-4xl font-black">Visit your traditional village chippy</h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">Find us at 1 High Street, Lingdale, whether you’re local or visiting from Boosbeck, Skelton, Moorsholm or the surrounding villages.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/#visit" className="rounded-2xl bg-[#b89757] px-6 py-3 font-black text-black">Opening times &amp; directions</Link>
          <a href="tel:+441287658777" className="rounded-2xl border border-white/20 px-6 py-3 font-bold">Call 01287 658777</a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
