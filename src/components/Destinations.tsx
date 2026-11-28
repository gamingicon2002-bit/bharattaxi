import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { destinations } from "@/data/destinations";
import { waHref } from "@/config/site";
import Photo from "./Photo";

const Destinations = () => (
  <section id="destinations" className="py-16 lg:py-24">
    <div className="container">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">Where will you go next?</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            The trips Chandigarh travellers love most — we'll drive you there and wait while you explore.
          </p>
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {destinations.map((d, i) => {
          const big = i === 0;
          const inner = (
            <>
              <div className={`photo-shade relative overflow-hidden rounded-2xl ${big ? "aspect-[4/5] lg:aspect-auto lg:h-full" : "aspect-[4/5]"}`}>
                <Photo
                  photo={d.photo}
                  alt={`${d.name}, ${d.region}`}
                  sizes={big ? "(min-width: 1024px) 50vw, 50vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white sm:p-5">
                  <p className="flex items-center gap-1 text-xs font-semibold text-white/80"><MapPin className="h-3.5 w-3.5" aria-hidden />{d.region}</p>
                  <h3 className={`mt-1 font-extrabold ${big ? "text-2xl sm:text-3xl lg:text-4xl" : "text-lg sm:text-xl"}`}>{d.name}</h3>
                  <p className={`mt-1 text-sm text-white/85 ${big ? "" : "hidden sm:block"}`}>{d.blurb}</p>
                  <p className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">{d.meta}</p>
                </div>
              </div>
            </>
          );
          return (
            <li key={d.name} className={big ? "col-span-2 row-span-2 lg:col-span-2" : ""}>
              {d.href ? (
                <Link to={d.href} className="group block h-full" aria-label={`${d.name} taxi from Chandigarh`}>{inner}</Link>
              ) : (
                <a
                  href={waHref(`Hello, I want to plan a trip from Chandigarh to ${d.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full"
                  aria-label={`Enquire about a ${d.name} trip on WhatsApp`}
                >
                  {inner}
                </a>
              )}
            </li>
          );
        })}
        <li>
          <a
            href={waHref("Hello, I want to plan a custom trip from Chandigarh.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex aspect-[4/5] h-full flex-col justify-between rounded-2xl bg-navy p-4 text-white hover:bg-navy-deep sm:p-5"
          >
            <span className="text-lg font-extrabold leading-snug sm:text-xl">Somewhere else in mind?</span>
            <span className="text-sm text-white/80">Kasol, Dalhousie, Mussoorie, Nainital, Kedarnath, Vaishno Devi…</span>
            <span className="rounded-full bg-sun px-4 py-2 text-center text-sm font-bold text-navy">Plan my trip</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
);

export default Destinations;
