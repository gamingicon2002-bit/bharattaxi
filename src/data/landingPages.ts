import { VehicleKey, estimateFare, vehicleByKey, inr } from "./vehicles";
import { PhotoKey } from "./photos";

export interface LPSection {
  h2: string;
  paras?: string[];
  list?: string[];
}

export interface LandingPage {
  slug: string;
  /** <title> — keep under ~60 chars */
  title: string;
  /** meta description — keep 140–160 chars */
  description: string;
  h1: string;
  lead: string;
  breadcrumb: string;
  /** Hero photo + short gallery */
  hero: PhotoKey;
  heroAlt: string;
  gallery: { photo: PhotoKey; caption: string }[];
  facts: { label: string; value: string }[];
  /** Route used for estimates; omitted for local/rental pages */
  route?: { from: string; to: string; distanceKm: number; roundTripDays: number };
  /** Rows of the fare table, first one is pre-selected in the quote form */
  vehicles: VehicleKey[];
  fareHeading: string;
  sections: LPSection[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** Service name for schema.org */
  serviceName: string;
}

const est = (k: VehicleKey, km: number, days: number) =>
  inr(estimateFare(km, vehicleByKey(k).ratePerKm, days).total);

const MANALI_KM = 310;
const SHIMLA_KM = 113;

export const landingPages: LandingPage[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "chandigarh-to-manali-taxi",
    title: "Chandigarh to Manali Taxi | One Way & Round Trip Cab Fare",
    description:
      "Book Chandigarh to Manali taxi with experienced hill drivers. Sedan, Ertiga, Innova Crysta, Tempo Traveller & Urbania. One way & round trip fares, 24x7 booking.",
    h1: "Chandigarh to Manali Taxi",
    lead:
      "One-way drops and round trips from Chandigarh, Mohali, Panchkula and Zirakpur to Manali — with drivers who do the Kiratpur–Mandi–Kullu highway every week.",
    breadcrumb: "Chandigarh to Manali Taxi",
    hero: "solangSnow",
    heroAlt: "Solang Valley under snow, near Manali",
    gallery: [
      { photo: "hadimba", caption: "Hidimba Devi Temple in the cedar forest, Manali" },
      { photo: "solangSummer", caption: "Solang Valley, Manali, in summer" },
      { photo: "vTraveller", caption: "On the Manali–Leh highway" },
    ],
    facts: [
      { label: "Distance", value: "~280–310 km" },
      { label: "Drive time", value: "7–8 hours" },
      { label: "Route", value: "Kiratpur – Bilaspur – Mandi – Kullu" },
      { label: "Vehicles", value: "4 to 25 seats" },
    ],
    route: { from: "Chandigarh", to: "Manali", distanceKm: MANALI_KM, roundTripDays: 3 },
    vehicles: ["sedan", "ertiga", "crysta", "hycross", "tt12", "tt16", "urbania12", "urbania16"],
    fareHeading: "Chandigarh to Manali taxi fare",
    sections: [
      {
        h2: "Book a Chandigarh to Manali cab with a hill-trained driver",
        paras: [
          "The Chandigarh–Manali road climbs from the plains at Kiratpur Sahib to over 2,000 metres at Manali, with tunnels, river-side stretches along the Beas and plenty of night-time truck traffic. Our drivers are based in Chandigarh and run this route through every season, so they know where to stop, where the road is under repair and how to drive safely in fog and snow.",
          "Pick a sedan for couples, an Ertiga or Innova Crysta for families, or a Tempo Traveller or Force Urbania for groups. We pick up from your home, hotel, Chandigarh railway station, ISBT Sector 43 or Chandigarh airport, at any hour.",
        ],
      },
      {
        h2: "Chandigarh to Manali distance and route",
        paras: [
          "Manali is roughly 280–310 km from Chandigarh, depending on your pickup point and whether the driver takes the new four-lane or the older road through Swarghat. The drive usually takes 7 to 8 hours with a meal break; leaving by 6 am gets you into Manali by early afternoon.",
        ],
        list: [
          "Chandigarh → Kharar → Ropar (Rupnagar) → Kiratpur Sahib",
          "Kiratpur Sahib → Bilaspur on the four-lane with tunnels",
          "Bilaspur → Sundernagar → Mandi",
          "Mandi → Pandoh Dam → Aut tunnel → Kullu → Manali",
        ],
      },
      {
        h2: "Places to stop on the way and to see in Manali",
        paras: [
          "Good stops on the way include Kiratpur Sahib Gurudwara, the Gobind Sagar lake view at Bilaspur, Sundernagar lake, Pandoh Dam and Hanogi Mata temple above the Beas. Many travellers also add a day for Kasol and Manikaran from Bhuntar.",
          "In Manali, the usual sightseeing covers Hadimba Temple, Mall Road, Old Manali, Vashisht hot springs, Van Vihar and the Tibetan monastery. Further up are Solang Valley, the Atal Tunnel to Sissu in Lahaul and, in season, Rohtang Pass.",
        ],
      },
      {
        h2: "Good to know before your Manali trip",
        list: [
          "Rohtang Pass needs a separate vehicle permit with a daily limit, and the pass is usually closed in winter. Tell us early if you want to go.",
          "Himachal state entry tax, tolls and parking are paid on the way and are not part of the per-km rate.",
          "December to February brings snow around Solang and Sissu; carry warm clothes and allow extra time.",
          "During July and August, landslides can close parts of the highway. We will suggest a safe departure time on the day.",
          "Local Manali sightseeing is often done by Himachal-registered taxis; our car stays with you for your own itinerary on round trips.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the taxi fare from Chandigarh to Manali?",
        a: `A sedan works out to about ${est("sedan", MANALI_KM, 1)} for a one-way drop and about ${est("sedan", MANALI_KM, 3)} for a 3-day round trip, at ₹12/km. An Innova Crysta is about ${est("crysta", MANALI_KM, 1)} one way. Tolls, state tax, parking and driver allowance are extra. Call or WhatsApp us for an exact quote.`,
      },
      {
        q: "How long does it take to reach Manali from Chandigarh by taxi?",
        a: "Usually 7 to 8 hours including one meal break. Weekend traffic around Kullu and Manali, or snow in winter, can add an hour or two.",
      },
      {
        q: "Do you offer one-way taxi from Chandigarh to Manali?",
        a: "Yes. We do one-way drops to Manali, Kullu, Kasol and Manikaran, as well as round trips where the car and driver stay with you.",
      },
      {
        q: "Which car is best for a Chandigarh to Manali trip?",
        a: "For 1–4 people a sedan is the most economical. For families of 5–7 with luggage, the Innova Crysta is the most comfortable on hill roads. Groups of 8 or more should take a Tempo Traveller or Force Urbania.",
      },
      {
        q: "Can I get picked up from Chandigarh airport or railway station?",
        a: "Yes, we pick up from Chandigarh airport, Chandigarh railway station, ISBT 17 and 43, and anywhere in Mohali, Panchkula and Zirakpur.",
      },
    ],
    related: [
      "chandigarh-to-manali-innova-crysta",
      "chandigarh-to-manali-urbania",
      "chandigarh-to-shimla-taxi",
      "urbania-on-rent-in-chandigarh",
    ],
    serviceName: "Chandigarh to Manali Taxi",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chandigarh-to-shimla-taxi",
    title: "Chandigarh to Shimla Taxi | One Way & Round Trip Cab Fare",
    description:
      "Chandigarh to Shimla taxi from ₹12/km. One way drop, same-day return and Shimla–Kufri round trips in sedan, Innova Crysta, Tempo Traveller or Urbania. Book 24x7.",
    h1: "Chandigarh to Shimla Taxi",
    lead:
      "A 3-hour drive up NH-5 from Chandigarh to Shimla — book a one-way drop, a same-day return or a full Shimla, Kufri and Chail trip.",
    breadcrumb: "Chandigarh to Shimla Taxi",
    hero: "shimlaHills",
    heroAlt: "Shimla town spread across the hills",
    gallery: [
      { photo: "shimlaChurch", caption: "Christ Church on the Ridge, Shimla" },
      { photo: "shimlaCity", caption: "Shimla city from Mall Road" },
      { photo: "kufri", caption: "Green hills near Kufri" },
    ],
    facts: [
      { label: "Distance", value: "~113 km" },
      { label: "Drive time", value: "3–4 hours" },
      { label: "Route", value: "Pinjore – Parwanoo – Solan (NH-5)" },
      { label: "Vehicles", value: "4 to 25 seats" },
    ],
    route: { from: "Chandigarh", to: "Shimla", distanceKm: SHIMLA_KM, roundTripDays: 2 },
    vehicles: ["sedan", "ertiga", "crysta", "hycross", "tt12", "tt16", "urbania12", "urbania16"],
    fareHeading: "Chandigarh to Shimla taxi fare",
    sections: [
      {
        h2: "Chandigarh to Shimla cab service, any time of day",
        paras: [
          "Shimla is the closest hill station to Chandigarh, which makes it the most popular weekend trip from the Tricity. We run Chandigarh to Shimla taxis every day — early morning drops for office travellers, airport pickups for tourists and weekend round trips for families.",
          "Our drivers know the Parwanoo–Solan four-lane and the narrow last stretch into Shimla well, including the traffic restrictions around the Mall Road and the Ridge, which are pedestrian-only. We drop you at your hotel or the nearest permitted point.",
        ],
      },
      {
        h2: "Chandigarh to Shimla distance and route",
        paras: [
          "Shimla is about 113 km from Chandigarh along NH-5. The drive takes 3 to 4 hours, longer on Friday evenings and Sunday afternoons when weekend traffic builds up near Parwanoo and Shoghi.",
        ],
        list: [
          "Chandigarh → Zirakpur → Pinjore → Parwanoo",
          "Parwanoo → Dharampur → Solan on the four-lane",
          "Solan → Kandaghat → Shoghi → Shimla",
        ],
      },
      {
        h2: "Places to visit on a Shimla trip",
        paras: [
          "On the way, Pinjore Gardens, the Timber Trail ropeway at Parwanoo and a short detour to Kasauli from Dharampur are all worth a stop. Barog and Solan are good places for breakfast.",
          "In and around Shimla, plan for the Ridge, Christ Church, Mall Road, Jakhu Temple and Lakkar Bazaar, then a half-day to Kufri and Fagu. With an extra day you can add Chail, Naldehra or Mashobra.",
        ],
      },
      {
        h2: "Good to know before your Shimla trip",
        list: [
          "Snowfall in Shimla and Kufri usually comes between late December and February; roads beyond Shimla can close for a day or two.",
          "Himachal state entry tax, tolls and parking are paid on the way and are not part of the per-km rate.",
          "For a same-day Shimla visit, leave Chandigarh by 7 am so you have 5–6 hours in the hills.",
          "Large vehicles like 20 and 25 seater Tempo Travellers can't enter some inner Shimla roads; we will plan pickup points with you.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the taxi fare from Chandigarh to Shimla?",
        a: `With our minimum of 250 km per day, a sedan costs about ${est("sedan", SHIMLA_KM, 1)} for a one-day trip and about ${est("sedan", SHIMLA_KM, 2)} for a 2-day round trip at ₹12/km. An Innova Crysta is about ${est("crysta", SHIMLA_KM, 1)} for one day. Tolls, state tax, parking and driver allowance are extra.`,
      },
      {
        q: "How long is the drive from Chandigarh to Shimla?",
        a: "About 3 to 4 hours for 113 km. Weekend evenings can take longer because of traffic near Parwanoo and Shoghi.",
      },
      {
        q: "Can I do a same-day Chandigarh–Shimla–Chandigarh trip?",
        a: "Yes. Leave early in the morning, spend the day in Shimla or Kufri and return by night. This is billed as a one-day trip.",
      },
      {
        q: "Do you provide taxis from Chandigarh airport to Shimla?",
        a: "Yes, we pick up from Chandigarh airport and railway station at any hour and drive straight to your hotel in Shimla.",
      },
      {
        q: "Can the taxi take us to Kufri and Chail too?",
        a: "Yes. On a round trip the car stays with you, so you can add Kufri, Fagu, Chail, Naldehra or Kasauli to your plan.",
      },
    ],
    related: [
      "chandigarh-to-shimla-innova-crysta",
      "chandigarh-to-shimla-urbania",
      "chandigarh-to-manali-taxi",
      "urbania-on-rent-in-chandigarh",
    ],
    serviceName: "Chandigarh to Shimla Taxi",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chandigarh-to-manali-urbania",
    title: "Chandigarh to Manali Urbania on Rent | 12 & 16 Seater",
    description:
      "Hire Force Urbania from Chandigarh to Manali for groups of 8–16. Push-back seats, AC, large luggage space and experienced hill drivers. Get fare on WhatsApp.",
    h1: "Chandigarh to Manali Urbania",
    lead:
      "Force Urbania 12 and 16 seaters for group trips to Manali — more legroom, a smoother ride and more luggage space than a regular tempo traveller.",
    breadcrumb: "Chandigarh to Manali Urbania",
    hero: "solangSnow",
    heroAlt: "Solang Valley under snow, near Manali",
    gallery: [
      { photo: "hadimba", caption: "Hidimba Devi Temple in the cedar forest, Manali" },
      { photo: "solangSummer", caption: "Solang Valley, Manali, in summer" },
      { photo: "vTraveller", caption: "On the Manali–Leh highway" },
    ],
    facts: [
      { label: "Seats", value: "12 or 16" },
      { label: "Distance", value: "~280–310 km" },
      { label: "Drive time", value: "8–9 hours" },
      { label: "Best for", value: "Families, friends, office trips" },
    ],
    route: { from: "Chandigarh", to: "Manali", distanceKm: MANALI_KM, roundTripDays: 4 },
    vehicles: ["urbania12", "urbania16", "tt12", "tt16"],
    fareHeading: "Chandigarh to Manali Urbania fare",
    sections: [
      {
        h2: "Why groups choose Urbania for Manali",
        paras: [
          "The Force Urbania is built on a modern monocoque body, so it rides lower and steadier than an older tempo traveller on the curves after Mandi. Passengers get more headroom, wider windows and a quieter cabin — which matters on an 8-hour drive.",
          "It's the vehicle we recommend for extended families, college friends, wedding parties and company off-sites heading to Manali, Kullu and Kasol.",
        ],
        list: [
          "12 seater for groups of 8–12, 16 seater for 13–16",
          "Air-conditioning with vents for every row",
          "Push-back seats and wide aisle",
          "Rear luggage space plus roof carrier on request",
          "Drivers with years of experience on the Manali highway",
        ],
      },
      {
        h2: "Urbania route from Chandigarh to Manali",
        paras: [
          "The Urbania follows the same Kiratpur Sahib – Bilaspur – Mandi – Kullu highway as smaller cars. Being a larger vehicle, plan for about 8 to 9 hours with breaks. We suggest an early start so the group reaches Manali before dark.",
        ],
      },
      {
        h2: "Suggested 4-day Manali plan by Urbania",
        list: [
          "Day 1: Chandigarh to Manali, evening on Mall Road",
          "Day 2: Hadimba Temple, Vashisht, Old Manali and Van Vihar",
          "Day 3: Solang Valley and Atal Tunnel towards Sissu (subject to road status)",
          "Day 4: Kullu and Pandoh stopover, return to Chandigarh",
        ],
      },
      {
        h2: "Good to know",
        list: [
          "Some narrow lanes in Old Manali are not suitable for an Urbania; the driver will drop you at the nearest point.",
          "Himachal tax, tolls, parking and driver allowance are extra.",
          "Urbania availability is limited in peak season (May–June, December). Book 1–2 weeks ahead.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Urbania fare from Chandigarh to Manali?",
        a: `At ₹30/km, a 12 seater Urbania works out to about ${est("urbania12", MANALI_KM, 4)} for a 4-day round trip (minimum 250 km per day). The 16 seater at ₹35/km is about ${est("urbania16", MANALI_KM, 4)}. Tolls, state tax, parking and driver allowance are extra.`,
      },
      {
        q: "Is Urbania better than a tempo traveller for Manali?",
        a: "Urbania is newer, quieter and more comfortable on long hill drives. A regular tempo traveller costs less. Both are driven by the same experienced drivers.",
      },
      {
        q: "How many people can travel in an Urbania?",
        a: "We have 12 seater and 16 seater Force Urbanias. For more than 16 people, we can send a 20 or 25 seater tempo traveller or two vehicles.",
      },
      {
        q: "Can the Urbania go to Solang Valley and Atal Tunnel?",
        a: "Yes, when the road is open. Rohtang Pass needs a separate permit with a daily limit.",
      },
    ],
    related: [
      "chandigarh-to-manali-taxi",
      "chandigarh-to-shimla-urbania",
      "urbania-on-rent-in-chandigarh",
      "chandigarh-to-manali-innova-crysta",
    ],
    serviceName: "Chandigarh to Manali Force Urbania Rental",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chandigarh-to-shimla-urbania",
    title: "Chandigarh to Shimla Urbania on Rent | 12 & 16 Seater",
    description:
      "Book Force Urbania from Chandigarh to Shimla, Kufri & Chail for groups of 8–16. AC, push-back seats and experienced hill drivers. Same-day and multi-day trips.",
    h1: "Chandigarh to Shimla Urbania",
    lead:
      "Take the whole group to Shimla, Kufri and Chail in a 12 or 16 seater Force Urbania, with one driver who knows the NH-5 hills well.",
    breadcrumb: "Chandigarh to Shimla Urbania",
    hero: "shimlaHills",
    heroAlt: "Shimla town spread across the hills",
    gallery: [
      { photo: "shimlaChurch", caption: "Christ Church on the Ridge, Shimla" },
      { photo: "shimlaCity", caption: "Shimla city from Mall Road" },
      { photo: "kufri", caption: "Green hills near Kufri" },
    ],
    facts: [
      { label: "Seats", value: "12 or 16" },
      { label: "Distance", value: "~113 km" },
      { label: "Drive time", value: "3.5–4 hours" },
      { label: "Best for", value: "Weekend groups, weddings" },
    ],
    route: { from: "Chandigarh", to: "Shimla", distanceKm: SHIMLA_KM, roundTripDays: 2 },
    vehicles: ["urbania12", "urbania16", "tt12", "tt16"],
    fareHeading: "Chandigarh to Shimla Urbania fare",
    sections: [
      {
        h2: "Urbania hire for Shimla group trips",
        paras: [
          "Shimla is the easiest hill trip from Chandigarh, and an Urbania keeps a group of up to 16 together for the whole weekend. It's popular for family get-togethers, school and college reunions, corporate outings and wedding guests travelling to Shimla and Chail.",
        ],
        list: [
          "12 seater for 8–12 people, 16 seater for 13–16",
          "AC throughout the cabin, push-back seats",
          "Room for suitcases at the back",
          "Pickup from Chandigarh, Mohali, Panchkula, Zirakpur or the airport",
        ],
      },
      {
        h2: "Route and timing",
        paras: [
          "The Urbania takes NH-5 via Pinjore, Parwanoo, Dharampur and Solan. Allow 3.5 to 4 hours one way, more on Friday evening. Large vehicles have restricted entry into central Shimla, so we plan hotel drop points in advance.",
        ],
      },
      {
        h2: "Suggested 2-day Shimla plan by Urbania",
        list: [
          "Day 1: Chandigarh to Shimla with a Timber Trail or Kasauli stop; evening on the Ridge and Mall Road",
          "Day 2: Kufri and Fagu in the morning, Chail or Naldehra after lunch, return to Chandigarh",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Urbania fare from Chandigarh to Shimla?",
        a: `With the 250 km per day minimum, a 12 seater Urbania at ₹30/km costs about ${est("urbania12", SHIMLA_KM, 1)} for a one-day trip and about ${est("urbania12", SHIMLA_KM, 2)} for 2 days. The 16 seater is about ${est("urbania16", SHIMLA_KM, 2)} for 2 days. Tolls, state tax, parking and driver allowance are extra.`,
      },
      {
        q: "Can an Urbania enter Shimla Mall Road?",
        a: "No vehicle can drive on the Mall Road or the Ridge. The Urbania will drop and pick you up at the nearest permitted point or your hotel.",
      },
      {
        q: "Can we do a one-day Shimla trip in an Urbania?",
        a: "Yes. Leave Chandigarh early, cover Shimla and Kufri, and return the same night.",
      },
      {
        q: "Is Urbania available for weddings in Shimla or Chail?",
        a: "Yes, we arrange one or more Urbanias for wedding guests. Book early in wedding season.",
      },
    ],
    related: [
      "chandigarh-to-shimla-taxi",
      "chandigarh-to-manali-urbania",
      "urbania-on-rent-in-chandigarh",
      "chandigarh-to-shimla-innova-crysta",
    ],
    serviceName: "Chandigarh to Shimla Force Urbania Rental",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chandigarh-to-manali-innova-crysta",
    title: "Chandigarh to Manali Innova Crysta Taxi | Fare & Booking",
    description:
      "Book Innova Crysta taxi from Chandigarh to Manali for families of up to 7. Comfortable on hill roads, big boot, experienced driver. One way and round trip fares.",
    h1: "Chandigarh to Manali Innova Crysta",
    lead:
      "The Toyota Innova Crysta is the family favourite for the long drive to Manali — seven comfortable seats, a strong diesel engine and space for everyone's bags.",
    breadcrumb: "Chandigarh to Manali Innova Crysta",
    hero: "solangSnow",
    heroAlt: "Solang Valley under snow, near Manali",
    gallery: [
      { photo: "hadimba", caption: "Hidimba Devi Temple in the cedar forest, Manali" },
      { photo: "solangSummer", caption: "Solang Valley, Manali, in summer" },
      { photo: "vTraveller", caption: "On the Manali–Leh highway" },
    ],
    facts: [
      { label: "Seats", value: "6 + 1 or 7 + 1" },
      { label: "Rate", value: "₹18/km" },
      { label: "Drive time", value: "7–8 hours" },
      { label: "Best for", value: "Families of 5–7" },
    ],
    route: { from: "Chandigarh", to: "Manali", distanceKm: MANALI_KM, roundTripDays: 3 },
    vehicles: ["crysta", "hycross", "ertiga", "sedan"],
    fareHeading: "Chandigarh to Manali Innova Crysta fare",
    sections: [
      {
        h2: "Why the Innova Crysta suits the Manali road",
        paras: [
          "The road beyond Mandi is all climbs and bends. The Crysta's 2.4 litre diesel engine pulls steadily uphill with a full load, and its suspension keeps rear passengers comfortable — something smaller MPVs struggle with on an 8-hour drive.",
          "With captain seats in the middle row, elderly passengers and children get easy access and room to stretch. The boot holds several suitcases, and we can add a roof carrier for more.",
        ],
        list: [
          "Clean, well-maintained Crystas with working AC",
          "Drivers who do the Manali route regularly",
          "Doorstep pickup across Chandigarh Tricity",
          "One-way drop or the car stays with you for the whole trip",
        ],
      },
      {
        h2: "Crysta route from Chandigarh to Manali",
        paras: [
          "We drive via Ropar, Kiratpur Sahib, Bilaspur, Sundernagar, Mandi and Kullu. Expect 7 to 8 hours with a breakfast and lunch stop. On a round trip, your driver can take you to Solang Valley, Atal Tunnel, Kasol or Manikaran.",
        ],
      },
      {
        h2: "Innova Crysta or Innova Hycross?",
        paras: [
          "Both seat seven. The Hycross is newer with a hybrid engine and a quieter ride; the Crysta is slightly cheaper and is the proven choice on mountain roads. Tell us your group size and we will suggest the right one.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Innova Crysta fare from Chandigarh to Manali?",
        a: `At ₹18/km, a one-way drop is about ${est("crysta", MANALI_KM, 1)} and a 3-day round trip is about ${est("crysta", MANALI_KM, 3)} (minimum 250 km per day). Tolls, state tax, parking and driver allowance are extra.`,
      },
      {
        q: "How many people can travel in an Innova Crysta?",
        a: "Up to 7 passengers plus the driver. For 6 adults with lots of luggage, 6 passengers with captain seats is more comfortable.",
      },
      {
        q: "Can I book a one-way Innova Crysta to Manali?",
        a: "Yes, we offer one-way drops to Manali, Kullu and Kasol in an Innova Crysta.",
      },
      {
        q: "Is the Innova Crysta good for a Manali trip in snow?",
        a: "Yes, it's one of the most capable cars on hill roads. In snow, the driver checks road status near Solang and Atal Tunnel before going up and will tell you if a local 4x4 is needed beyond that point.",
      },
    ],
    related: [
      "chandigarh-to-manali-taxi",
      "chandigarh-to-shimla-innova-crysta",
      "chandigarh-to-manali-urbania",
      "chandigarh-to-shimla-taxi",
    ],
    serviceName: "Chandigarh to Manali Innova Crysta Taxi",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chandigarh-to-shimla-innova-crysta",
    title: "Chandigarh to Shimla Innova Crysta Taxi | Fare & Booking",
    description:
      "Innova Crysta taxi from Chandigarh to Shimla, Kufri & Chail for up to 7 people. Same-day, one way and round trips at ₹18/km. Book on call or WhatsApp 24x7.",
    h1: "Chandigarh to Shimla Innova Crysta",
    lead:
      "A spacious, comfortable Innova Crysta for the Shimla drive — ideal for families, senior citizens and business travellers.",
    breadcrumb: "Chandigarh to Shimla Innova Crysta",
    hero: "shimlaHills",
    heroAlt: "Shimla town spread across the hills",
    gallery: [
      { photo: "shimlaChurch", caption: "Christ Church on the Ridge, Shimla" },
      { photo: "shimlaCity", caption: "Shimla city from Mall Road" },
      { photo: "kufri", caption: "Green hills near Kufri" },
    ],
    facts: [
      { label: "Seats", value: "6 + 1 or 7 + 1" },
      { label: "Rate", value: "₹18/km" },
      { label: "Drive time", value: "3–4 hours" },
      { label: "Best for", value: "Families, corporate travel" },
    ],
    route: { from: "Chandigarh", to: "Shimla", distanceKm: SHIMLA_KM, roundTripDays: 2 },
    vehicles: ["crysta", "hycross", "ertiga", "sedan"],
    fareHeading: "Chandigarh to Shimla Innova Crysta fare",
    sections: [
      {
        h2: "Innova Crysta cab for Chandigarh to Shimla",
        paras: [
          "The Crysta is the most requested car for Shimla trips from Chandigarh. It handles the climb after Parwanoo easily and gives every passenger a proper seat, so a family of six can travel together without squeezing.",
          "Corporate guests and wedding families also book the Crysta for airport-to-Shimla transfers because it's comfortable, quiet and has space for formal luggage.",
        ],
        list: [
          "Well-kept Crystas with AC",
          "Pickup from Chandigarh airport, railway station or home",
          "Same-day return, one-way drop or multi-day trips",
          "Drivers familiar with Shimla's traffic rules and parking",
        ],
      },
      {
        h2: "Route and travel time",
        paras: [
          "We drive via Zirakpur, Pinjore, Parwanoo, Solan and Shoghi on NH-5. About 113 km and 3 to 4 hours. With the Crysta staying with you, Kufri, Fagu, Chail, Naldehra and Kasauli are easy to add.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Innova Crysta fare from Chandigarh to Shimla?",
        a: `At ₹18/km with a 250 km per day minimum, it's about ${est("crysta", SHIMLA_KM, 1)} for a one-day trip and about ${est("crysta", SHIMLA_KM, 2)} for a 2-day round trip. Tolls, state tax, parking and driver allowance are extra.`,
      },
      {
        q: "Can I book an Innova Crysta for a same-day Shimla trip?",
        a: "Yes. Leave Chandigarh in the morning, visit Shimla and Kufri, and be back the same night.",
      },
      {
        q: "Is an Innova Crysta available from Chandigarh airport to Shimla?",
        a: "Yes, any time of day or night. Share your flight details and the driver will wait at arrivals.",
      },
      {
        q: "How many bags fit in an Innova Crysta?",
        a: "With all seats in use, 3–4 medium suitcases fit in the boot. A roof carrier can be added for more.",
      },
    ],
    related: [
      "chandigarh-to-shimla-taxi",
      "chandigarh-to-manali-innova-crysta",
      "chandigarh-to-shimla-urbania",
      "chandigarh-to-manali-taxi",
    ],
    serviceName: "Chandigarh to Shimla Innova Crysta Taxi",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "urbania-on-rent-in-chandigarh",
    title: "Urbania on Rent in Chandigarh | 12 & 16 Seater Force Urbania",
    description:
      "Force Urbania on rent in Chandigarh, Mohali & Panchkula. 12 and 16 seater for weddings, airport transfers, corporate trips and Himachal tours. From ₹30/km.",
    h1: "Urbania on Rent in Chandigarh",
    lead:
      "Hire a 12 or 16 seater Force Urbania with driver in Chandigarh Tricity — for local use, weddings, airport runs and tours to Himachal, Punjab and beyond.",
    breadcrumb: "Urbania on Rent in Chandigarh",
    hero: "solangSummer",
    heroAlt: "Solang Valley near Manali, a favourite group trip from Chandigarh",
    gallery: [
      { photo: "shimlaChurch", caption: "Weekend group trips to Shimla" },
      { photo: "goldenTemple", caption: "Golden Temple, Amritsar" },
      { photo: "mcleodganj", caption: "McLeod Ganj, Dharamshala" },
    ],
    facts: [
      { label: "Seats", value: "12 or 16" },
      { label: "Rate", value: "From ₹30/km" },
      { label: "Pickup", value: "Chandigarh, Mohali, Panchkula, Zirakpur" },
      { label: "Availability", value: "24x7" },
    ],
    vehicles: ["urbania12", "urbania16", "tt12", "tt16", "tt20"],
    fareHeading: "Urbania rental rates in Chandigarh",
    sections: [
      {
        h2: "Urbania Se Chalo by Bharat Taxi Service",
        paras: [
          "Urbania Se Chalo is a dedicated travel unit of Bharat Taxi Service, providing reliable transport across North India. It looks after our Force Urbania bookings — from weddings and airport transfers in Chandigarh to group tours in Himachal, Punjab and Uttarakhand.",
        ],
      },
      {
        h2: "Force Urbania hire in Chandigarh Tricity",
        paras: [
          "Force Urbania is the most comfortable group vehicle you can rent in Chandigarh today. It's quieter, roomier and smoother than a conventional tempo traveller, with a modern cabin that makes long drives easy for 12 to 16 passengers.",
          "Every Urbania comes with a professional driver. Fuel is included in the per-km rate; tolls, state taxes, parking and driver allowance are charged as actuals.",
        ],
        list: [
          "12 seater Urbania — ₹30/km",
          "16 seater Urbania — ₹35/km",
          "AC cabin, push-back seats, rear luggage space",
          "Pickup anywhere in Chandigarh, Mohali, Panchkula and Zirakpur",
        ],
      },
      {
        h2: "What people rent an Urbania for",
        list: [
          "Wedding guest transfers between hotels, venues and the airport",
          "Corporate off-sites, client visits and team outings",
          "Chandigarh airport and railway station pickups for groups",
          "Hill trips to Shimla, Kasauli, Manali, Dharamshala and Dalhousie",
          "Religious trips to Amritsar, Anandpur Sahib, Naina Devi and Haridwar",
          "School and college tours",
        ],
      },
      {
        h2: "Popular Urbania trips from Chandigarh",
        paras: [
          "Our Urbanias run most often to Shimla (about 113 km) and Manali (about 300 km), followed by Kasauli, Amritsar and Dharamshala. Every outstation trip is billed with a minimum of 250 km per day, the same as our other vehicles.",
        ],
      },
      {
        h2: "Urbania vs Tempo Traveller",
        paras: [
          "If budget is the priority, a 12 or 16 seater Tempo Traveller costs less per km. If comfort on long drives matters more — for older family members, VIP guests or overnight trips — the Urbania is worth the difference.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the rent of a Force Urbania in Chandigarh?",
        a: "The 12 seater Urbania is ₹30/km and the 16 seater is ₹35/km, with a minimum of 250 km per day on outstation trips. Tolls, state taxes, parking and driver allowance are extra.",
      },
      {
        q: "Is the Urbania available for local use within Chandigarh?",
        a: "Yes, for weddings, events and city sightseeing. Call or WhatsApp us with your timings and we will quote for local use.",
      },
      {
        q: "Do you provide a driver with the Urbania?",
        a: "Yes, every Urbania comes with an experienced driver. We do not offer self-drive.",
      },
      {
        q: "How early should I book an Urbania?",
        a: "1–2 weeks ahead in wedding season and summer holidays; a few days ahead at other times. Same-day bookings depend on availability.",
      },
      {
        q: "Can I take the Urbania to Himachal Pradesh?",
        a: "Yes. Our Urbanias run regularly to Shimla, Manali, Kasauli, Dharamshala and Dalhousie with drivers experienced on hill roads.",
      },
    ],
    related: [
      "chandigarh-to-manali-urbania",
      "chandigarh-to-shimla-urbania",
      "chandigarh-to-manali-taxi",
      "chandigarh-to-shimla-taxi",
    ],
    serviceName: "Force Urbania Rental in Chandigarh",
  },
];

export const landingBySlug = (slug: string) => landingPages.find((p) => p.slug === slug);
