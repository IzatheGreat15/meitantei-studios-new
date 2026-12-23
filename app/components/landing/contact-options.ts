// Shared by the contact form and /api/contact so both validate against the same lists.

export const PROJECT_TYPES = [
  "Business website",
  "Booking & scheduling",
  "Quoting & invoicing",
  "Dashboard or internal tool",
  "Customer portal",
  "Automations & integrations",
  "SaaS product",
  "Not sure yet",
] as const;

export const BUDGETS = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $30k",
  "$30k+",
  "Not sure yet",
] as const;

export const TIMELINES = [
  "As soon as possible",
  "In 1–3 months",
  "In 3+ months",
  "Just exploring",
] as const;
