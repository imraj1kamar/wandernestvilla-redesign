import trustedPartnerData from "@/data/trustedPartner.json";
import SectionHeader from "@/components/ui/SectionHeader";
function DuotoneIcon({ type }) {
  if (type === "concierge-cloche") {
    return (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Cloche Dome */}
        <path
          d="M9 23C9 16.9249 13.9249 12 20 12C26.0751 12 31 16.9249 31 23H9Z"
          fill="var(--color-ochre)"
          fillOpacity="0.22"
          stroke="var(--color-ochre)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="9.5" r="2" fill="var(--color-ochre)" />
        {/* Serving Hand / Tray */}
        <path
          d="M6 26.5H27.5C29.2 26.5 30.5 27.6 30.5 29C30.5 30.4 29.2 31.5 27.5 31.5H14.5L9.5 29.5H6V26.5Z"
          fill="var(--color-forest)"
          fillOpacity="0.14"
          stroke="var(--color-forest)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "verified-ribbon") {
    return (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ribbon Tails */}
        <path
          d="M15 25L13 34L20 30.5L27 34L25 25"
          fill="var(--color-forest)"
          fillOpacity="0.16"
          stroke="var(--color-forest)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Badge Circle */}
        <circle
          cx="20"
          cy="17"
          r="9.5"
          fill="var(--color-ochre)"
          fillOpacity="0.22"
          stroke="var(--color-ochre)"
          strokeWidth="1.8"
        />
        {/* Checkmark */}
        <path
          d="M16.2 17.2L18.8 19.8L24 14.5"
          stroke="var(--color-forest)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Villa Roof */}
      <path
        d="M7 19.5L20 9.5L33 19.5"
        stroke="var(--color-ochre)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Villa Body */}
      <path
        d="M11 17.5V31H29V17.5"
        fill="var(--color-ochre)"
        fillOpacity="0.2"
        stroke="var(--color-forest)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Door */}
      <path
        d="M17.5 31V23.5H22.5V31"
        fill="var(--color-forest)"
        fillOpacity="0.18"
        stroke="var(--color-forest)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TrustedPartnerSection() {
  return (
    <section id="trusted-partner" className="container-page section-padding">
      <SectionHeader title={trustedPartnerData.heading} align="center" />

      {/* 3-Column Centered Trust Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
        {trustedPartnerData.items.map((item) => (
          <div key={item.id} className="flex flex-col items-center text-center">
            <div className="mb-3.5">
              <DuotoneIcon type={item.icon} />
            </div>

            <h3 className="font-sans text-base sm:text-lg font-semibold text-charcoal">
              {item.title}
            </h3>

            <p className="text-xs sm:text-sm text-olive mt-1 leading-relaxed max-w-xs mx-auto">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}