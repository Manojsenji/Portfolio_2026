import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Manoj S | QA Automation Engineer · SDET",
  description: "QA Automation Engineer specializing in Playwright, TypeScript, Java, Selenium and API testing. Explore Manoj Sreenivas's experience and projects.",
  openGraph: {
    title: "Manoj S | QA Automation Engineer",
    description: "Building confidence into software through thoughtful test automation.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={bricolage.className}>{children}</body></html>;
}
