import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-forest text-white font-bold uppercase tracking-[0.06em] hover:bg-forest-dark border border-transparent",
  accent:
    "bg-ochre text-charcoal font-bold uppercase tracking-[0.06em] hover:bg-ochre-dark hover:text-white border border-transparent shadow-xs",
  outline:
    "bg-white border-[1.5px] border-charcoal text-charcoal font-bold uppercase tracking-[0.06em] hover:bg-charcoal hover:text-white",
  "outline-active":
    "bg-charcoal border-[1.5px] border-charcoal text-white font-bold uppercase tracking-[0.06em]",
  soft: "bg-sand/70 text-charcoal font-medium hover:bg-sand border border-transparent",
  ghost:
    "bg-transparent text-olive font-medium hover:text-charcoal hover:bg-sand/50 border border-transparent",
  pill: "bg-white border border-sand text-charcoal font-medium hover:border-forest hover:text-forest shadow-2xs select-none",
  "pill-active":
    "bg-forest border border-forest text-white font-medium select-none",
};

const SIZE_CLASSES = {
  xs: "px-3.5 py-1.5 text-[11px] sm:text-xs rounded-lg",
  sm: "px-4 py-2 text-xs rounded-lg",
  md: "px-5 py-2.5 text-[13px] sm:text-[14px] rounded-lg",
  lg: "px-6 py-3.5 text-[13px] sm:text-[14px] rounded-lg",
  pill: "px-4 py-2 text-xs sm:text-sm rounded-full",
};

const ICON_VARIANT_CLASSES = {
  ghost: "text-charcoal hover:bg-sand/70",
  subtle: "text-olive hover:text-charcoal hover:bg-sand/60",
  outline: "bg-white border border-sand text-charcoal hover:border-forest hover:text-forest",
  primary: "bg-forest text-white hover:bg-forest-dark",
  accent: "bg-ochre text-charcoal hover:bg-ochre-dark hover:text-white",
  glass: "bg-white/90 hover:bg-white text-charcoal backdrop-blur-xs shadow-sm",
  "glass-dark": "bg-white/15 hover:bg-white/25 text-white",
  bare: "",
};

const ICON_SIZE_CLASSES = {
  xs: "w-7 h-7",
  sm: "w-8 h-8",
  md: "w-9 h-9",
  lg: "w-10 h-10",
  xl: "w-11 h-11",
};

const ICON_SHAPE_CLASSES = {
  circle: "rounded-full",
  rounded: "rounded-xl",
  square: "rounded-lg",
};

function isExternalHref(href) {
  return (
    typeof href === "string" &&
    (href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:"))
  );
}

function buildDisplayClass(className) {
  return /(?:^|\s)hidden(?:\s|$)/.test(className) ? "" : "inline-flex";
}

function renderActionElement({ href, external, type, classes, props, content }) {
  if (href) {
    if (external || isExternalHref(href)) {
      return (
        <a href={href} className={classes} {...props}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      suppressHydrationWarning
      {...props}
    >
      {content}
    </button>
  );
}

export function Button({
  children,
  variant = "primary",
  size,
  fullWidth = false,
  leftIcon,
  rightIcon,
  href,
  external = false,
  type = "button",
  className = "",
  ...props
}) {
  const isPill = variant === "pill" || variant === "pill-active";
  const resolvedSize = size ?? (isPill ? "pill" : "md");
  const displayClass = buildDisplayClass(className);

  const classes = [
    displayClass,
    "items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    resolvedSize ? SIZE_CLASSES[resolvedSize] || "" : "",
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {leftIcon}
      {children}
      {rightIcon}
    </>
  );

  return renderActionElement({ href, external, type, classes, props, content });
}

export function IconButton({
  children,
  variant = "ghost",
  size = "md",
  shape = "circle",
  href,
  external = false,
  type = "button",
  className = "",
  ...props
}) {
  const displayClass = buildDisplayClass(className);

  const classes = [
    displayClass,
    "items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
    ICON_VARIANT_CLASSES[variant] || ICON_VARIANT_CLASSES.ghost,
    size ? ICON_SIZE_CLASSES[size] || "" : "",
    ICON_SHAPE_CLASSES[shape] || ICON_SHAPE_CLASSES.circle,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return renderActionElement({
    href,
    external,
    type,
    classes,
    props,
    content: children,
  });
}

export default Button;
