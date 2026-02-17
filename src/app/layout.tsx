import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Sparkle Squad | We Clean Your Mess So You Can Rot In Bed Guilt-Free",
  description: "Main character energy, but make it a spotless apartment. Book a cleaner in 30 seconds and get back to your chaos.",
  keywords: ["cleaning service", "home cleaning", "apartment cleaning", "deep clean", "Gen Z cleaning"],
  openGraph: {
    title: "Sparkle Squad | Modern Cleaning Service",
    description: "We clean your mess so you can rot in bed guilt-free ✨",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
