"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { BUDGETS, PROJECT_TYPES, TIMELINES } from "./contact-options";

type Status = "idle" | "sending" | "sent" | "error";

const nextSteps = [
  {
    title: "I read it personally",
    text: "No sales team or automated replies. I'll go through what you've shared and get back to you.",
  },
  {
    title: "We talk it through",
    text: "A short call where you walk me through how the business runs and where time gets lost.",
  },
  {
    title: "You get a clear plan",
    text: "A written scope, timeline and fixed quote, so you know exactly what you're getting.",
  },
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.95rem] text-white placeholder:text-white/35 transition-colors outline-none focus:border-brand-cyan/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-brand-cyan/20";

const labelClass = "mb-2 block font-ui text-sm font-medium text-white/80";

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-full border px-4 py-2 font-ui text-sm transition-colors ${
        selected
          ? "border-brand-cyan/60 bg-brand/40 text-white"
          : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

/** Uses the same fixed navy → electric-blue palette as the Hero in both themes. */
export default function Contact() {
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [servicesError, setServicesError] = useState(false);

  const toggleService = (s: string) => {
    setServicesError(false);
    setServices((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (services.length === 0) {
      setServicesError(true);
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          business: data.get("business"),
          phone: data.get("phone"),
          details: data.get("details"),
          website: data.get("website"), // honeypot
          services,
          budget,
          timeline,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(json.message || "Something went wrong.");

      setStatus("sent");
      setMessage(json.message || "Thanks! Your enquiry has been sent.");
      form.reset();
      setServices([]);
      setBudget("");
      setTimeline("");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "We couldn't send your enquiry right now. Please try again later.",
      );
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/10 bg-[#050a1f] py-[clamp(5rem,9vw,8rem)]"
    >
      <div className="absolute -top-48 -right-40 -z-10 h-[40rem] w-[40rem] rounded-full bg-brand-mid/25 blur-3xl" />
      <div className="absolute -bottom-56 -left-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand/25 blur-3xl" />
      <div className="absolute top-1/3 left-1/3 -z-10 h-72 w-72 rounded-full bg-brand-cyan/10 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl gap-14 px-[clamp(1.5rem,4vw,3rem)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-6 flex items-center gap-[0.65rem] font-ui text-[0.68rem] font-extrabold tracking-[0.2em] text-brand-cyan uppercase">
            <span className="aspect-square w-[0.52rem] shrink-0 rounded-full bg-brand-cyan shadow-[0_0_10px_#4fd1f58c]" />
            Start a project
          </p>
          <h2
            id="contact-title"
            className="font-hero text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.12] font-normal tracking-[-0.045em] text-balance text-white"
          >
            Let&apos;s start with
            <br />
            <span className="bg-linear-to-r from-brand-mid to-brand-cyan bg-clip-text text-transparent">
              how your business works.
            </span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-[1.8] text-pretty text-white/65">
            Tell me a bit about your business and what you&apos;d like to fix.
            Plain English is perfect. You don&apos;t need a technical brief.
          </p>

          <ol className="mt-10 space-y-6">
            {nextSteps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-cyan/30 bg-brand-cyan/10 font-ui text-sm font-semibold text-brand-cyan">
                  {i + 1}
                </span>
                <div>
                  <p className="font-ui font-semibold text-white">{step.title}</p>
                  <p className="mt-1 text-sm leading-[1.7] text-white/60">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Form */}
        <div className="relative">
          <div className="absolute -inset-px rounded-3xl bg-linear-to-br from-brand-cyan/40 via-brand-mid/15 to-transparent" />
          <div className="relative rounded-3xl bg-[#0b1438]/90 p-6 backdrop-blur-xl sm:p-9">
            {status === "sent" ? (
              <div className="flex min-h-[28rem] flex-col items-center justify-center text-center" role="status">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/10">
                  <CircleCheck className="h-8 w-8 text-emerald-300" />
                </span>
                <p className="mt-6 font-hero text-3xl tracking-[-0.03em] text-white">
                  Thanks, it&apos;s on its way.
                </p>
                <p className="mt-3 max-w-sm leading-[1.7] text-white/65">
                  {message} A confirmation email is heading to your inbox, and
                  I&apos;ll be in touch soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 border-b border-white/25 pb-1 font-ui text-sm text-white transition-colors hover:border-brand-cyan hover:text-brand-cyan"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate={false} className="space-y-7">
                {/* Honeypot (hidden from people and screen readers) */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label>
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Your name <span className="text-brand-cyan">*</span>
                    </label>
                    <input id="name" name="name" required maxLength={120} autoComplete="name" className={inputClass} placeholder="Jane Smith" />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email <span className="text-brand-cyan">*</span>
                    </label>
                    <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} placeholder="jane@business.com" />
                  </div>
                  <div>
                    <label htmlFor="business" className={labelClass}>
                      Business name <span className="text-white/40">(optional)</span>
                    </label>
                    <input id="business" name="business" maxLength={160} autoComplete="organization" className={inputClass} placeholder="Smith Plumbing" />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone <span className="text-white/40">(optional)</span>
                    </label>
                    <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputClass} placeholder="Best number to reach you" />
                  </div>
                </div>

                <fieldset>
                  <legend className={labelClass}>
                    What are you looking for? <span className="text-brand-cyan">*</span>{" "}
                    <span className="text-white/40">Pick any that apply.</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((s) => (
                      <Chip key={s} selected={services.includes(s)} onClick={() => toggleService(s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                  {servicesError && (
                    <p className="mt-2 text-sm text-amber-300" role="alert">
                      Please choose at least one option.
                    </p>
                  )}
                </fieldset>

                <div className="grid gap-7 md:grid-cols-2">
                  <fieldset>
                    <legend className={labelClass}>
                      Budget <span className="text-white/40">(optional)</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {BUDGETS.map((b) => (
                        <Chip key={b} selected={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>
                          {b}
                        </Chip>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className={labelClass}>
                      Timeline <span className="text-white/40">(optional)</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {TIMELINES.map((t) => (
                        <Chip key={t} selected={timeline === t} onClick={() => setTimeline(timeline === t ? "" : t)}>
                          {t}
                        </Chip>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <div>
                  <label htmlFor="details" className={labelClass}>
                    How does your business run today, and what would you like to change?{" "}
                    <span className="text-brand-cyan">*</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    required
                    maxLength={5000}
                    rows={6}
                    className={`${inputClass} resize-y`}
                    placeholder="e.g. We take bookings over the phone and in a spreadsheet, then send quotes by email. It's hard to keep track of who has paid…"
                  />
                </div>

                {status === "error" && (
                  <p className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200" role="alert">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    {message}
                  </p>
                )}

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-[1.6] text-white/45">
                    Your details are only used to reply to your enquiry.
                  </p>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-[1.4rem] py-4 font-ui font-semibold text-white shadow-lg shadow-brand/30 transition-colors hover:bg-brand-mid disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send project details
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
