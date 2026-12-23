import type { ReactNode } from "react";
import { KenzoMockup, MedoraMockup, RentalsMockup } from "./mockups";

export type CaseStudy = {
  slug: string;
  client: string;
  type: string;
  title: string;
  /** Short summary used on the homepage card and as the page intro */
  description: string;
  detail: string[];
  mockup: ReactNode;
  featured?: boolean;
  /** Detail page content */
  challenge: string[];
  built: { title: string; text: string }[];
  dayToDay: string[];
};

/**
 * Single source for the homepage cards and the /case-studies/[slug] pages.
 * Review the detail-page wording so it matches each project exactly.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "medora",
    client: "Medora",
    type: "SaaS product",
    title: "Clinic management software, built and run as a SaaS platform",
    description:
      "Medora gives clinics one place to run their day: online appointment booking for patients, plus bookings, doctors, services, branches and staff roles for the clinic team. Clinics sign up on subscription plans and each runs on its own account.",
    detail: ["Online booking", "Multi-branch", "Staff roles", "Subscriptions"],
    mockup: <MedoraMockup />,
    featured: true,
    challenge: [
      "Clinics juggle appointment requests from phone calls and messages, several doctors with different schedules, and often more than one branch. Keeping all of that in sync by hand leads to missed bookings and a front desk that's always catching up.",
      "Medora was built as a product rather than a one-off system: the same software had to work for many clinics, each with its own doctors, services, branches and staff, kept separate under its own account.",
    ],
    built: [
      {
        title: "Online appointment booking",
        text: "A public booking page where patients choose a service and time. New requests land straight in the clinic's bookings list.",
      },
      {
        title: "Bookings management",
        text: "The clinic team confirms, reschedules or declines bookings, and patients can respond to proposed changes without a phone call.",
      },
      {
        title: "Doctors, services & branches",
        text: "Each clinic sets up its own doctors, the services they offer and the branches they work from, so bookings always match real availability.",
      },
      {
        title: "Staff accounts & roles",
        text: "Staff get their own logins, with roles that control who can see and change what.",
      },
      {
        title: "Email templates",
        text: "Clinics customise the emails patients receive, so confirmations and updates sound like the clinic.",
      },
      {
        title: "Multi-clinic platform & subscriptions",
        text: "A platform admin area manages clinics and subscription plans, so new clinics can be onboarded onto the same software.",
      },
    ],
    dayToDay: [
      "A patient books an appointment online, any time of day.",
      "The clinic team reviews the request and confirms or suggests a change.",
      "The patient is updated by email, using the clinic's own templates.",
      "Doctors and front-desk staff see the day's schedule for their branch in one dashboard.",
    ],
  },
  {
    slug: "kenzo-yumfood",
    client: "Kenzo Yumfood",
    type: "Website & ordering system",
    title: "An ordering system the team runs on every day",
    description:
      "A food store website where customers place orders, connected to a back office the team uses daily to track every order and tick off packed items before each delivery goes out.",
    detail: ["Online ordering", "Order tracking", "Packing checklists"],
    mockup: <KenzoMockup />,
    challenge: [
      "Orders come in every day and each one has to be packed correctly before the delivery run. Knowing which orders have arrived, what has already been packed and what is ready to go is hard to keep track of when it lives in messages and memory.",
      "Kenzo Yumfood needed a storefront for customers and, just as importantly, a simple tool the team could rely on during the busiest part of the day.",
    ],
    built: [
      {
        title: "Online store & ordering",
        text: "A website where customers browse the menu and place their order, which goes straight into the back office.",
      },
      {
        title: "Order dashboard",
        text: "Every order for the day in one place, grouped by where it's up to, from new through to ready for delivery.",
      },
      {
        title: "Packing checklists",
        text: "Each order lists its items so the team can tick them off as they pack, which means fewer missed items and fewer wrong orders.",
      },
      {
        title: "Ready-for-delivery view",
        text: "A clear view of which orders are fully packed and ready before the delivery goes out.",
      },
    ],
    dayToDay: [
      "Customers place their orders on the website.",
      "New orders appear in the team's dashboard straight away.",
      "The team packs each order and ticks off items as they go.",
      "Fully packed orders are marked ready, so the delivery run leaves complete.",
    ],
  },
  {
    slug: "short-term-rentals",
    client: "Short-term rentals",
    type: "Booking website & dashboard",
    title: "One calendar for every booking channel",
    description:
      "A direct-booking website with a dashboard that syncs iCal calendars from Airbnb, Booking.com and Agoda alongside direct bookings, so availability lives in one place and double bookings are avoided.",
    detail: ["Direct bookings", "iCal sync", "Airbnb · Booking.com · Agoda"],
    mockup: <RentalsMockup />,
    challenge: [
      "Bookings arrive from several places at once: the property's own website, Airbnb, Booking.com and Agoda. Each channel keeps its own calendar, so checking availability means opening four different apps and hoping nothing changed in between.",
      "The owner wanted guests to be able to book directly, and needed a single, reliable view of which dates were taken across every channel.",
    ],
    built: [
      {
        title: "Direct booking website",
        text: "A website where guests view the property and book directly, without going through a third-party platform.",
      },
      {
        title: "iCal calendar sync",
        text: "Calendars from Airbnb, Booking.com and Agoda are pulled in over iCal and kept in sync automatically.",
      },
      {
        title: "Unified availability dashboard",
        text: "Direct and channel bookings shown together on one calendar, so it's clear at a glance which dates are free.",
      },
      {
        title: "Fewer double bookings",
        text: "With every channel's bookings in one place, the owner sees clashes before they happen instead of after.",
      },
    ],
    dayToDay: [
      "A guest books through the website, Airbnb, Booking.com or Agoda.",
      "Each channel's calendar syncs into the dashboard over iCal.",
      "Every booking appears together on one availability calendar.",
      "The owner manages stays from one place instead of four.",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
