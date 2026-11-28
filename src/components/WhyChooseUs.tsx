import { Shield, Clock, Gauge, Users, MapPin, IndianRupee } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Experienced Hill Drivers",
    description: "Our drivers are trained to navigate challenging mountain terrains safely.",
  },
  {
    icon: Gauge,
    title: "Well-Maintained Vehicles",
    description: "Regular servicing and inspections ensure your journey is smooth and safe.",
  },
  {
    icon: Clock,
    title: "24×7 Support & Assistance",
    description: "Round-the-clock customer support for bookings, queries, and emergencies.",
  },
  {
    icon: Users,
    title: "On-Time Pickup Guarantee",
    description: "We value your time. Our drivers ensure punctual pickups every single time.",
  },
  {
    icon: MapPin,
    title: "Flexible Pickup Locations",
    description: "Book from anywhere in North India with doorstep pickup services.",
  },
  {
    icon: IndianRupee,
    title: "Transparent Billing",
    description: "Clear pricing with no hidden charges. Pay only for what you use.",
  },
];

const WhyChooseUs = () => (
  <section id="why-choose-us" className="bg-navy py-16 text-white lg:py-24">
    <div className="container">
      <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">Why travellers choose Bharat Taxi Service</h2>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <li key={f.title} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-sun/15"><f.icon className="h-6 w-6 text-sun" aria-hidden /></span>
            <h3 className="mt-4 text-lg font-extrabold">{f.title}</h3>
            <p className="mt-1.5 text-white/75">{f.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WhyChooseUs;
