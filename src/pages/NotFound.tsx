import { Link } from "react-router-dom";
import { landingPages } from "@/data/landingPages";

const NotFound = () => (
  <section className="container pt-32 pb-24">
    <h1 className="text-4xl font-bold">This page doesn't exist</h1>
    <p className="mt-4 text-lg text-muted-foreground">
      The link may be old or mistyped. Go to the <Link to="/" className="text-primary underline">home page</Link> or pick a route:
    </p>
    <ul className="mt-6 space-y-2">
      {landingPages.map((p) => (
        <li key={p.slug}><Link to={`/${p.slug}`} className="font-semibold hover:text-primary">{p.h1}</Link></li>
      ))}
    </ul>
  </section>
);

export default NotFound;
