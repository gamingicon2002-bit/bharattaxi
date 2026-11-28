import { waHref } from "@/config/site";
import Photo from "./Photo";

const ExperienceBand = () => (
  <section className="relative isolate overflow-hidden bg-navy-deep text-white">
    <div className="absolute inset-0 -z-10">
      <Photo photo="solangSnow" alt="Solang Valley under snow, near Manali" sizes="100vw" />
    </div>
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/90 via-navy-deep/60 to-transparent" aria-hidden />
    <div className="container py-20 lg:py-28">
      <h2 className="max-w-xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">More than a ride to the hills</h2>
      <p className="mt-4 max-w-lg text-lg text-white/90">
        Snow at Solang, paragliding at Bir, sunrise at Kufri, a dip at Vashisht hot springs — tell us what you want to see and
        your driver will plan the day around it.
      </p>
      <a
        href={waHref("Hello, I want help planning a Himachal trip with sightseeing.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex rounded-full bg-sun px-7 py-3.5 font-bold text-navy hover:bg-white"
      >
        Plan my itinerary on WhatsApp
      </a>
    </div>
  </section>
);

export default ExperienceBand;
