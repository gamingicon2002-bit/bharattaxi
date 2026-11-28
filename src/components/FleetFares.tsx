import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, Check, X } from "lucide-react";
import { vehicles, MIN_KM_PER_DAY, Vehicle } from "@/data/vehicles";
import { waHref } from "@/config/site";
import VehicleThumb from "./VehicleThumb";

const tabs = [
  { id: "All", label: "All vehicles" },
  { id: "Sedan", label: "Sedan" },
  { id: "SUV", label: "SUV" },
  { id: "Urbania", label: "Urbania" },
  { id: "Tempo Traveller", label: "Tempo Traveller" },
] as const;

const VehicleCard = ({ v }: { v: Vehicle }) => (
  <li className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-18px_rgba(10,24,40,.45)] ring-1 ring-border/60">
    <div className="aspect-[16/10] overflow-hidden bg-muted">
      <VehicleThumb v={v} className="h-full w-full rounded-none" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
    </div>
    <div className="flex flex-1 flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-extrabold leading-snug">{v.short}</h3>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky px-2.5 py-1 text-xs font-bold text-navy">
          <Users className="h-3.5 w-3.5" aria-hidden /> {v.capacityMax}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{v.bestFor}</p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <p>
          <span className="text-3xl font-extrabold text-primary-hover">₹{v.ratePerKm}</span>
          <span className="font-semibold text-navy">/km</span>
          <span className="block text-xs text-muted-foreground">Min. {MIN_KM_PER_DAY} km/day outstation</span>
        </p>
        <a
          href={waHref(`Hello, I want to book a ${v.short}. Please share availability and fare.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-primary"
          aria-label={`Book ${v.short} on WhatsApp`}
        >
          Book
        </a>
      </div>
    </div>
  </li>
);

/** Fleet + per-km fares in one tabbed section. All panels are in the HTML for search engines. */
const FleetFares = () => {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("All");

  return (
    <section id="fleet" className="bg-sky py-16 lg:py-24">
      <span id="pricing" className="relative -top-20 block" aria-hidden />
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Choose your ride</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              One simple price per km with fuel included. Every vehicle comes with an experienced driver.
            </p>
          </div>
        </div>

        <div role="tablist" aria-label="Vehicle type" className="mt-8 flex gap-3 overflow-x-auto pb-2">
          {tabs.map((t) => {
            const on = active === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls="fleet-panel"
                onClick={() => setActive(t.id)}
                className={`shrink-0 rounded-full px-6 py-3 text-base font-bold transition-colors ${
                  on ? "bg-primary text-white shadow-[0_8px_18px_-8px_hsl(3_66%_40%/.8)]" : "bg-white text-navy hover:bg-primary/10"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="fleet-panel" aria-labelledby={`tab-${active}`}>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles
              .filter((v) => active === "All" || v.category === active)
              .map((v) => <VehicleCard key={v.key} v={v} />)}
          </ul>
        </div>

        <div className="mt-10 grid gap-4 rounded-2xl bg-white p-6 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-bold"><Check className="h-5 w-5 text-[#13703a]" aria-hidden /> Included</p>
            <p className="mt-1 text-sm text-muted-foreground">Fuel, basic insurance, vehicle maintenance</p>
          </div>
          <div>
            <p className="flex items-center gap-2 font-bold"><X className="h-5 w-5 text-primary" aria-hidden /> Paid separately</p>
            <p className="mt-1 text-sm text-muted-foreground">Tolls, parking, state permit or entry tax, driver allowance</p>
          </div>
          <div>
            <p className="font-bold">Fares for popular routes</p>
            <p className="mt-1 text-sm">
              <Link to="/chandigarh-to-manali-taxi" className="font-semibold text-primary hover:underline">Manali</Link>
              {" · "}
              <Link to="/chandigarh-to-shimla-taxi" className="font-semibold text-primary hover:underline">Shimla</Link>
              {" · "}
              <Link to="/urbania-on-rent-in-chandigarh" className="font-semibold text-primary hover:underline">Urbania hire</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FleetFares;
