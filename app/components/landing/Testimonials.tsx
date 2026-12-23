import { Quote } from "lucide-react";

type Testimonial = {
  quote: string;
  role: string;
  business: string;
  initials: string;
  built: string;
};

/**
 * PLACEHOLDER CONTENT: these quotes are samples to show the layout.
 * Replace them with real client testimonials (with the client's permission)
 * before the site goes live.
 */
const testimonials: Testimonial[] = [
  {
    quote:
      "We used to juggle enquiries between email, Facebook and a notebook. Now every job lands in one place, quotes go out the same day, and nothing slips through.",
    role: "Owner",
    business: "Landscaping business · Sydney",
    initials: "LS",
    built: "Enquiry & quoting system",
  },
  {
    quote:
      "The booking system follows exactly how our salon runs, including the odd rules no off-the-shelf tool could handle. Clients book themselves and get reminders automatically.",
    role: "Manager",
    business: "Pet grooming salon · Perth",
    initials: "PG",
    built: "Online bookings & reminders",
  },
  {
    quote:
      "Talking straight to the person building it made all the difference. Plain-English updates, quick changes, and a dashboard my team actually uses every day.",
    role: "Director",
    business: "Plumbing company · Melbourne",
    initials: "PL",
    built: "Job dashboard & customer portal",
  },
];

/** Uses the same fixed navy → electric-blue palette as the Hero in both themes. */
export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/10 bg-[#050a1f] py-[clamp(5rem,9vw,8rem)]"
    >
      {/* Glows from the logo palette */}
      <div className="absolute -top-48 -left-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand/25 blur-3xl" />
      <div className="absolute -right-40 -bottom-56 -z-10 h-[36rem] w-[36rem] rounded-full bg-brand-mid/25 blur-3xl" />
      <div className="absolute top-1/3 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-cyan/10 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,4vw,3rem)]">
        {/* Heading row */}
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.3fr_1fr] md:gap-12">
          <h2
            id="testimonials-title"
            className="font-hero text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.15] font-normal tracking-[-0.045em] text-balance text-white"
          >
            What clients say
            <br />
            <span className="bg-linear-to-r from-brand-mid to-brand-cyan bg-clip-text text-transparent">
              after we launch.
            </span>
          </h2>
          <p className="max-w-md text-base leading-[1.8] text-pretty text-white/65">
            Small businesses that swapped spreadsheets, inboxes and
            double-handling for software built around the way they already
            work.
          </p>
        </div>

        {/* Cards */}
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li
              key={t.business}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-brand-cyan/30 hover:bg-white/[0.05]"
            >
              {/* Top highlight line */}
              <span
                aria-hidden="true"
                className="absolute inset-x-7 top-0 h-px bg-linear-to-r from-transparent via-brand-cyan/50 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
              />

              <Quote className="h-7 w-7 text-brand-cyan" aria-hidden="true" />

              <blockquote className="mt-5 flex-1 text-[1.02rem] leading-[1.75] text-white/85">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <span className="mt-6 inline-flex self-start rounded-full border border-brand-mid/30 bg-brand-mid/10 px-3 py-1 font-ui text-xs font-semibold text-brand-cyan">
                {t.built}
              </span>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-brand-mid to-brand font-ui text-sm font-bold text-white">
                  {t.initials}
                </span>
                <div>
                  <p className="font-ui text-sm font-semibold text-white">
                    {t.role}
                  </p>
                  <p className="text-xs text-white/55">{t.business}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
