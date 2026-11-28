import { Link } from "react-router-dom";
import { landingPages } from "@/data/landingPages";
import { vehicleByKey, estimateFare, inr } from "@/data/vehicles";
import Photo from "./Photo";

/** One-way estimate for the page's main vehicle (or its per-km rate for rentals). */
const fromPrice = (slug: string) => {
  const p = landingPages.find((x) => x.slug === slug)!;
  const rate = vehicleByKey(p.vehicles[0]).ratePerKm;
  return p.route ? inr(estimateFare(p.route.distanceKm, rate, 1).total) : `₹${rate}/km`;
};

const PopularRoutes = () => (
  <section id="routes" className="bg-sky py-16 lg:py-24">
    <div className="container">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Popular taxi routes from Chandigarh</h2>
        <p className="mt-3 text-lg text-muted-foreground">Fares, route details, sightseeing tips and FAQs for each trip.</p>
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {landingPages.map((p, i) => (
          <li key={p.slug} className={i === landingPages.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}>
            <Link to={`/${p.slug}`} className={`group flex h-full flex-col overflow-hidden ${i === landingPages.length - 1 ? "lg:h-56 lg:flex-row" : ""} rounded-2xl bg-white shadow-[0_8px_30px_-18px_rgba(10,24,40,.5)] transition-shadow hover:shadow-[0_16px_40px_-18px_rgba(10,24,40,.6)]`}>
              <div className={`relative aspect-[16/9] overflow-hidden ${i === landingPages.length - 1 ? "lg:aspect-auto lg:h-full lg:w-[38%] lg:shrink-0" : ""}`}>
                <Photo photo={p.hero} alt={p.heroAlt} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-navy">{p.route ? `${p.route.distanceKm} km` : "12 & 16 seater"}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-extrabold group-hover:text-primary">{p.h1}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.facts.slice(1, 3).map((f) => `${f.label}: ${f.value}`).join(" · ")}</p>
                {i === landingPages.length - 1 && <p className="mt-3 hidden max-w-2xl text-sm text-muted-foreground lg:block">{p.lead}</p>}
                <div className="mt-auto flex items-end justify-between pt-5">
                  <p className="text-sm text-muted-foreground">
                    {p.route ? `${vehicleByKey(p.vehicles[0]).short.split(" (")[0]}, one way` : "Rates from"}
                    <span className="block text-xl font-extrabold text-navy">{fromPrice(p.slug)}</span>
                  </p>
                  <span className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white group-hover:bg-primary-hover">View fares</span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default PopularRoutes;
