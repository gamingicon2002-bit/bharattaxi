import { useState, useMemo } from "react";
import { Calendar, Users, Navigation, Check } from "lucide-react";
import { inputCls, btnPrimary } from "@/lib/ui";
import CityCombobox from "./CityCombobox";
import VehicleThumb from "./VehicleThumb";
import { northIndiaCities, calculateDistance, getRouteInfo } from "@/data/cities";
import { vehicles, Vehicle, MIN_KM_PER_DAY, inr } from "@/data/vehicles";
import { waHref, SITE } from "@/config/site";

interface BookingForm {
  from: string;
  to: string;
  pickupDate: string;
  dropDate: string;
  members: number;
}

const todayISO = () => new Date().toISOString().split("T")[0];

const getMockDistance = (from: string, to: string): number => {
  const realDistance = calculateDistance(from, to);
  if (realDistance) return realDistance;
  const hash = (from + to).split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return Math.floor(30 + (hash % 570));
};

const getTripDays = (pickup: string, drop: string) => {
  if (!pickup || !drop) return 1;
  const diff = Math.ceil((new Date(drop).getTime() - new Date(pickup).getTime()) / 86400000) + 1;
  return diff > 0 ? diff : 1;
};

const calculateTotalPrice = (distance: number, ratePerKm: number, pickup: string, drop: string) => {
  const days = getTripDays(pickup, drop);
  const chargeableKm = Math.max(distance, days * MIN_KM_PER_DAY);
  return { days, chargeableKm, totalPrice: chargeableKm * ratePerKm };
};

const formatDate = (s: string) =>
  s ? new Date(s).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "";

const cityName = (id: string) => northIndiaCities.find((c) => c.id === id)?.name;

