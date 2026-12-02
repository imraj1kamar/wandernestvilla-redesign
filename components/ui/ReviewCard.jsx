import { Star } from "lucide-react";

export default function ReviewCard({ review }) {
  return (
    <article className="card-surface p-5 bg-white h-[220px] sm:h-[245px] flex flex-col justify-between min-w-0">
      <div className="min-h-0">
        <div className="flex items-center gap-1 mb-3 shrink-0">
          {Array.from({ length: review.rating || 5 }).map((_, idx) => (
            <Star key={idx} className="w-4 h-4 fill-ochre text-ochre" />
          ))}
        </div>
        <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed line-clamp-5">
          {review.quote}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-sand/70 shrink-0 min-w-0">
        <p className="text-xs font-semibold text-charcoal truncate">
          {review.route}
        </p>
        {review.author && (
          <p className="text-[11px] text-olive mt-0.5 truncate">
            {review.author}
          </p>
        )}
      </div>
    </article>
  );
}
