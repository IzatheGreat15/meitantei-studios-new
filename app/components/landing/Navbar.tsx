"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { navLinks as links } from "./nav-links";


export default function Navbar({ active = "Home" }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-page transition-colors duration-300 ${
        scrolled ? "border-line" : "border-line-soft"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-[clamp(1rem,3vw,2rem)]">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center gap-3 font-ui text-[0.8rem] font-bold tracking-[0.28em] text-body transition-colors hover:text-heading"
          aria-label="Meitantei Studios home"
        >
          <Image
            src="/profile.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full bg-white"
            preload
          />
          <span>
            MEITANTEI <span className="text-accent-bright">STUDIOS</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 xl:flex">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative font-ui text-sm font-medium transition-colors ${
                    link.label === active ? "text-accent-bright" : "text-body hover:text-heading"
                  }`}
                >
                  {link.label}
                  {link.label === active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-accent-bright"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 border-l border-line pl-6">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full border border-line px-4 py-[0.48rem] font-ui text-[0.82rem] font-semibold text-body transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              Contact
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full bg-accent px-4 py-[0.48rem] font-ui text-[0.82rem] font-bold text-on-accent transition-colors hover:bg-accent-bright"
            >
              Start a project
            </Link>
          </div>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center text-body transition-colors hover:text-heading"
            aria-label={open ? "Close main menu" : "Open main menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line-soft bg-page px-[clamp(1rem,3vw,2rem)] pb-6 xl:hidden">
          <ul className="flex flex-col pt-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-ui text-base font-medium text-body hover:text-heading"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full border border-line px-4 py-2.5 text-center font-ui text-sm font-semibold text-body"
            >
              Contact
            </Link>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full bg-accent px-4 py-2.5 text-center font-ui text-sm font-bold text-on-accent"
            >
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
