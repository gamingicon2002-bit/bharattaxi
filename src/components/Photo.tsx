import { PhotoKey, COMMONS, photoUrl, photoSrcSet } from "@/data/photos";

interface PhotoProps {
  photo: PhotoKey;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** Wikimedia Commons photo; cropping is done with object-cover by the container. */
const Photo = ({ photo, alt, sizes = "(min-width: 1024px) 33vw, 100vw", priority, className = "" }: PhotoProps) => {
  const p = COMMONS[photo];
  return (
    <img
      src={photoUrl(photo, 960)}
      srcSet={photoSrcSet(photo)}
      sizes={sizes}
      alt={alt ?? p.caption}
      width={960}
      height={Math.round((960 * p.h) / p.w)}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchpriority: "high" } : {})}
      className={`photo h-full w-full object-cover ${className}`}
    />
  );
};

export default Photo;
