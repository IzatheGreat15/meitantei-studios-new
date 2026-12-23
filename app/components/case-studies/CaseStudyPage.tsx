import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Navbar from "../landing/Navbar";
import Footer from "../landing/Footer";
import type { CaseStudy } from "./data";

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-[0.65rem] font-ui text-[0.68rem] font-extrabold tracking-[0.2em] text-brand uppercase dark:text-brand-cyan">
      <span className="aspect-square w-[0.52rem] shrink-0 rounded-full bg-brand shadow-[0_0_10px_#0a3bff8c] dark:bg-brand-cyan dark:shadow-[0_0_10px_#4fd1f58c]" />
      {children}
    </p>
  );
}

export default function CaseStudyPage({
  study,
  next,
}: {
  study: CaseStudy;
  next: CaseStudy;
}) {
  return (
    <>
      <Navbar active="Work" />
      <main>
        {/* Header: same fixed navy → electric-blue palette as the homepage Hero */}
        <section className="relative isolate overflow-hidden bg-[#050a1f] pt-32 pb-20">
          <div className="absolute -top-40 -right-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-brand-mid/30 blur-3xl" />
          <div className="absolute -bottom-56 -left-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand/25 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-cyan/10 blur-3xl" />

          <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,4vw,3rem)]">
            <Link
              href="/#work"
              className="mb-10 inline-flex items-center gap-2 font-ui text-sm text-white/60 transition-colors hover:text-brand-cyan"
            >
              <ArrowLeft className="h-4 w-4" />
              All case studies
            </Link>

            <p className="mb-6 flex items-center gap-[0.65rem] font-ui text-[0.68rem] font-extrabold tracking-[0.2em] text-brand-cyan uppercase">
              <span className="aspect-square w-[0.52rem] shrink-0 rounded-full bg-brand-cyan shadow-[0_0_10px_#4fd1f58c]" />
              {study.client} · {study.type}
            </p>

            <h1 className="max-w-4xl font-hero text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.08] font-normal tracking-[-0.05em] text-balance text-white">
              {study.title}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-[1.8] text-pretty text-white/70 md:text-[1.1rem]">
              {study.description}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {study.detail.map((d) => (
                <li
                  key={d}
                  className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-ui text-xs font-medium text-brand-cyan"
                >
                  {d}
                </li>
              ))}
            </ul>

            <div className="relative mx-auto mt-16 max-w-5xl">
              <div className="absolute -inset-6 -z-10 rounded-3xl bg-linear-to-br from-brand/30 via-brand-mid/20 to-brand-cyan/20 blur-2xl" />
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm sm:p-6">
                {study.mockup}
              </div>
            </div>
          </div>
        </section>

        {/* Body: follows the light/dark toggle */}
        <section className="border-t border-line bg-page transition-colors duration-300 dark:bg-[#050a1f]">
          <div className="mx-auto grid w-full max-w-7xl gap-14 px-[clamp(1.5rem,4vw,3rem)] py-[clamp(4.5rem,8vw,7rem)] lg:grid-cols-[17rem_1fr] lg:gap-20">
            {/* Project facts */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <dl className="space-y-6 border-t border-line pt-6 font-ui text-sm">
                <div>
                  <dt className="mb-1 text-body">Client</dt>
                  <dd className="font-semibold text-heading">{study.client}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-body">Project</dt>
                  <dd className="font-semibold text-heading">{study.type}</dd>
                </div>
                <div>
                  <dt className="mb-2 text-body">What we built</dt>
                  <dd>
                    <ul className="space-y-1.5">
                      {study.built.map((b) => (
                        <li key={b.title} className="flex items-start gap-2 text-heading">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand dark:text-brand-cyan" />
                          {b.title}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <Link
                href="/#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-ui text-sm font-semibold text-white transition-colors hover:bg-brand-mid"
              >
                Start a similar project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>

            <div className="space-y-20">
              {/* Challenge */}
              <div>
                <Kicker>The challenge</Kicker>
                <h2 className="mb-6 font-hero text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.15] font-normal tracking-[-0.045em] text-heading">
                  What needed to change
                </h2>
                <div className="max-w-3xl space-y-5 text-[1.05rem] leading-[1.85] text-body">
                  {study.challenge.map((para) => (
                    <p key={para.slice(0, 32)}>{para}</p>
                  ))}
                </div>
              </div>

              {/* What we built */}
              <div>
                <Kicker>The solution</Kicker>
                <h2 className="mb-10 font-hero text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.15] font-normal tracking-[-0.045em] text-heading">
                  What we built
                </h2>
                <div className="grid gap-x-12 sm:grid-cols-2">
                  {study.built.map((b) => (
                    <div key={b.title} className="group relative border-t border-line py-7">
                      <span
                        aria-hidden="true"
                        className="absolute -top-px left-0 h-px w-10 bg-linear-to-r from-brand to-brand-cyan transition-all duration-500 group-hover:w-full"
                      />
                      <h3 className="mb-3 text-xl leading-[1.3] font-normal tracking-[-0.02em] text-heading">
                        {b.title}
                      </h3>
                      <p className="leading-[1.8] text-body">{b.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Day to day */}
              <div>
                <Kicker>In practice</Kicker>
                <h2 className="mb-10 font-hero text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.15] font-normal tracking-[-0.045em] text-heading">
                  How it&apos;s used day to day
                </h2>
                <ol className="grid list-none gap-6 p-0 sm:grid-cols-2">
                  {study.dayToDay.map((step, i) => (
                    <li
                      key={step}
                      className="flex gap-5 rounded-2xl border border-line bg-surface-card p-6"
                    >
                      <span className="text-accent-gradient font-hero text-3xl leading-none tracking-[-0.04em]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="leading-[1.75] text-heading">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Next case study */}
        <section className="border-t border-line bg-subtle transition-colors duration-300 dark:bg-[#050a1f]">
          <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,4vw,3rem)] py-16">
            <Link
              href={`/case-studies/${next.slug}`}
              className="group flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <p className="mb-3 font-ui text-sm text-body">Next case study</p>
                <p className="mb-1 font-ui text-sm font-semibold text-brand dark:text-brand-cyan">
                  {next.client}
                </p>
                <p className="max-w-2xl font-hero text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.04em] text-heading transition-colors group-hover:text-brand dark:group-hover:text-brand-cyan">
                  {next.title}
                </p>
              </div>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line text-heading transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="relative isolate overflow-hidden bg-[#050a1f] py-[clamp(4.5rem,8vw,7rem)]">
          <div className="absolute -top-32 left-1/2 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-brand/30 blur-3xl" />
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-[clamp(1.5rem,4vw,3rem)] text-center">
            <h2 className="font-hero text-[clamp(2rem,4vw,3.4rem)] leading-[1.12] font-normal tracking-[-0.045em] text-white">
              Have a process like this?
              <br />
              <span className="bg-linear-to-r from-brand-mid to-brand-cyan bg-clip-text text-transparent">
                Let&apos;s build software around it.
              </span>
            </h2>
            <p className="mt-6 max-w-xl leading-[1.8] text-white/65">
              Walk us through how your business runs today, and we&apos;ll show you
              what could be simpler.
            </p>
            <Link
              href="/#contact"
              className="mt-10 inline-flex items-center rounded-full bg-brand px-[1.4rem] py-4 font-ui font-semibold text-white shadow-lg shadow-brand/30 transition-colors hover:bg-brand-mid"
            >
              Talk to a developer
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
