import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {Toaster} from "@/components/ui/sonner"


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amber Aero | Aerodynamic Travel Design",
  description:
    "Experience aerodynamic luxury. Curated flight paths for the minimalist traveler.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "antialiased",
        inter.variable,
        outfit.variable,
        "font-sans",
      )}
      suppressHydrationWarning
    >
      <body
        className={cn(
          "min-h-full flex flex-col"
        )}
      >
        <Navbar />

        <main className="flex-1 w-full mx-auto">
          <div className="container mx-auto px-4 md:px-6 lg:px-12 pt-16">{children}</div>
        </main>
        <Footer />
        <Toaster/>
      </body>
    </html>
  );
}
