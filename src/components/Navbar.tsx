import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { SITE, telHref, waHref } from "@/config/site";
import { landingPages } from "@/data/landingPages";

const navLinks = [
  { to: "/#destinations", label: "Destinations" },
  { to: "/#routes", label: "Taxi routes" },
  { to: "/#fleet", label: "Fleet" },
  { to: "/#pricing", label: "Fares" },
  { to: "/#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [routesOpen, setRoutesOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the routes menu on any click outside it
  useEffect(() => {
    if (!routesOpen) return;
    const close = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-routes-menu]")) setRoutesOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [routesOpen]);

  // Close menus whenever the page changes
  useEffect(() => {
    setRoutesOpen(false);
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white shadow-[0_1px_0_rgba(16,35,58,.08)]">
      <nav className="container flex h-16 items-center justify-between gap-4 lg:h-[72px]" aria-label="Main">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src="/img/logo-96.webp" alt="" width={48} height={48} className="h-11 w-11 lg:h-12 lg:w-12" />
          <span className="leading-tight">
            <span className="block text-lg font-extrabold text-navy">Bharat Taxi Service</span>
            <span className="hidden text-xs font-medium text-muted-foreground sm:block">Chandigarh · Since {SITE.foundingYear}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 text-[0.95rem] font-semibold lg:flex">
          {navLinks.map((l) =>
            l.label === "Taxi routes" ? (
              <li
                key={l.to}
                className="group relative"
                data-routes-menu
                onMouseLeave={() => setRoutesOpen(false)}
                onKeyDown={(e) => e.key === "Escape" && setRoutesOpen(false)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setRoutesOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={routesOpen}
                  aria-controls="routes-menu"
                  onClick={() => setRoutesOpen(true)}
                  onMouseEnter={() => setRoutesOpen(true)}
                  className="flex items-center gap-1 text-navy/80 transition-colors hover:text-primary"
                >
                  Popular routes
                  <ChevronDown className={`h-4 w-4 transition-transform ${routesOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {/* Links stay in the HTML (hidden visually) so search engines can follow them */}
                <div
                  id="routes-menu"
                  className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 ${routesOpen ? "block" : "hidden"}`}
                >
                  <ul className="w-80 rounded-2xl bg-white p-2 shadow-[0_20px_50px_-15px_rgba(10,24,40,.35)] ring-1 ring-border">
                    {landingPages.map((p) => (
                      <li key={p.slug}>
                        <Link
                          to={`/${p.slug}`}
                          onClick={(e) => {
                            setRoutesOpen(false);
                            e.currentTarget.blur();
                          }}
                          className="block rounded-xl px-4 py-2.5 text-[0.95rem] font-semibold text-navy hover:bg-sky hover:text-primary"
                        >
                          {p.h1}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={l.to}>
                <Link to={l.to} className="text-navy/80 transition-colors hover:text-primary">{l.label}</Link>
              </li>
            ),
          )}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={telHref} className="flex items-center gap-2 font-bold text-navy">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sky"><Phone className="h-4 w-4 text-primary" aria-hidden /></span>
            {SITE.phoneDisplay}
          </a>
          <a href={waHref()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-5 py-2.5 font-bold text-white hover:bg-primary-hover">
            Book now
          </a>
        </div>

        <button className="-mr-2 p-2 lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-white lg:hidden">
          <ul className="container py-2">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={() => setOpen(false)} className="block border-b border-border/70 py-3 font-semibold">{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="container pb-5">
            <p className="mb-1 text-sm font-bold text-muted-foreground">Popular routes</p>
            <ul>
              {landingPages.map((p) => (
                <li key={p.slug}>
                  <Link to={`/${p.slug}`} onClick={() => setOpen(false)} className="block py-1.5 text-sm hover:text-primary">{p.h1}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;