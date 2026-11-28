export const SITE = {
  name: "Bharat Taxi Service",
  url: "https://bharattaxiservice.com",
  phoneDisplay: "+91 98884 76943",
  phoneE164: "+919888476943",
  whatsapp: "919888476943",
  email: "bharattaxiservicechd@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/2WQcnSHWtF8a4uo1A",
  address: {
    street: "Plot No. 501 A, Near SBI Bank Gali No. 3, Railway Station Rd, Daria",
    city: "Chandigarh",
    region: "Chandigarh",
    postalCode: "160101",
    country: "IN",
  },
  foundingYear: 2013,
  ogImage: "/img/og-bharat-taxi.jpg",
  logo: "/img/logo-512.png",
};

export const telHref = `tel:${SITE.phoneE164}`;

export const waHref = (text = "Hello, I want to book a taxi") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
