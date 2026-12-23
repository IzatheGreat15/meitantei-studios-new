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
    title: "From scattered Messenger chats to one source of truth",
    description:
      "Kenzo Yumfood serves regular daily customers, the teachers and parents at a school. Orders used to arrive across Facebook Messenger chats and group chats. Now every order, and every change to it, lands in one ordering system the team packs from each day.",
    detail: ["Daily ordering", "One source of truth", "Order changes & repacking"],
    mockup: <KenzoMockup />,
    challenge: [
      "Kenzo Yumfood has steady customers every day: teachers and parents at a school. Daily orders were taken through Facebook Messenger, spread across private chats and group chats.",
      "With orders scattered across so many conversations, it was easy to miss one, or to miss a customer's update to an order that was already being packed. The team needed a single, reliable list to work from, without making ordering any harder for their regulars.",
    ],
    built: [
      {
        title: "Online ordering for regulars",
        text: "Teachers and parents place their daily order on the website themselves, instead of sending it through Messenger.",
      },
      {
        title: "One source of truth",
        text: "Every order lands in one dashboard, so the team no longer has to search through different chats and group chats to find out who ordered what.",
      },
      {
        title: "Customer edits & repacking",
        text: "Customers can update their order. If it has already been packed, the change is flagged so the team can repack it, as long as it hasn't been delivered yet.",
      },
      {
        title: "Packing tracker",
        text: "Each order shows where it's up to, from new to packing to packed, so the team can see at a glance what still needs doing before delivery.",
      },
    ],
    dayToDay: [
      "Teachers and parents place or update their order on the website.",
      "Every order appears in the team's dashboard, in one list instead of many chats.",
      "The team packs each order and marks it as packed.",
      "If a customer changes a packed order before delivery, it's flagged for repacking, so what gets delivered is always the latest version.",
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
