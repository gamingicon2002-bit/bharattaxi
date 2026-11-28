import { Plane, Mountain, Building2, MapPin, Users, School } from "lucide-react";

const services = [
  { icon: Mountain, title: "Hill station tours", description: "Manali, Shimla, Dharamshala, Dalhousie, Nainital, Mussoorie and Leh with drivers used to mountain roads." },
  { icon: Plane, title: "Airport & railway pickup", description: "Pickups and drops at Chandigarh airport, railway station and ISBTs, any hour." },
  { icon: Users, title: "Family & group trips", description: "Tempo Travellers and Force Urbanias for families, friends and wedding guests." },
  { icon: MapPin, title: "One-way & outstation", description: "One-way drops and round trips anywhere in North India, billed per km." },
  { icon: Building2, title: "Corporate travel", description: "Cars for meetings, client visits, events and office off-sites." },
  { icon: School, title: "School & college tours", description: "Safe group transport for educational tours and picnics." },
];

const Services = () => (
  <section id="services" className="py-16 lg:py-24">
    <div className="container">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Every kind of trip, covered</h2>
        <p className="mt-3 text-lg text-muted-foreground">From a single airport drop to a two-week Ladakh road trip for twenty people.</p>
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.title} className="rounded-2xl border border-border p-6">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10"><s.icon className="h-6 w-6 text-primary" aria-hidden /></span>
            <h3 className="mt-4 text-lg font-extrabold">{s.title}</h3>
            <p className="mt-1.5 text-muted-foreground">{s.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
