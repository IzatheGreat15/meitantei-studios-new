import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Satoshi (UI/body) and Clash Display (section headings), both from Fontshare,
// self-hosted under the ITF Free Font License (see app/fonts/FONTSHARE-LICENSE.txt).
const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  weight: "300 900",
  variable: "--font-satoshi",
  display: "swap",
});

const clashDisplay = localFont({
  src: "./fonts/ClashDisplay-Variable.woff2",
  weight: "200 700",
  variable: "--font-clash",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meitantei Studios | Custom Websites & Web Apps",
  description:
    "Websites and web software built around how your business actually runs: bookings, quoting, portals, dashboards and automations.",
};

// Runs before paint so the saved (or default dark) theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${satoshi.variable} ${clashDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
