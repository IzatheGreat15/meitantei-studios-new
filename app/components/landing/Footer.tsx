import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { navLinks } from "./nav-links";
import { caseStudies } from "../case-studies/data";

const EMAIL = "meitanteistudios@gmail.com";
// WhatsApp number in international format, digits only (e.g. 61400000000).
const WHATSAPP_NUMBER = "639763466799";
// How the number is shown on the page.
const WHATSAPP_DISPLAY = "+63 976 346 6799";

// Kinds of software you can build. Each links to the Services section.
const concepts = [
  "Booking systems",
  "Online ordering systems",
  "SaaS products",
  "Customer portals",
  "Quoting & invoicing tools",
  "Dashboards & internal tools",
  "Calendar & channel sync",
  "Workflow automations",
];

function Column({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-5 font-ui text-[0.62rem] font-semibold tracking-[0.17em] text-heading uppercase">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-body transition-colors hover:text-brand dark:hover:text-brand-cyan"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Follows the light/dark toggle. */
export default function Footer() {
  return (
    <footer className="relative border-t border-line-soft bg-page font-ui text-body transition-colors duration-300 dark:bg-[#050a1f]">
      {/* Accent line along the top edge, in the logo's blues */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-linear-to-r from-transparent via-brand-mid to-transparent opacity-60 dark:via-brand-cyan"
      />

      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,4vw,3rem)] pt-[clamp(3.5rem,6vw,5rem)] pb-6">
        <div className="grid gap-12 pb-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[1fr_2fr] lg:gap-20">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Meitantei Studios home">
              <Image
                src="/profile.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-full bg-white"
              />
              <span className="font-hero text-[1.5rem] leading-[1.05] tracking-tighter text-heading">
                Meitantei &nbsp;
                <span className="text-accent-gradient">Studios</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-[1.7]">
              Custom websites and web apps, built around how your business
              actually runs.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center gap-3 transition-colors hover:text-brand dark:hover:text-brand-cyan"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-colors group-hover:border-brand dark:text-brand-cyan dark:group-hover:border-brand-cyan">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="sr-only">Email: </span>
                    {EMAIL}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 transition-colors hover:text-brand dark:hover:text-brand-cyan"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-colors group-hover:border-brand dark:text-brand-cyan dark:group-hover:border-brand-cyan">
                    <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="sr-only">WhatsApp: </span>
                    {WHATSAPP_DISPLAY}
                  </span>
                </a>
              </li>
            </ul>
            <Link
              href="/#contact"
              className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-brand-mid/50 text-sm font-semibold text-heading transition-colors hover:border-current hover:text-brand dark:border-brand-cyan/50 dark:hover:text-brand-cyan"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Link columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-10 sm:grid-cols-[1fr_1.2fr_1.4fr] sm:gap-8"
          >
            <Column
              title="Explore"
              links={[...navLinks, { label: "Contact", href: "/#contact" }]}
            />
            <Column
              title="Case Studies"
              links={caseStudies.map((c) => ({
                label: c.client,
                href: `/case-studies/${c.slug}`,
              }))}
            />
            <div className="col-span-2 sm:col-span-1">
              <Column
                title="What We Can Build"
                links={concepts.map((label) => ({ label, href: "/#services" }))}
              />
            </div>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-line-soft pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Meitantei Studios. All rights reserved.</p>
          {/* Plain anchor: browsers scroll to the very top for "#top" */}
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 self-start transition-colors hover:text-brand sm:self-auto dark:hover:text-brand-cyan"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
