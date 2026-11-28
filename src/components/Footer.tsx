import { Link } from "react-router-dom";
import { SITE, telHref } from "@/config/site";
import { landingPages } from "@/data/landingPages";

const explore = [
  { to: "/#routes", label: "Popular routes" },
  { to: "/#fleet", label: "Our fleet" },
  { to: "/#pricing", label: "Fares per km" },
  { to: "/#reviews", label: "Reviews" },
  { to: "/#about", label: "About us" },
  { to: "/#contact", label: "Contact" },
];

const areas = ["Himachal Pradesh", "Uttarakhand", "Jammu & Kashmir", "Ladakh (Leh)", "Punjab", "Delhi NCR"];

const Footer = () => (
  <footer className="bg-navy-deep text-white/80 pb-16 lg:pb-0">
    <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_0.8fr]">
      <div>
        <Link to="/" className="flex items-center gap-3 text-xl font-bold text-white">
          <img src="/img/logo-96.webp" alt="" width={48} height={48} className="h-12 w-12 rounded-full bg-white" loading="lazy" />
          Bharat Taxi Service
        </Link>
        <p className="mt-4 max-w-xs text-sm leading-relaxed">
          Taxis, Tempo Travellers and Force Urbanias from Chandigarh to the hills of North India, since {SITE.foundingYear}.
        </p>
        <p className="mt-3 max-w-xs text-sm leading-relaxed">
          <a href="https://urbaniasechalo.com" target="_blank" rel="noopener" className="font-semibold text-white hover:text-sun">Urbania Se Chalo</a> is
          a dedicated travel unit of Bharat Taxi Service, providing reliable transport across North India.
        </p>
        <address className="mt-5 not-italic text-sm leading-relaxed">
          <a href={telHref} className="block py-1.5 font-semibold text-white hover:text-sun">{SITE.phoneDisplay}</a>
          <a href={`mailto:${SITE.email}`} className="block py-1.5 hover:text-sun">{SITE.email}</a>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block hover:text-sun">
            {SITE.address.street}, {SITE.address.city} {SITE.address.postalCode}
          </a>
        </address>
      </div>

      <nav aria-label="Popular routes">
        <h2 className="text-base font-semibold text-white mb-4">Popular routes</h2>
        <ul className="space-y-1 text-sm">
          {landingPages.map((p) => (
            <li key={p.slug}>
              <Link to={`/${p.slug}`} className="inline-block py-1 hover:text-sun">{p.h1}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Explore">
        <h2 className="text-base font-semibold text-white mb-4">Explore</h2>
        <ul className="space-y-1 text-sm">
          {explore.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="inline-block py-1 hover:text-sun">{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <h2 className="text-base font-semibold text-white mb-4">Service areas</h2>
        <ul className="space-y-1 text-sm">
          {areas.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container flex flex-col gap-3 py-6 text-sm sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Bharat Taxi Service, Chandigarh. <Link to="/photo-credits" className="underline-offset-4 hover:underline">Photo credits</Link></p>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-sun">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-sun">Terms of Service</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
