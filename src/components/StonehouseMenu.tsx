const menuSections = [
  {
    title: "Fish & Chips",
    items: [
      ["Small Cod & Chips","£9.00"],
      ["Large Cod & Chips","£10.20"],
      ["Large Hake & Chips","£8.50"],
      ["Small Cod","£6.60"],
      ["Large Cod","£7.50"],
      ["Large Hake","£4.10"],
      ["Fish Bites (No Chips)","£6.30"],
      ["Fish Bites & Chips","£8.50"],
      ["Scampi Only","£5.20"],
    ],
  },
  {
    title: "Meal Deals",
    items: [
      ["Small Cod Meal Deal","£11.20"],
      ["Large Cod Meal Deal","£12.20"],
      ["Sausage Meal Deal","£6.00"],
      ["Kids Meal","£4.20"],
      ["Kids Fish & Chips","£5.00"],
      ["Scampi, Chips & Peas","£8.30"],
    ],
  },
  {
    title: "Chips & Classics",
    items: [
      ["Small Chips","£2.70"],
      ["Large Chips","£3.00"],
      ["Small Salt & Pepper Chips","£2.90"],
      ["Large Salt & Pepper Chips","£3.20"],
      ["Cheesy Chips","£3.50"],
      ["Small Sausage","£1.60"],
      ["Large Sausage","£2.30"],
      ["Footlong Sausage","£3.20"],
      ["Spam Fritter","£1.80"],
      ["Battered Beef Burger","£2.00"],
      ["Chip Buttie","£3.10"],
      ["Large Chip Buttie","£3.60"],
      ["Cheesy","£2.00"],
      ["Fishcake","£2.00"],
    ],
  },
  {
    title: "Chicken & Extras",
    items: [
      ["Southern Fried Chicken Goujons (4)","£4.00"],
      ["Chicken Burger in a Bun","£3.50"],
      ["Chicken Nuggets (6)","£2.50"],
      ["Popcorn Chicken","£3.50"],
      ["Shredded Chilli Chicken","£3.50"],
      ["Mozzarella Dipperz & Dip","£2.90"],
      ["Fish Pattie","£2.50"],
    ],
  },
  {
    title: "Sides & Sauces",
    items: [
      ["Small Curry","£1.10"],
      ["Large Curry","£1.50"],
      ["Small Mushy Peas","£1.10"],
      ["Large Mushy Peas","£1.50"],
      ["Small Gravy","£1.10"],
      ["Large Gravy","£1.50"],
      ["Homemade Garlic Sauce","£1.10"],
      ["Homemade Tartare","£1.10"],
      ["Heinz Tomato Sauce","50p"],
      ["Breadbun","60p"],
      ["Onion Rings (4)","£1.50"],
      ["Pineapple Ring","£1.00"],
      ["Pickled Egg","90p"],
      ["Scraps","Free"],
    ],
  },
  {
    title: "Drinks",
    items: [
      ["Cans (most varieties)","£1.20"],
      ["Cloudy Lemonade Can","£1.10"],
      ["Water","£1.20"],
      ["Tea","£1.10"],
      ["Coffee","£1.10"],
      ["Kids Cup Drinks","60p"],
      ["Vinegar Bottle","£1.50"],
    ],
  },
];

export default function StonehouseMenu() {
  return (
    <section id="menu" className="border-y border-white/10 bg-zinc-950/80 py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-[#d4b56b]">
            Our Menu
          </p>
          <h2 className="mt-3 font-serif text-4xl font-black md:text-5xl">
            Freshly cooked favourites
          </h2>
          <p className="mt-4 leading-7 text-zinc-300">
            Fish and chips, chip-shop classics, sides, sauces and family
            favourites from Stonehouse’s in Lingdale.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {menuSections.map((section) => (
            <div key={section.title} className="rounded-3xl border border-[#b89757]/30 bg-[#0b0d0b] p-5 shadow-xl">
              <h3 className="rounded-2xl bg-[#b89757]/10 px-4 py-3 text-center text-sm font-black uppercase tracking-[0.2em] text-[#ead39a]">
                {section.title}
              </h3>

              <div className="mt-5 space-y-3">
                {section.items.map(([name, price]) => (
                  <div key={name} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3 last:border-b-0">
                    <span className="text-sm font-medium text-zinc-100">{name}</span>
                    <span className="shrink-0 font-black text-white">{price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-zinc-500">
          Menu prices shown from the current board. Prices and availability can vary. Please check in-store or call the shop
          for the latest menu information.
        </p>
      </div>
    </section>
  );
}

