const stats = [
  { value: "10+", label: "years on hill routes" },
  { value: "5000+", label: "customers driven" },
  { value: "50+", label: "destinations covered" },
];

const regions = ["Himachal Pradesh", "Uttarakhand", "Jammu & Kashmir", "Ladakh (Leh)", "Punjab", "Delhi NCR"];

const About = () => (
  <section id="about" className="py-16 lg:py-24">
    <div className="container grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="prose-copy">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Chandigarh’s hill travel specialists</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Bharat Taxi Service has been driving travellers from Chandigarh into the hills of North India for over a decade.
          We started with a few cars on the Shimla and Manali routes and now run sedans, SUVs, Tempo Travellers and Force
          Urbanias for solo travellers, families and large groups.
        </p>
        <p className="text-lg text-muted-foreground">
          Our drivers know the mountain roads well — where to stop, when to leave and how to drive safely in fog, rain and
          snow — so your trip is as good as the place you are going to.
        </p>
        <p className="text-lg text-muted-foreground">
          <a href="https://urbaniasechalo.com" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">Urbania Se Chalo</a> is
          a dedicated travel unit of Bharat Taxi Service, providing reliable transport across North India.
        </p>
        <h3 className="mt-8 text-lg font-bold">Where we go</h3>
        <p className="mt-2 text-muted-foreground">{regions.join(", ")}.</p>
      </div>
      <div className="flex flex-col gap-8">
        <img src="/img/logo-192.webp" alt="Bharat Taxi Service logo" width={160} height={160} loading="lazy" className="h-40 w-40" />
        <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-extrabold text-primary">{s.value}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
