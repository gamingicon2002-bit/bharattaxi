import { useState } from "react";
import { vehicles, VehicleKey, vehicleByKey } from "@/data/vehicles";
import { waHref } from "@/config/site";
import VehicleThumb from "./VehicleThumb";

interface QuoteFormProps {
  routeLabel: string;
  vehicleKeys: VehicleKey[];
  showTripType?: boolean;
}

const field = "h-11 w-full rounded-xl border border-input bg-white px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Lightweight route quote form — sends prefilled details to WhatsApp. */
const QuoteForm = ({ routeLabel, vehicleKeys, showTripType = true }: QuoteFormProps) => {
  const [vehicle, setVehicle] = useState<VehicleKey>(vehicleKeys[0]);
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("");
  const [trip, setTrip] = useState("Round trip");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = vehicleByKey(vehicle);
    const lines = [
      `Booking enquiry: ${routeLabel}`,
      `Vehicle: ${v.short} (₹${v.ratePerKm}/km)`,
      showTripType ? `Trip: ${trip}` : "",
      date ? `Travel date: ${date}` : "",
      people ? `Passengers: ${people}` : "",
      "Please share availability and final fare.",
    ].filter(Boolean);
    window.open(waHref(lines.join("\n")), "_blank");
  };

  const others = vehicles.filter((v) => !vehicleKeys.includes(v.key));

  return (
    <form onSubmit={submit} className="rounded-2xl bg-white p-6 text-foreground shadow-[0_20px_50px_-20px_rgba(10,24,40,.5)]">
      <h2 className="text-xl font-extrabold">Get your fare on WhatsApp</h2>
      <p className="mt-1 text-sm text-muted-foreground">Reply in minutes, 24x7.</p>
      <div className="mt-4 space-y-3">
        <div>
          <label htmlFor="q-vehicle" className="mb-1 block text-sm font-medium">Vehicle</label>
          <select id="q-vehicle" className={field} value={vehicle} onChange={(e) => setVehicle(e.target.value as VehicleKey)}>
            {vehicleKeys.map((k) => {
              const v = vehicleByKey(k);
              return <option key={k} value={k}>{v.short} — ₹{v.ratePerKm}/km</option>;
            })}
            <optgroup label="Other vehicles">
              {others.map((v) => <option key={v.key} value={v.key}>{v.short} — ₹{v.ratePerKm}/km</option>)}
            </optgroup>
          </select>
          <div className="mt-2 flex items-center gap-3 rounded-xl bg-sky p-2">
            <VehicleThumb v={vehicleByKey(vehicle)} className="h-12 w-16" />
            <span className="text-sm">
              <span className="block font-bold">{vehicleByKey(vehicle).short}</span>
              <span className="text-muted-foreground">Up to {vehicleByKey(vehicle).capacityMax} seats · ₹{vehicleByKey(vehicle).ratePerKm}/km</span>
            </span>
          </div>
        </div>
        {showTripType && (
          <fieldset>
            <legend className="mb-1 text-sm font-medium">Trip</legend>
            <div className="grid grid-cols-2 gap-2">
              {["One way", "Round trip"].map((t) => (
                <label key={t} className={`flex h-11 cursor-pointer items-center justify-center rounded-xl border text-sm font-medium ${trip === t ? "border-primary bg-primary/10 text-primary" : "border-input"}`}>
                  <input type="radio" name="trip" value={t} checked={trip === t} onChange={() => setTrip(t)} className="sr-only" />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="q-date" className="mb-1 block text-sm font-medium">Date</label>
            <input id="q-date" type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label htmlFor="q-people" className="mb-1 block text-sm font-medium">Passengers</label>
            <input id="q-people" type="number" min={1} inputMode="numeric" className={field} value={people} onChange={(e) => setPeople(e.target.value)} />
          </div>
        </div>
        <button type="submit" className="h-12 w-full rounded-xl bg-primary font-bold text-primary-foreground hover:bg-primary-hover">
          Send on WhatsApp
        </button>
      </div>
    </form>
  );
};

export default QuoteForm;
