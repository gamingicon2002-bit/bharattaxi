import { COMMONS, CommonsPhoto } from "@/data/photos";

const PhotoCredits = () => (
  <section className="container max-w-3xl pb-20 pt-28">
    <h1 className="text-3xl font-extrabold sm:text-4xl">Photo credits</h1>
    <p className="mt-4 text-muted-foreground">
      Destination and vehicle photos on this site are from Wikimedia Commons and are used under their free licences. Each
      link opens the original file page with full licence details.
    </p>
    <ul className="mt-8 divide-y divide-border border-y border-border">
      {(Object.values(COMMONS) as CommonsPhoto[]).map((p) => (
        <li key={p.file} className="py-3 text-sm">
          <a href={p.page} target="_blank" rel="noopener noreferrer license" className="font-semibold text-primary hover:underline">
            {p.caption}
          </a>
          <span className="text-muted-foreground">
            {" — "}
            {p.author ? `by ${p.author}` : "author listed on file page"}
            {p.licence ? `, ${p.licence}` : ""}, via Wikimedia Commons
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default PhotoCredits;
