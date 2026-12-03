import { Phone, Mail, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactForm from "@/components/ui/ContactForm";
import contactData from "@/data/contact.json";

export const metadata = {
  title: "Contact Us",
  description:
    "Reach out to the Wandernest Villas concierge team for private villa bookings, group retreats, and bespoke weekend escapes.",
};

const CHANNEL_ICONS = {
  phone: Phone,
  email: Mail,
  office: MapPin,
};

export default function ContactPage() {
  const { eyebrow, title, subtitle, channels, map, form } = contactData;

  return (
    <article className="bg-cream text-charcoal pb-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <section className="container-page pt-4">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            {channels.map((channel) => {
              const Icon = CHANNEL_ICONS[channel.id] || Mail;
              return (
                <div
                  key={channel.id}
                  className="rounded-2xl bg-white border border-sand p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-olive">
                      {channel.label}
                    </p>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="font-serif text-lg font-bold text-charcoal hover:text-forest transition-colors block mt-0.5"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p className="font-serif text-lg font-bold text-charcoal mt-0.5">
                        {channel.value}
                      </p>
                    )}
                    <p className="text-xs text-olive mt-1">{channel.note}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm formConfig={form} />
          </div>
        </div>

        {/* Main Office Location Map */}
        {map?.embedUrl && (
          <div className="mt-10 rounded-2xl bg-white border border-sand overflow-hidden">
            <div className="px-6 py-4 border-b border-sand flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-charcoal">
                  {map.title}
                </h2>
                <p className="text-xs sm:text-sm text-olive">{map.address}</p>
              </div>
              {map.directionsHref && (
                <a
                  href={map.directionsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold uppercase tracking-[0.08em] text-forest hover:text-forest-dark transition-colors"
                >
                  Open in Maps
                </a>
              )}
            </div>
            <div className="w-full h-[300px] sm:h-[380px] bg-sand">
              <iframe
                title={map.title}
                src={map.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </section>
    </article>
  );
}
