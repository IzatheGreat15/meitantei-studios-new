import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "../case-studies/data";

/** Follows the light/dark toggle, using the logo's blues as accents. */
export default function CaseStudies() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-line bg-page transition-colors duration-300 dark:bg-[#050a1f]"
    >
      <div className="absolute -top-32 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-cyan/10 blur-3xl dark:bg-brand/20" />
      <div className="absolute right-0 bottom-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-brand-mid/10 blur-3xl dark:bg-brand-mid/15" />

      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,4vw,3rem)] py-[clamp(5rem,9vw,8rem)]">
        {/* Heading */}
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.3fr_1fr] md:gap-12">
          <h2
            id="work-title"
            className="font-hero text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.15] font-normal tracking-[-0.045em] text-balance text-heading"
          >
            Software we&apos;ve built
            <br />
            <span className="text-accent-gradient">that runs real businesses.</span>
          </h2>
          <p className="max-w-[30rem] text-base leading-[1.8] text-pretty text-body">
            Not just websites. Each of these is used every day to take orders,
            manage bookings or run a clinic.
          </p>
        </div>

        {/* Projects */}
        <div className="grid gap-x-10 gap-y-16 lg:grid-cols-2">
          {caseStudies.map((p) => (
            <article
              key={p.slug}
              className={`group relative border-t border-line pt-8 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-8 has-[a:focus-visible]:outline-brand-mid ${
                p.featured ? "grid items-center gap-10 lg:col-span-2 lg:grid-cols-[1fr_1.35fr]" : "flex flex-col"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-0 bg-linear-to-r from-brand to-brand-cyan transition-all duration-500 group-hover:w-full"
              />

              {/* Copy */}
              <div className={`flex flex-col items-start ${p.featured ? "" : "order-2 mt-8 flex-1"}`}>
                <p className="mb-1 font-ui text-sm font-semibold text-heading">{p.client}</p>
                <p className="mb-6 font-ui text-[0.85rem] text-brand dark:text-brand-cyan">{p.type}</p>
                <h3
                  className={`mb-4 leading-[1.2] font-normal tracking-[-0.03em] text-heading ${
                    p.featured ? "text-[clamp(1.8rem,2.8vw,2.6rem)]" : "text-2xl"
                  }`}
                >
                  {/* Stretched link: the whole card opens the case study */}
                  <Link
                    href={`/case-studies/${p.slug}`}
                    className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
                  >
                    {p.title}
                  </Link>
                </h3>
                <p className="mb-6 leading-[1.8] text-body">{p.description}</p>
                <ul className="mt-auto flex w-full flex-wrap gap-2 border-t border-line-soft pt-5">
                  {p.detail.map((d) => (
                    <li
                      key={d}
                      className="rounded-full border border-brand-mid/25 bg-brand-mid/[0.06] px-3 py-1 font-ui text-xs font-medium text-brand dark:bg-brand-mid/10 dark:text-brand-cyan"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className="mt-6 inline-flex items-center gap-2 font-ui text-[0.9rem] font-semibold text-brand transition-colors group-hover:text-brand-mid dark:text-brand-cyan dark:group-hover:text-white"
                >
                  Read Case Study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>

              {/* Mock-up */}
              <div
                className={`relative rounded-2xl bg-linear-to-br from-brand-mid/[0.08] to-subtle p-4 sm:p-6 dark:from-white/[0.04] dark:to-white/[0.01] ${
                  p.featured ? "" : "order-1"
                }`}
              >
                <div className="absolute inset-0 -z-10 rounded-2xl bg-linear-to-br from-brand/10 to-brand-cyan/10 blur-2xl" />
                {p.mockup}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
