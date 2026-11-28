import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    route: "Chandigarh to Manali",
    review:
      "Excellent service! The driver was very experienced and made us feel safe throughout our mountain journey. Highly recommended for hill trips.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    route: "Delhi to Nainital",
    review:
      "Very professional and punctual. The Innova was clean and comfortable. Fair pricing with no hidden charges. Will definitely book again.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    route: "Chandigarh to Leh",
    review:
      "Amazing experience! Long journey but the driver was experienced and patient. The vehicle was in perfect condition. Best taxi service in North India.",
    rating: 5,
  },
  {
    name: "Neha Gupta",
    route: "Dehradun to Mussoorie",
    review:
      "Great service for our family trip. The tempo traveller was spacious and comfortable. Driver was friendly and knowledgeable about local routes.",
    rating: 4,
  },
];

const Reviews = () => (
  <section id="reviews" className="bg-sky py-16 lg:py-24">
    <div className="container">
      <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">Happy travellers</h2>
      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t) => (
          <li key={t.name} className="flex flex-col rounded-2xl bg-white p-6 shadow-[0_8px_30px_-20px_rgba(10,24,40,.5)]">
            <div className="flex gap-0.5" role="img" aria-label={`${t.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-sun text-sun" : "text-border"}`} aria-hidden />
              ))}
            </div>
            <blockquote className="mt-3 flex-1 leading-relaxed">“{t.review}”</blockquote>
            <div className="mt-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 font-extrabold text-primary" aria-hidden>{t.name[0]}</span>
              <span className="text-sm">
                <span className="block font-bold">{t.name}</span>
                <span className="text-muted-foreground">{t.route}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Reviews;
