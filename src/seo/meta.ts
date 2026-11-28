import { SITE } from "@/config/site";
import { landingBySlug, landingPages, LandingPage } from "@/data/landingPages";
import { vehicleByKey } from "@/data/vehicles";

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  jsonLd: object[];
}

const abs = (p: string) => SITE.url + p;

export const businessLd = () => ({
  "@context": "https://schema.org",
  "@type": "TaxiService",
  "@id": abs("/#business"),
  name: SITE.name,
  url: abs("/"),
  logo: abs(SITE.logo),
  image: abs(SITE.ogImage),
  telephone: SITE.phoneE164,
  email: SITE.email,
  priceRange: "₹₹",
  foundingDate: String(SITE.foundingYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  hasMap: SITE.mapsUrl,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: ["Chandigarh", "Mohali", "Panchkula", "Himachal Pradesh", "Punjab", "Uttarakhand", "Jammu and Kashmir", "Ladakh"],
});

const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

const landingLd = (p: LandingPage) => {
  const rates = p.vehicles.map((k) => vehicleByKey(k).ratePerKm);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: p.serviceName,
      serviceType: p.serviceName,
      description: p.description,
      url: abs(`/${p.slug}`),
      provider: { "@id": abs("/#business") },
      areaServed: p.route ? [p.route.from, p.route.to] : ["Chandigarh", "Mohali", "Panchkula"],
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: Math.min(...rates),
        highPrice: Math.max(...rates),
        description: "Per km rate; tolls, state tax, parking and driver allowance extra",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: p.breadcrumb, path: `/${p.slug}` },
    ]),
  ];
};

export const getMeta = (pathname: string): PageMeta => {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return {
      path,
      title: "Bharat Taxi Service Chandigarh | Taxi & Tempo Traveller for Himachal",
      description:
        "Chandigarh taxi, Innova Crysta, Tempo Traveller & Force Urbania hire for Manali, Shimla and all of North India. Experienced hill drivers, per-km pricing, 24x7.",
      jsonLd: [
        businessLd(),
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE.name,
          url: abs("/"),
        },
      ],
    };
  }
  if (path === "/terms") {
    return {
      path,
      title: "Terms & Conditions | Bharat Taxi Service",
      description: "Booking, payment, cancellation and travel terms for Bharat Taxi Service, Chandigarh.",
      jsonLd: [],
    };
  }
  if (path === "/privacy") {
    return {
      path,
      title: "Privacy Policy | Bharat Taxi Service",
      description: "How Bharat Taxi Service collects and uses the details you share when booking a taxi.",
      jsonLd: [],
    };
  }
  if (path === "/photo-credits") {
    return {
      path,
      title: "Photo credits | Bharat Taxi Service",
      description: "Credits and licences for the destination and vehicle photos used on Bharat Taxi Service.",
      noindex: true,
      jsonLd: [],
    };
  }
  const lp = landingBySlug(path.slice(1));
  if (lp) {
    return { path, title: lp.title, description: lp.description, jsonLd: [businessLd(), ...landingLd(lp)] };
  }
  return {
    path,
    title: "Page not found | Bharat Taxi Service",
    description: "This page does not exist. Book a taxi from Chandigarh to Manali, Shimla and across North India.",
    noindex: true,
    jsonLd: [],
  };
};

/** All indexable paths — used for prerendering and sitemap.xml */
export const indexablePaths = ["/", ...landingPages.map((p) => `/${p.slug}`), "/terms", "/privacy"];

/** Serialize meta into <head> tags (used at build time). */
export const renderHeadTags = (m: PageMeta) => {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const url = abs(m.path === "/" ? "/" : m.path);
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    m.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    ...m.jsonLd.map(
      (j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`,
    ),
  ].join("\n    ");
};
