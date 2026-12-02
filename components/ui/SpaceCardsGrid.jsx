import { BedDouble } from "lucide-react";

export default function SpaceCardsGrid({ title, spaces = [] }) {
  if (spaces.length === 0) return null;

  return (
    <div>
      {title && (
        <h3 className="font-serif text-2xl text-charcoal mb-4">{title}</h3>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {spaces.map((space) => (
          <div
            key={space.id}
            className="card-surface p-5 flex flex-col justify-between bg-white"
          >
            <div>
              <div className="w-9 h-9 rounded-xl bg-sand/80 flex items-center justify-center text-charcoal mb-3">
                <BedDouble className="w-4 h-4" />
              </div>
              <h4 className="font-sans font-semibold text-sm sm:text-base text-charcoal">
                {space.title}
              </h4>
              {space.subtitle && (
                <p className="text-xs font-medium text-ochre-dark mt-1">
                  {space.subtitle}
                </p>
              )}
              {space.description && (
                <p className="text-xs text-olive mt-2 leading-relaxed">
                  {space.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}