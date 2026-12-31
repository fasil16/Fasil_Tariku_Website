import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Noto_Sans_Ethiopic, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";
import Navbar from "@/components/layout/Navbar";
import Preloader from "@/components/layout/Preloader";
import SmoothScroll from "@/components/layout/SmoothScroll";
import StudioProvider from "@/components/providers/StudioProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600"],
});

const notoEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  variable: "--font-ethiopic-src",
  display: "swap",
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fasil-tariku-portfolio.vercel.app"),
  title: {
    default: `${profile.name} — Lab Supervisor @ SiT & Electromechanical Engineer`,
    template: `%s · ${profile.shortName}`,
  },
  description: profile.description,
  keywords: [
    "Fasil Tariku Wondafrash",
    "Lab Supervisor SiT",
    "Addis Ababa",
    "Electromechanical Engineer",
    "Mechanical Engineer",
    "Medical Device Innovator",
    "Oxygen Concentrator",
    "OVSI",
    "Bahir Dar University",
    "Seifu-BiT Makerspace",
    "Ethiopia",
    "CNC",
    "3D Printing",
    "TOM Fellow",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: `${profile.name} — Engineering life-saving hardware from local resources`,
    description: profile.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Lab Supervisor @ SiT & Electromechanical Engineer`,
    description: profile.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f4f2",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs synchronously before first paint:
 * skips the intro curtain for returning visitors in the same session,
 * for users who opted into reduced motion on this site, and on sub-routes.
 * Uses plain string checks (no regex escaping inside template literals).
 */
const preloaderGuardScript = `
(function () {
  try {
    var p = window.location.pathname || '';
    var isSub =
      p === '/cv' || p.indexOf('/cv/') === 0 ||
      p === '/admin' || p.indexOf('/admin/') === 0 ||
      p === '/updates' || p.indexOf('/updates/') === 0 ||
      p === '/projects' || p.indexOf('/projects/') === 0;
    var reduced = false;
    try {
      reduced = localStorage.getItem('ftw-motion') === 'reduced';
      if (reduced) document.documentElement.dataset.motion = 'reduced';
    } catch (e) {}
    if (reduced || isSub || sessionStorage.getItem('ftw-greeted') === '1') {
      document.documentElement.dataset.greeted = '1';
    } else {
      sessionStorage.setItem('ftw-greeted', '1');
    }
  } catch (e) {
    document.documentElement.dataset.greeted = '1';
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${notoEthiopic.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderGuardScript }} />
      </head>
      <body className="bg-paper text-ink antialiased selection:bg-teal selection:text-white">
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[90] rounded-full bg-obsidian px-4 py-2 font-mono text-xs text-snow focus:not-sr-only print:hidden"
        >
          Skip to content
        </a>
        <Preloader />
        <StudioProvider>
          <SmoothScroll>
            <Navbar />
            <main id="main-content">{children}</main>
          </SmoothScroll>
        </StudioProvider>
        <Analytics />
      </body>
    </html>
  );
}
