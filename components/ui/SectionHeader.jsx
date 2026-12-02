import Link from "next/link";
import { ArrowRight } from "lucide-react";

function SparkleAccent() {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="-mt-3 ml-1.5 text-ochre shrink-0"
    >
      <path
        d="M10 2C10.5 6.5 11.5 7.5 16 8C11.5 8.5 10.5 9.5 10 14C9.5 9.5 8.5 8.5 4 8C8.5 7.5 9.5 6.5 10 2Z"
        fill="currentColor"
        fillOpacity="0.75"
      />
      <path
        d="M21 12C21.3 14.8 22.2 15.7 25 16C22.2 16.3 21.3 17.2 21 20C20.7 17.2 19.8 16.3 17 16C19.8 15.7 20.7 14.8 21 12Z"
        fill="currentColor"
      />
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
          <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ochre mb-2 text-center">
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
          <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ochre mb-2">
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
