import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Metric Sofas | Comfort • Quality • Custom Made",
  description:
    "Metric Sofas designs premium restaurant and residential furniture with expert upholstery, custom sofas, and luxury interior finishes.",
  metadataBase: new URL("https://metric-sofas.vercel.app"),
  openGraph: {
    title: "Metric Sofas",
    description:
      "Comfort, quality, and custom furniture solutions for restaurants, homes, and commercial spaces.",
    siteName: "Metric Sofas",
    type: "website",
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
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-slate-950 font-sans">
        {children}
      </body>
    </html>
  );
}
