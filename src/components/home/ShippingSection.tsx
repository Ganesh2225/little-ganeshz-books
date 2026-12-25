import {
  amazonRegions,
  getMarketplacesByRegion,
} from "@/data/marketplaces";

export function ShippingSection() {
  return (
    <section id="shipping" className="scroll-mt-28 py-16 md:py-24">
      <div className="section-shell">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">
          Worldwide Amazon shipping
        </p>
        <h2 className="display-font mt-3 max-w-3xl text-3xl text-navy md:text-5xl">
          Local Amazon stores for readers around the world.
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
          Paperbacks are printed and shipped locally through these 12 Amazon country
          stores. Readers in other countries can check international delivery options
          through Amazon.com at checkout.
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {amazonRegions.map((region) => (
            <article key={region} className="paper-card rounded-[1.6rem] p-6">
              <h3 className="display-font text-2xl text-navy">{region}</h3>
              <ul className="mt-4 space-y-2 text-sm text-navy">
                {getMarketplacesByRegion(region).map((marketplace) => (
                  <li key={marketplace.id} className="rounded-2xl bg-cream px-4 py-3">
                    <span className="font-semibold">{marketplace.country}</span>
                    <span className="mt-1 block text-muted">{marketplace.domain}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
