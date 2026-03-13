import type { Metadata } from "next";
import { Cabin, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const cabin = Cabin({
  subsets: ["latin"],
  variable: "--font-cabin",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Susan C. Pitt, MD, MPHS — Endocrine Surgeon, Researcher, Writer",
    template: "%s | Susan C. Pitt, MD",
  },
  description:
    "Endocrine surgeon and health services researcher at the University of Michigan. Studying shared decision-making, overdiagnosis, and health equity in thyroid cancer care.",
  openGraph: {
    title: "Susan C. Pitt, MD, MPHS",
    description:
      "Endocrine surgeon, health services researcher, writer, and advocate at the University of Michigan.",
    type: "website",
    locale: "en_US",
    siteName: "Susan C. Pitt, MD",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@susieqp8",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cabin.variable} ${jetbrains.variable}`}>
      <body className="font-body bg-bg-primary text-text-primary">
        <Navigation />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Susan C. Pitt",
              honorificSuffix: "MD, MPHS",
              jobTitle: "Associate Professor of Surgery",
              worksFor: {
                "@type": "Organization",
                name: "University of Michigan",
              },
              description:
                "Endocrine surgeon and health services researcher specializing in shared decision-making, overdiagnosis, and health equity.",
              sameAs: ["https://twitter.com/susieqp8"],
            }),
          }}
        />
      </body>
    </html>
  );
}
