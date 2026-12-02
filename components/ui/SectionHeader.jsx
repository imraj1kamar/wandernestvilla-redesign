import Link from "next/link";
import { ArrowRight } from "lucide-react";

function SparkleAccent() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon-minimal -mt-3 ml-1.5 text-ochre"
    >
      <path d="M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2L12 3Z" />
      <path d="M19.5 15.5L20.3 17.7L22.5 18.5L20.3 19.3L19.5 21.5L18.7 19.3L16.5 18.5L18.7 17.7L19.5 15.5Z" />
    </svg>
  );
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  withLines = true,
  withSparkles = true,
  actionLabel,
  actionHref,
  rightAction,
  children,
  className = "",
}) {
  const isCentered = align === "center";

  const titleNode = (
    <span className="inline-flex items-start justify-center">
      <h2
        className={`section-title ${isCentered ? "text-center" : "text-left"}`}
      >
        {title}
      </h2>
      {withSparkles && <SparkleAccent />}
    </span>
  );

  if (isCentered) {
    const lineVisibility = rightAction ? "hidden lg:block" : "hidden sm:block";
    const lineWidth = rightAction ? "w-12 xl:w-24" : "w-12 sm:w-20 lg:w-28";

    return (
      <div className={`mb-10 ${className}`.trim()}>
        {eyebrow && (
          <span className="block eyebrow-label text-ochre-dark mb-2 text-center">
            {eyebrow}
          </span>
        )}

        <div className="relative flex flex-col sm:block items-center text-center gap-4">
          <div className="flex items-center justify-center gap-4">
            {withLines && (
              <span
                className={`${lineVisibility} h-px ${lineWidth} bg-ochre/45 shrink-0`}
              />
            )}
            {titleNode}
            {withLines && (
              <span
                className={`${lineVisibility} h-px ${lineWidth} bg-ochre/45 shrink-0`}
              />
            )}
          </div>

          {rightAction && (
            <div className="sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2">
              {rightAction}
            </div>
          )}
        </div>

        {subtitle && (
          <p className="section-subtitle text-center max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}

        {children && (
          <div className="mt-2.5 flex justify-center">{children}</div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left ${className}`.trim()}
    >
      <div>
        {eyebrow && (
          <span className="block eyebrow-label text-ochre-dark mb-2">
            {eyebrow}
          </span>
        )}
        {titleNode}
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
        {children && <div className="mt-2.5">{children}</div>}
      </div>

      {rightAction}

      {!rightAction && actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline shrink-0"
        >
          {actionLabel} <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
