import { PhotoKey } from "./photos";

export interface Destination {
  name: string;
  region: string;
  photo: PhotoKey;
  /** Shown on the card — distance from Chandigarh or a short hook */
  meta: string;
  blurb: string;
  /** Route page if we have one, otherwise a WhatsApp enquiry */
  href?: string;
}

export const destinations: Destination[] = [
  { name: "Manali", region: "Himachal Pradesh", photo: "solangSnow", meta: "310 km · 7–8 hrs", blurb: "Snow at Solang, Atal Tunnel, Old Manali cafés", href: "/chandigarh-to-manali-taxi" },
  { name: "Shimla", region: "Himachal Pradesh", photo: "shimlaChurch", meta: "113 km · 3–4 hrs", blurb: "The Ridge, Mall Road, Kufri and Chail", href: "/chandigarh-to-shimla-taxi" },
  { name: "Dharamshala & McLeodganj", region: "Himachal Pradesh", photo: "mcleodganj", meta: "235 km · 6 hrs", blurb: "Monasteries, Triund trek, tea gardens" },
  { name: "Leh–Ladakh", region: "Ladakh", photo: "pangong", meta: "Road trip via Manali", blurb: "Pangong, Nubra, Khardung La" },
  { name: "Spiti Valley", region: "Himachal Pradesh", photo: "keyMonastery", meta: "Circuit via Shimla", blurb: "Key Monastery, Chandratal, Kaza" },
  { name: "Amritsar", region: "Punjab", photo: "goldenTemple", meta: "230 km · 5 hrs", blurb: "Golden Temple and Wagah Border" },
  { name: "Rishikesh", region: "Uttarakhand", photo: "rishikesh", meta: "210 km · 5 hrs", blurb: "Rafting, Ganga Aarti, Laxman Jhula" },
  { name: "Bir Billing", region: "Himachal Pradesh", photo: "bir", meta: "Paragliding capital", blurb: "Tandem flights, monasteries, cafés" },
];
