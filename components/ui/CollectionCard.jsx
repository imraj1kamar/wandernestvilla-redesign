import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";

export default function CollectionCard({
  title,
  subtitle,
  image,
  href = "/villas",
  rating,
  variant = "collection", // "collection" | "guide"
}) {
  const isGuide = variant === "guide";

  return (
    <Link
      href={href}
      className={`group relative block rounded-2xl overflow-hidden bg-sand shadow-xs ${
        isGuide ? "h-64 sm:h-72" : "h-42 sm:h-80"
      }`}
    >
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />

      <div
        className={`absolute bottom-5 inset-x-4 text-white ${
          isGuide ? "text-left" : "text-center"
        }`}
      >
        <h3
          className={
            isGuide
              ? "font-sans font-semibold text-base leading-snug"
              : "font-serif text-2xl font-normal leading-snug"
          }
        >
          {title}
        </h3>

        {subtitle && (
          <p className="text-xs text-white/80 mt-1 line-clamp-1">{subtitle}</p>
        )}

        {rating && (
          <div className="flex items-center gap-1 mt-2">
            {Array.from({ length: rating }).map((_, i) => (
              <Star
                key={i}
                className="w-3.5 h-3.5 fill-ochre text-ochre"
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}