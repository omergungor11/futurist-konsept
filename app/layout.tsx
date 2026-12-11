import type { Metadata } from "next";
import "./globals.css";
import AnimationRuntime from "../components/AnimationRuntime";
import ParticleField from "../components/ParticleField";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: {
    default: "Futurist-IQ — Intelligence for What Comes Next",
    template: "%s — Futurist-IQ",
  },
  description:
    "Futurist-IQ designs AI strategy, intelligent automation and bespoke software for organizations that intend to lead the next decade.",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <AnimationRuntime />
        <ParticleField />
        <div id="app-content">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
