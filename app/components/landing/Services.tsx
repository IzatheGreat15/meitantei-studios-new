import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  FileText,
  Globe,
  LifeBuoy,
} from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string[];
};

const services: Service[] = [
  {
    icon: Globe,
    title: "Business websites",
    description:
      "Fast, mobile-friendly websites that explain what you do clearly and make it easy for the right customers to get in touch.",
    detail: ["Service pages", "SEO foundations", "Enquiry forms"],
  },
  {
    icon: CalendarCheck,
    title: "Booking & scheduling",
    description:
      "Online booking that follows your real rules (staff, services, durations, buffers) so customers book themselves and you stop playing phone tag.",
    detail: ["Online bookings", "Calendars", "Email & SMS reminders"],
  },
  {
    icon: FileText,
    title: "Quoting & invoicing tools",
    description:
      "Turn an enquiry into a professional quote in minutes using your own pricing, then track it through to an invoice without retyping anything.",
    detail: ["Quote builders", "Pricing rules", "PDF quotes & invoices"],
  },
  {
    icon: LifeBuoy,
    title: "Hosting & ongoing support",
    description:
      "We keep your site and software running, secure and up to date, and keep improving it as your business changes.",
    detail: ["Hosting", "Updates & fixes", "New features over time"],
  },
];

/**
 * Follows the light/dark toggle: white in light mode, the Hero's navy in dark
 * mode, with the logo's blues as accents in both.
 */
export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative isolate scroll-mt-16 overflow-hidden bg-page transition-colors duration-300 dark:bg-[#050a1f]"
    >
      {/* Soft brand glow, stronger in dark mode */}
      <div className="absolute -top-40 right-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-mid/10 blur-3xl dark:bg-brand-mid/20" />
      <div className="absolute bottom-0 -left-40 -z-10 h-[26rem] w-[26rem] rounded-full bg-brand-cyan/10 blur-3xl dark:bg-brand/20" />

      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,4vw,3rem)] py-[clamp(5rem,9vw,8rem)]">
        {/* Heading */}
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.3fr_1fr] md:gap-12">
          <h2
            id="services-title"
            className="font-hero text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.15] font-normal tracking-[-0.045em] text-balance text-heading"
          >
            What we build
            <br />
            <span className="text-accent-gradient">and look after.</span>
          </h2>
          <p className="max-w-[30rem] text-base leading-[1.8] text-pretty text-body">
            From the website your customers see to the tools your team uses
            behind it, each piece is built around how your business already
            works.
          </p>
        </div>

        {/* Service list */}
        <div className="grid gap-x-16 md:grid-cols-2">
          {services.map(({ icon: Icon, title, description, detail }) => (
            <article
              key={title}
              className="group relative flex flex-col border-t border-line py-8"
            >
              {/* Accent line that grows on hover */}
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-0 bg-linear-to-r from-brand to-brand-cyan transition-all duration-500 group-hover:w-full"
              />
              <div className="mb-4 flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand-mid to-brand text-white shadow-md shadow-brand/25">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-2xl leading-[1.3] font-normal tracking-[-0.025em] text-heading">
                  {title}
                </h3>
              </div>
              <p className="mb-5 max-w-[34rem] leading-[1.8] text-body">
                {description}
              </p>
              <p className="mt-auto font-ui text-[0.85rem] leading-[1.8] text-brand dark:text-brand-cyan/90">
                {detail.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
