import { Vehicle } from "@/data/vehicles";
import { photoUrl, photoSrcSet } from "@/data/photos";

/** Vehicle photo — the same image everywhere the vehicle appears. */
const VehicleThumb = ({ v, className = "", sizes = "160px" }: { v: Vehicle; className?: string; sizes?: string }) => (
  <img
    src={v.photo ? photoUrl(v.photo, 330) : v.image}
    srcSet={v.photo ? photoSrcSet(v.photo) : undefined}
    sizes={v.photo ? sizes : undefined}
    alt={v.short}
    width={330}
    height={220}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className={`photo shrink-0 rounded-lg object-cover ${className}`}
  />
);

export default VehicleThumb;
