// Single source of truth for vehicle rates. Booking calculator, pricing table
// and every landing page read from here.
import { PhotoKey } from "./photos";

export type VehicleKey =
  | "sedan"
  | "ertiga"
  | "crysta"
  | "hycross"
  | "urbania12"
  | "urbania16"
  | "tt12"
  | "tt12m"
  | "tt16"
  | "tt20"
  | "tt25";

export interface Vehicle {
  id: number;
  key: VehicleKey;
  type: string;
  short: string;
  category: "Sedan" | "SUV" | "Urbania" | "Tempo Traveller";
  capacityMin: number;
  capacityMax: number;
  ratePerKm: number;
  /** Verified Wikimedia Commons photo of this model */
  photo?: PhotoKey;
  /** Fallback photo URL (used only where no free photo of the model exists) */
  image?: string;
  bestFor: string;
}

export const vehicles: Vehicle[] = [
  { id: 1, key: "sedan", type: "Sedan (Swift Dzire / Etios / Glanza / Aura)", short: "Sedan (Dzire / Etios)", category: "Sedan", capacityMin: 1, capacityMax: 4, ratePerKm: 12, photo: "vDzire", bestFor: "City rides, airport transfers, outstation" },
  { id: 2, key: "ertiga", type: "SUV (Maruti Ertiga)", short: "Maruti Ertiga", category: "SUV", capacityMin: 4, capacityMax: 7, ratePerKm: 15, photo: "vErtiga", bestFor: "Budget family travel" },
  { id: 3, key: "crysta", type: "SUV (Innova Crysta)", short: "Toyota Innova Crysta", category: "SUV", capacityMin: 4, capacityMax: 7, ratePerKm: 18, photo: "vCrysta", bestFor: "Family trips, long hill journeys" },
  { id: 4, key: "hycross", type: "SUV (Toyota Hycross)", short: "Toyota Innova Hycross", category: "SUV", capacityMin: 4, capacityMax: 7, ratePerKm: 20, photo: "vHycross", bestFor: "Luxury family travel" },
  { id: 5, key: "urbania12", type: "Urbania 12 Seater", short: "Force Urbania 12 Seater", category: "Urbania", capacityMin: 8, capacityMax: 12, ratePerKm: 30, image: "https://i.pinimg.com/736x/66/8d/03/668d03d265a81b81a3df1e08480ddcdd.jpg", bestFor: "Premium group travel" },
  { id: 6, key: "urbania16", type: "Urbania 16 Seater", short: "Force Urbania 16 Seater", category: "Urbania", capacityMin: 13, capacityMax: 16, ratePerKm: 35, image: "https://i.pinimg.com/474x/f6/1c/cf/f61ccf9cf2c48d5f5bc079cd967dabcb.jpg", bestFor: "Corporate & group tours" },
  { id: 7, key: "tt12", type: "Tempo Traveller 12 Seater", short: "Tempo Traveller 12 Seater", category: "Tempo Traveller", capacityMin: 8, capacityMax: 12, ratePerKm: 25, photo: "vTraveller", bestFor: "Group tours & trips" },
  { id: 8, key: "tt12m", type: "Tempo Traveller 12 Seater Maharaja", short: "Maharaja Tempo Traveller 12 Seater", category: "Tempo Traveller", capacityMin: 8, capacityMax: 12, ratePerKm: 28, image: "https://i.pinimg.com/736x/20/8d/16/208d16a1cea841c461549d7d6270866b.jpg", bestFor: "Luxury group travel" },
  { id: 9, key: "tt16", type: "Tempo Traveller 16 Seater", short: "Tempo Traveller 16 Seater", category: "Tempo Traveller", capacityMin: 13, capacityMax: 16, ratePerKm: 30, photo: "vTraveller", bestFor: "Family & corporate travel" },
  { id: 10, key: "tt20", type: "Tempo Traveller 20 Seater", short: "Tempo Traveller 20 Seater", category: "Tempo Traveller", capacityMin: 17, capacityMax: 20, ratePerKm: 32, photo: "vTraveller26", bestFor: "Medium group travel" },
  { id: 11, key: "tt25", type: "Tempo Traveller 25 Seater", short: "Tempo Traveller 25 Seater", category: "Tempo Traveller", capacityMin: 21, capacityMax: 25, ratePerKm: 35, photo: "vTraveller26", bestFor: "Large group travel" },
];

export const vehicleByKey = (k: VehicleKey) => vehicles.find((v) => v.key === k)!;

/** Minimum billable km per day — same rule as the booking calculator. */
export const MIN_KM_PER_DAY = 250;

export const estimateFare = (distanceKm: number, ratePerKm: number, days: number) => {
  const chargeableKm = Math.max(distanceKm, days * MIN_KM_PER_DAY);
  return { chargeableKm, total: chargeableKm * ratePerKm };
};

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
