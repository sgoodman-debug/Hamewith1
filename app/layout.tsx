import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Hamewith | Purpose-Led Recruitment",
  description: "Hamewith is a female-founded, values-led recruitment brand redefining how talent connects with purpose. Rooted in construction, real estate, legal, strata, and property development.",
  keywords: ["recruitment", "talent acquisition", "construction recruitment", "real estate recruitment", "legal recruitment", "female founded", "values-led"],
  openGraph: {
    title: "Hamewith | Purpose-Led Recruitment",
    description: "The recruitment firm people pursue - because standards are clear, outcomes are strong, and care is non-negotiable.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${dmSans.variable} ${cormorant.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
