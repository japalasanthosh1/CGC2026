import type { Metadata } from "next";
import "./globals.css";
import "./home.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Common Ground · Great ideas begin on Common Ground",
    template: "%s · Common Ground",
  },
  description:
    "An innovation ecosystem and forum incubating startups, connecting founders with investors, and convening engineers and industry leaders.",
  icons: {
    icon: "/assets/common-ground-logo.png",
  },
  openGraph: {
    type: "website",
    title: "Common Ground · Great ideas begin on Common Ground",
    description:
      "An innovation ecosystem and forum incubating startups, connecting founders with investors, and convening engineers and industry leaders.",
    images: ["/assets/archive/webp/hyderabad-2026-auditorium-full-1440.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