const HeroBooking = () => {
  const [formData, setFormData] = useState<BookingForm>({ from: "", to: "", pickupDate: "", dropDate: "", members: 0 });
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState("");

  const routeDetails = useMemo(() => {
    if (formData.from && formData.to && formData.from !== formData.to) {
      return { distance: getMockDistance(formData.from, formData.to), route: getRouteInfo(formData.from, formData.to) };
    }
    return null;
  }, [formData.from, formData.to]);
  const distanceInKm = routeDetails?.distance ?? null;

  const handleInputChange = (field: keyof BookingForm, value: string | number) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleFindVehicles = () => {
    if (!formData.from || !formData.to || !formData.pickupDate || !formData.dropDate || formData.members <= 0) {
      setError("Fill in both cities, both dates and the number of passengers.");
      return;
    }
    if (formData.dropDate < formData.pickupDate) {
      setError("Drop date must be on or after the pickup date.");
      return;
    }
    if (!distanceInKm) {
      setError("Choose two different cities to calculate the distance.");
      return;
    }
    setError("");
    const filtered = vehicles.filter((v) => v.capacityMax >= formData.members);
    if (filtered.length === 0) {
      setError("For more than 25 passengers, call us and we will send two vehicles.");
      return;
    }
    setFilteredVehicles(filtered);
    setShowResults(true);
    setSelectedVehicle(null);
    setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleSelectVehicle = (v: Vehicle) => {
    setSelectedVehicle(v);
    setTimeout(() => document.getElementById("trip-summary")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const selectedPricing =
    selectedVehicle && distanceInKm
      ? calculateTotalPrice(distanceInKm, selectedVehicle.ratePerKm, formData.pickupDate, formData.dropDate)
      : null;

  const handleProceedToBook = () => {
    if (!selectedVehicle || !distanceInKm || !selectedPricing) return;
    const message = `New Taxi Booking Request

Route: ${cityName(formData.from)} to ${cityName(formData.to)}
Travel Dates: ${formatDate(formData.pickupDate)} to ${formatDate(formData.dropDate)}
Number of Passengers: ${formData.members}

Selected Vehicle: ${selectedVehicle.type}

Distance: Approximately ${distanceInKm} km
Trip Duration: ${selectedPricing.days} days
Chargeable Distance: ${selectedPricing.chargeableKm} km
Rate: ₹${selectedVehicle.ratePerKm} per km
Estimated Total Fare: ₹${selectedPricing.totalPrice}

Kindly confirm availability and final pricing.`;
    window.open(waHref(message), "_blank");
  };

  const today = todayISO();

  return (
    <>
      <section id="home" className="relative bg-navy-deep pt-16 lg:pt-[72px]">
        <div className="relative isolate overflow-hidden">
          <picture>
            <source type="image/webp" srcSet="/img/hero-640.webp 640w, /img/hero-1024.webp 1024w, /img/hero-1600.webp 1600w" sizes="100vw" />
            <img
              src="/img/hero-1024.webp"
              alt="Winding mountain road through green hills and snow peaks"
              width={1600}
              height={900}
              {...{ fetchpriority: "high" }}
              decoding="async"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/85 via-navy-deep/50 to-navy-deep/10" aria-hidden />
          <div className="container pb-36 pt-14 text-white sm:pb-40 lg:pb-48 lg:pt-24">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-sun" aria-hidden /> Trusted by 5000+ travellers since {SITE.foundingYear}
            </p>
            <h1 className="mt-5 max-w-3xl text-[2.5rem] font-extrabold sm:text-6xl lg:text-7xl">
              Your Himalayan holiday starts in Chandigarh
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90 sm:text-xl">
              Taxis, Innova Crystas, Tempo Travellers and Force Urbanias to Shimla, Manali, Dharamshala, Dalhousie, Kinnaur, Spiti and Leh-Ladakh —
              with drivers who know every bend of the hills.
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/90">
              {["Experienced hill drivers", "Per-km fares, no hidden costs", "24x7 support"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-sun" aria-hidden />{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container relative -mt-28 pb-12 sm:-mt-32 lg:-mt-36">
          <div className="rounded-2xl bg-white p-5 text-foreground shadow-[0_20px_50px_-20px_rgba(10,24,40,.45)] sm:p-6 lg:p-7">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-extrabold sm:text-2xl">Plan your trip and see the fare</h2>
              <p className="text-sm text-muted-foreground">Instant estimate · Confirm on WhatsApp</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_1fr_0.8fr_auto] lg:items-end">
              <CityCombobox cities={northIndiaCities} value={formData.from} onSelect={(id) => handleInputChange("from", id)} placeholder="Pickup city" label="From" />
              <CityCombobox cities={northIndiaCities} value={formData.to} onSelect={(id) => handleInputChange("to", id)} placeholder="Where to?" label="To" />
              <div>
                <label htmlFor="pickup" className="mb-1.5 block text-sm font-semibold">Pickup date</label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                  <input
                    id="pickup"
                    type="date"
                    className={`${inputCls} pl-10`}
                    min={today}
                    value={formData.pickupDate}
                    onChange={(e) => {
                      const selected = e.target.value;
                      handleInputChange("pickupDate", selected);
                      if (formData.dropDate && selected > formData.dropDate) {
                        handleInputChange("dropDate", "");
                        setError("Drop date cleared. Choose a new drop date.");
                      }
                    }}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="drop" className="mb-1.5 block text-sm font-semibold">Return date</label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                  <input
                    id="drop"
                    type="date"
                    className={`${inputCls} pl-10`}
                    min={formData.pickupDate || today}
                    value={formData.dropDate}
                    onChange={(e) => {
                      const selected = e.target.value;
                      if (formData.pickupDate && selected < formData.pickupDate) {
                        setError("Return date can't be before the pickup date.");
                        return;
                      }
                      handleInputChange("dropDate", selected);
                    }}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="members" className="mb-1.5 block text-sm font-semibold">Travellers</label>
                <div className="relative">
                  <Users className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                  <input
                    id="members"
                    type="number"
                    inputMode="numeric"
                    placeholder="e.g. 4"
                    className={`${inputCls} pl-10`}
                    min="1"
                    value={formData.members || ""}
                    onChange={(e) => handleInputChange("members", parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
              <button type="button" className={`${btnPrimary} lg:w-auto lg:px-7`} onClick={handleFindVehicles}>
                Show fares
              </button>
            </div>
            {routeDetails && (
              <p className="mt-4 flex items-start gap-2 text-sm">
                <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span><strong>{routeDetails.distance} km</strong> <span className="text-muted-foreground">— {routeDetails.route}</span></span>
              </p>
            )}
            {error && <p role="alert" className="mt-3 text-sm font-semibold text-destructive">{error}</p>}
          </div>
        </div>
      </section>

      {showResults && (
        <section id="results" className="container py-14 scroll-mt-20" aria-label="Available vehicles">
          <h2 className="mb-2 text-3xl font-bold">
            Vehicles for {cityName(formData.from)} to {cityName(formData.to)}
          </h2>
          <p className="mb-8 text-muted-foreground">
            ~{distanceInKm} km · {getTripDays(formData.pickupDate, formData.dropDate)} day trip · {formData.members} passengers
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVehicles.map((vehicle) => {
              const pricing = calculateTotalPrice(distanceInKm || 0, vehicle.ratePerKm, formData.pickupDate, formData.dropDate);
              const active = selectedVehicle?.id === vehicle.id;
              return (
                <li key={vehicle.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectVehicle(vehicle)}
                    aria-pressed={active}
                    className={`w-full rounded-2xl border bg-white p-5 text-left transition-colors ${
                      active ? "border-primary ring-2 ring-primary" : "hover:border-foreground/40"
                    }`}
                  >
                    <VehicleThumb v={vehicle} className="mb-4 aspect-[4/3] h-auto w-full" />
                    <span className="flex items-start justify-between gap-3">
                      <span>
                        <span className="block text-lg font-bold">{vehicle.short}</span>
                        <span className="text-sm text-muted-foreground">
                          Up to {vehicle.capacityMax} passengers · ₹{vehicle.ratePerKm}/km
                        </span>
                      </span>
                      {active && <Check className="h-5 w-5 text-primary" aria-hidden />}
                    </span>
                    <span className="mt-4 block text-2xl font-extrabold text-primary">{inr(pricing.totalPrice)}</span>
                    <span className="text-xs text-muted-foreground">Estimate for {pricing.chargeableKm} km</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {selectedVehicle && selectedPricing && (
        <section id="trip-summary" className="container pb-16">
          <div className="mx-auto max-w-3xl rounded-2xl border bg-white p-6 shadow-lg lg:p-8">
            <h2 className="mb-6 text-2xl font-bold">Trip summary</h2>
            <dl className="grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2">
              {[
                ["Route", `${cityName(formData.from)} to ${cityName(formData.to)}`],
                ["Dates", `${formatDate(formData.pickupDate)} – ${formatDate(formData.dropDate)}`],
                ["Duration", `${selectedPricing.days} days`],
                ["Passengers", String(formData.members)],
                ["Vehicle", selectedVehicle.type],
                ["Distance", `~${distanceInKm} km`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="my-8 rounded-xl bg-sky p-5 text-sm">
              <div className="flex justify-between py-1">
                <span>Chargeable distance (min. {MIN_KM_PER_DAY} km/day)</span>
                <span>{selectedPricing.chargeableKm} km</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Rate per km</span>
                <span>₹{selectedVehicle.ratePerKm}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-border pt-3 text-lg font-bold">
                <span>Estimated fare</span>
                <span>{inr(selectedPricing.totalPrice)}</span>
              </div>
            </div>

            <div className="mb-8 grid gap-6 text-sm sm:grid-cols-2">
              <div>
                <h3 className="mb-2 font-semibold">Included</h3>
                <ul className="space-y-1 text-muted-foreground">
                  <li>Fuel</li>
                  <li>Basic insurance</li>
                  <li>Vehicle maintenance</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold">Paid separately</h3>
                <ul className="space-y-1 text-muted-foreground">
                  <li>Tolls and parking</li>
                  <li>State permit / entry tax</li>
                  <li>Driver allowance per day</li>
                </ul>
              </div>
            </div>

            <button type="button" className={btnPrimary} onClick={handleProceedToBook}>
              Send booking on WhatsApp
            </button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              The final fare depends on actual distance, route, tolls and parking.
            </p>
          </div>
        </section>
      )}
    </>
  );
};

export default HeroBooking;
