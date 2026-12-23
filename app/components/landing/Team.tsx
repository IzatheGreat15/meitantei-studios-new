import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

/**
 * To show a photo, add it to /public (e.g. /public/kathleen.jpg) and set
 * PHOTO to its path. Until then a monogram is shown.
 */
const PHOTO: string | null = "/profile-hd.png";

const NAME = "Kathleen";
const ROLE = "Founder & developer";

const promises = [
  "You talk directly to the person building your software",
  "A clear, honest process with no surprises on scope or price",
  "Practical solutions that fit your budget, not the biggest build",
  "Support after launch, from someone who knows the code",
];

const builtWith = ["Next.js", "Laravel", "React", "TypeScript", "Tailwind CSS", "Google APIs"];

const highlights = [
  { label: "Medora", note: "SaaS for clinics" },
  { label: "Kenzo Yumfood", note: "Ordering system" },
  { label: "Short-term rentals", note: "Booking & iCal sync" },
];

/** Follows the light/dark toggle, using the logo's blues as accents. */
export default function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-line bg-subtle transition-colors duration-300 dark:bg-[#050a1f]"
    >
      <div className="absolute top-0 right-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand-mid/10 blur-3xl dark:bg-brand-mid/20" />
      <div className="absolute -bottom-40 -left-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-cyan/10 blur-3xl dark:bg-brand/20" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-[clamp(1.5rem,4vw,3rem)] py-[clamp(5rem,9vw,8rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        {/* Copy */}
        <div>
          <p className="mb-6 flex items-center gap-[0.65rem] font-ui text-[0.68rem] font-extrabold tracking-[0.2em] text-brand uppercase dark:text-brand-cyan">
            <span className="aspect-square w-[0.52rem] shrink-0 rounded-full bg-brand shadow-[0_0_10px_#0a3bff8c] dark:bg-brand-cyan dark:shadow-[0_0_10px_#4fd1f58c]" />
            Meet the team
          </p>

          <h2
            id="team-title"
            className="font-hero text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.15] font-normal tracking-[-0.045em] text-balance text-heading"
          >
            Work directly
            <br />
            <span className="text-accent-gradient">with {NAME}.</span>
          </h2>

          <div className="mt-8 max-w-xl space-y-5 text-base leading-[1.8] text-pretty text-body md:text-[1.05rem]">
            <p>
              Meitantei Studios is me, {NAME}. There&apos;s no account manager
              and no hand-off to a team you&apos;ve never met: the person you
              explain your business to is the person who designs, builds and
              looks after your software.
            </p>
            <p>
              I build websites and web apps for businesses that have outgrown
              spreadsheets and off-the-shelf tools, from ordering systems and
              booking dashboards to a full SaaS product for clinics. Every
              project starts the same way: understanding how your business
              actually runs.
            </p>
          </div>

          <ul className="mt-8 grid max-w-xl gap-3">
            {promises.map((p) => (
              <li key={p} className="flex items-start gap-3 text-heading">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 dark:bg-brand-cyan/15">
                  <Check className="h-3.5 w-3.5 text-brand dark:text-brand-cyan" aria-hidden="true" />
                </span>
                <span className="leading-[1.6]">{p}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/#contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-[1.4rem] py-4 font-ui text-[0.95rem] font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-mid"
          >
            Get in touch with {NAME}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Profile card */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-linear-to-br from-brand/20 via-brand-mid/10 to-brand-cyan/20 blur-2xl" />
          <div className="overflow-hidden rounded-3xl border border-line bg-page shadow-2xl shadow-brand/10 dark:border-white/10 dark:bg-[#0b1438] dark:shadow-black/40">
            {/* Photo / monogram */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#050a1f]">
              <div className="absolute inset-0 bg-linear-to-br from-[#050a1f] via-brand/60 to-brand-mid/70" />
              <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-brand-cyan/30 blur-3xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Gradient ring with the photo (or a monogram if there's no photo) */}
                <span className="flex h-44 w-44 items-center justify-center rounded-full bg-linear-to-br from-brand-mid to-brand-cyan p-1 shadow-xl shadow-brand/40">
                  <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#050a1f] font-hero text-7xl tracking-[-0.04em] text-white">
                    {PHOTO ? (
                      <Image
                        src={PHOTO}
                        alt={`${NAME}, ${ROLE.toLowerCase()} at Meitantei Studios`}
                        fill
                        sizes="176px"
                        // Zoom in on the face, since the photo includes the shoulders
                        className="origin-[48%_22%] scale-[1.6] object-cover"
                      />
                    ) : (
                      NAME[0]
                    )}
                  </span>
                </span>
              </div>
            </div>

            <div className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-hero text-2xl tracking-[-0.03em] text-heading">{NAME}</p>
                  <p className="mt-1 font-ui text-sm text-brand dark:text-brand-cyan">{ROLE}</p>
                </div>
                <Image
                  src="/profile.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full bg-white"
                />
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <p className="mb-3 font-ui text-xs font-semibold tracking-wide text-body uppercase">
                  Builds with
                </p>
                <ul className="flex flex-wrap gap-2">
                  {builtWith.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-brand-mid/25 bg-brand-mid/[0.06] px-3 py-1 font-ui text-xs font-medium text-brand dark:bg-brand-mid/10 dark:text-brand-cyan"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
