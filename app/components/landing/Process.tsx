import { CircleCheck } from "lucide-react";

type Step = {
  title: string;
  description: string;
  result: string;
};

const steps: Step[] = [
  {
    title: "Walk us through your day.",
    description:
      "We follow a typical job from first enquiry to final payment with the people who do it, and note where time is lost to double-handling, chasing or copying data.",
    result: "A clear list of what to fix first",
  },
  {
    title: "Agree on the plan.",
    description:
      "We recommend what's worth building, and tell you when an existing tool would do the job better. You get a fixed scope, timeline and price before any code is written.",
    result: "A written scope and fixed quote",
  },
  {
    title: "Build in small stages.",
    description:
      "You see working screens every week or two, not just at the end. Your team tries each stage with real jobs, so changes happen early, when they're cheap.",
    result: "Software your team has already tested",
  },
  {
    title: "Launch and keep improving.",
    description:
      "We handle the launch, hosting and a walkthrough for your team. After that, we keep things running and add features as your business grows.",
    result: "A live system with ongoing support",
  },
];

/** Follows the light/dark toggle, using the logo's blues as accents. */
export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-line bg-subtle transition-colors duration-300 dark:bg-[#050a1f]"
    >
      <div className="absolute top-1/2 left-1/2 -z-10 h-[28rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-mid/[0.07] blur-3xl dark:bg-brand/15" />

      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,4vw,3rem)] py-[clamp(5rem,9vw,8rem)]">
        {/* Heading */}
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1.3fr_1fr] md:gap-12">
          <h2
            id="process-title"
            className="font-hero text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.15] font-normal tracking-[-0.045em] text-balance text-heading"
          >
            How we work
            <br />
            <span className="text-accent-gradient">with your business.</span>
          </h2>
          <p className="max-w-[30rem] text-base leading-[1.8] text-pretty text-body">
            No jargon and no surprises. You know what&apos;s being built, what
            it costs and when it&apos;s ready, and your team gets to try it
            before it goes live.
          </p>
        </div>

        {/* Steps */}
        <ol className="grid list-none gap-10 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="group relative flex flex-col border-t border-line pt-6"
            >
              {/* Progress segment on the top border */}
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-14 bg-linear-to-r from-brand to-brand-cyan transition-all duration-500 group-hover:w-full"
              />

              <span
                aria-hidden="true"
                className="text-accent-gradient font-hero text-[2.5rem] leading-none font-normal tracking-[-0.04em]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-6 mb-4 text-[1.3rem] leading-[1.3] font-normal tracking-[-0.025em] text-heading">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>

              <p className="mb-6 leading-[1.8] text-body">{step.description}</p>

              <p className="mt-auto flex items-start gap-2 border-t border-line-soft pt-4 font-ui text-[0.9rem] leading-[1.6] text-heading">
                <CircleCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand dark:text-brand-cyan"
                  aria-hidden="true"
                />
                {step.result}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
