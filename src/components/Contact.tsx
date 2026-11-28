import { useState } from "react";
import { inputCls, btnPrimary } from "@/lib/ui";
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { SITE, telHref, waHref } from "@/config/site";

const Contact = () => {
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
    email:"",
  });

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formData.name || !formData.phone || !formData.message) {
    setStatus({ ok: false, msg: "Add your name, phone number and trip details." });
    return;
  }

  try {
    const res = await fetch(
      "https://tourladningformbackend.vercel.app/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
        }),
      }
    );

    if (!res.ok) {
      throw new Error("Failed to submit form");
    }


    setStatus({ ok: true, msg: "Trip details sent. We'll call you back shortly." });

    setFormData({
      name: "",
      phone: "",
      email: "",
      message: "",
    });
  } catch (error) {
    console.error(error);
    setStatus({ ok: false, msg: "Message not sent. Check your connection, or WhatsApp us instead." });
  }
};



  const channels = [
    { icon: Phone, title: "Call", value: SITE.phoneDisplay, href: telHref, note: "24x7 for bookings and help on the road" },
    { icon: MessageCircle, title: "WhatsApp", value: SITE.phoneDisplay, href: waHref(), note: "Fastest way to get a quote", external: true },
    { icon: Mail, title: "Email", value: SITE.email, href: `mailto:${SITE.email}`, note: "For tour packages and corporate accounts" },
    { icon: MapPin, title: "Office", value: `${SITE.address.street}, ${SITE.address.city} ${SITE.address.postalCode}`, href: SITE.mapsUrl, external: true },
  ];

  return (
    <section id="contact" className="bg-sky py-16 lg:py-24">
      <div className="container grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Let’s plan your trip</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Call or WhatsApp for an instant quote, or send your trip details and we will call you back.
          </p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {channels.map((c) => (
              <li key={c.title}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex gap-4 py-4 hover:text-primary"
                >
                  <c.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span>
                    <span className="block text-sm text-muted-foreground">{c.title}</span>
                    <span className="block font-semibold break-words">{c.value}</span>
                    {c.note && <span className="block text-sm text-muted-foreground">{c.note}</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-[0_8px_30px_-20px_rgba(10,24,40,.5)] lg:p-8">
          <h3 className="text-2xl font-extrabold">Send trip details</h3>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">Name</label>
              <input className={inputCls} id="c-name" autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium">Phone</label>
                <input className={inputCls} id="c-phone" type="tel" autoComplete="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">Email (optional)</label>
                <input className={inputCls} id="c-email" type="email" autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
            </div>
            <div>
              <label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium">Trip details</label>
              <textarea
                id="c-msg"
                className={`${inputCls} h-auto py-2`}
                placeholder="Route, dates, number of passengers"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
            <button type="submit" className={btnPrimary}>
              Send trip details
            </button>
            {status && (
              <p role="status" className={`text-sm font-medium ${status.ok ? "text-secondary" : "text-destructive"}`}>
                {status.msg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
