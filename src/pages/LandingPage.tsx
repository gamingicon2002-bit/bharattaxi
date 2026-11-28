import { Link, useParams } from "react-router-dom";
import { ChevronDown, Phone, Check } from "lucide-react";
import { landingBySlug, landingPages, LandingPage as LP } from "@/data/landingPages";
import { vehicleByKey, estimateFare, inr, MIN_KM_PER_DAY } from "@/data/vehicles";
import { SITE, telHref, waHref } from "@/config/site";
import Photo from "@/components/Photo";
import VehicleThumb from "@/components/VehicleThumb";
import QuoteForm from "@/components/QuoteForm";
import NotFound from "./NotFound";

const FareTable = ({ page }: { page: LP }) => {
  const r = page.route;
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-[0_8px_30px_-20px_rgba(10,24,40,.5)]">
      <table className="w-full text-left text-sm sm:text-base">
        <caption className="sr-only">{page.fareHeading}</caption>
        <thead className="bg-navy text-white text-sm">
          <tr>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Vehicle</th>
            <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">Seats</th>
            <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">Per km</th>
            {r ? (
              <>
                <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-4">One way</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-4">{r.roundTripDays}-day round trip</th>
              </>
            ) : (
              <th scope="col" className="px-4 py-3 text-right font-semibold">Per day, outstation (min.)</th>
            )}
          </tr>
        </thead>
        <tbody>
          {page.vehicles.map((k) => {
            const v = vehicleByKey(k);
            return (
              <tr key={k} className="border-t border-border">
                <th scope="row" className="px-3 py-3 font-semibold sm:px-4">
                  <span className="flex items-center gap-3">
                    <VehicleThumb v={v} className="hidden h-14 w-20 sm:block" />
                    <span>
                      {v.short}
                      <span className="block text-xs font-normal text-muted-foreground sm:hidden">{v.capacityMax} seats · ₹{v.ratePerKm}/km</span>
                    </span>
                  </span>
                </th>
                <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{v.capacityMax}</td>
                <td className="hidden px-4 py-3 sm:table-cell">₹{v.ratePerKm}</td>
                {r ? (
                  <>
                    <td className="px-3 py-3 text-right font-extrabold sm:px-4 text-primary tabular-nums">
                      {inr(estimateFare(r.distanceKm, v.ratePerKm, 1).total)}
                    </td>
                    <td className="px-3 py-3 text-right font-extrabold sm:px-4 text-primary tabular-nums">
                      {inr(estimateFare(r.distanceKm * 2, v.ratePerKm, r.roundTripDays).total)}
                    </td>
                  </>
                ) : (
                  <td className="px-3 py-3 text-right font-extrabold sm:px-4 text-primary tabular-nums">
                    {inr(MIN_KM_PER_DAY * v.ratePerKm)}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const LandingPage = () => {
  const { slug = "" } = useParams();
  const page = landingBySlug(slug);
  if (!page) return <NotFound />;

  const related = page.related.map(landingBySlug).filter(Boolean) as LP[];
  const routeLabel = page.route ? `${page.route.from} to ${page.route.to}` : page.h1;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep pt-16 text-white lg:pt-[72px]">
        <div className="absolute inset-0 -z-10">
          <Photo photo={page.hero} alt={page.heroAlt} sizes="100vw" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/90 via-navy-deep/65 to-navy-deep/30" aria-hidden />
        <div className="container py-10 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75">
            <ol className="flex flex-wrap gap-1.5">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-white">{page.breadcrumb}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
            <div className="min-w-0">
              <h1 className="text-[2.4rem] font-extrabold sm:text-5xl lg:text-6xl">{page.h1}</h1>
              <p className="mt-4 max-w-xl text-lg text-white/90">{page.lead}</p>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {page.facts.map((f) => (
                  <li key={f.label} className="rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur">
                    <span className="block text-xs text-white/75">{f.label}</span>
                    <span className="block text-sm font-bold">{f.value}</span>
                  </li>
                ))}
              </ul>
              <a href={telHref} className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-navy hover:bg-sun">
                <Phone className="h-4 w-4 text-primary" aria-hidden /> Call {SITE.phoneDisplay}
              </a>
            </div>
            <QuoteForm routeLabel={routeLabel} vehicleKeys={page.vehicles} showTripType={!!page.route} />
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{page.fareHeading}</h2>
          <p className="mt-3 max-w-[68ch] text-muted-foreground">
            {page.route
              ? `Estimates use ${page.route.distanceKm} km each way and our minimum of ${MIN_KM_PER_DAY} km per day. Fuel is included. Tolls, parking, Himachal entry tax and driver allowance are extra.`
              : `Outstation trips are billed for at least ${MIN_KM_PER_DAY} km per day. Fuel is included. Tolls, parking, state taxes and driver allowance are extra.`}
          </p>
          <div className="mt-8"><FareTable page={page} /></div>
        </div>
      </section>

      <section className="bg-sky py-14 lg:py-16" aria-label="Photos">
        <div className="container">
          <ul className="grid gap-4 sm:grid-cols-3">
            {page.gallery.map((g) => (
              <li key={g.caption}>
                <figure>
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                    <Photo photo={g.photo} alt={g.caption} sizes="(min-width: 640px) 33vw, 100vw" />
                  </div>
                  <figcaption className="mt-2 text-sm font-semibold text-muted-foreground">{g.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="py-14 lg:py-20">
        <div className="container grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0 space-y-14">
            {page.sections.map((s) => (
              <section key={s.h2} className="prose-copy">
                <h2 className="text-2xl font-extrabold lg:text-3xl">{s.h2}</h2>
                {s.paras && <div className="mt-4 text-[1.05rem] text-muted-foreground">{s.paras.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>}
                {s.list && (
                  <ul className="mt-4 space-y-2.5 text-[1.05rem]">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3">
                        <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-navy p-6 text-white">
              <p className="text-lg font-extrabold">Ready to book {page.route ? `${page.route.from} to ${page.route.to}` : "your Urbania"}?</p>
              <p className="mt-2 text-sm text-white/80">Share your date and group size — we reply with the final fare in minutes.</p>
              <a href={waHref(`Hello, I want to book: ${routeLabel}.`)} target="_blank" rel="noopener noreferrer" className="mt-5 block rounded-xl bg-[#13703a] py-3 text-center font-bold hover:bg-[#0f5c2f]">WhatsApp us</a>
              <a href={telHref} className="mt-2 block rounded-xl bg-white py-3 text-center font-bold text-navy hover:bg-sun">Call {SITE.phoneDisplay}</a>
            </div>
          </aside>
        </div>
      </div>

      <section className="bg-sky py-14 lg:py-20">
        <div className="container max-w-3xl">
          <h2 className="text-2xl font-extrabold lg:text-3xl">Frequently asked questions</h2>
          <div className="mt-6 space-y-3">
            {page.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white px-5 py-4 shadow-[0_8px_30px_-24px_rgba(10,24,40,.6)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-bold sm:text-lg">{f.q}</h3>
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container">
          <h2 className="text-2xl font-extrabold lg:text-3xl">You may also like</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/${r.slug}`} className="group block overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_-20px_rgba(10,24,40,.5)]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <Photo photo={r.hero} alt={r.heroAlt} sizes="(min-width: 1024px) 25vw, 50vw" className="transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <p className="p-4 font-extrabold group-hover:text-primary">{r.h1}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">
            More routes:{" "}
            {landingPages
              .filter((p) => p.slug !== page.slug && !page.related.includes(p.slug))
              .map((p, i, arr) => (
                <span key={p.slug}>
                  <Link to={`/${p.slug}`} className="font-semibold text-foreground underline-offset-4 hover:underline">{p.h1}</Link>
                  {i < arr.length - 1 ? ", " : ""}
                </span>
              ))}
            {". "}
            <Link to="/#fleet" className="font-semibold text-foreground underline-offset-4 hover:underline">See the full fleet</Link> or{" "}
            <Link to="/#pricing" className="font-semibold text-foreground underline-offset-4 hover:underline">all fares per km</Link>.
          </p>
        </div>
      </section>
    </>
  );
};

export default LandingPage;
