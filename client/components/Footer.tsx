import Link from "next/link";
import { Globe, Plane, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { footerData } from "@/lib/data";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-foreground text-muted/40 pt-16 pb-10">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="bg-primary  p-2 group-hover:rotate-12 transition-transform duration-500">
                <Plane className="text-white w-6 h-6 fill-white" />
              </div>
              <span className="text-xl tracking-tighter text-white">
                AERO<span className="text-primary italic">EDIT</span>
              </span>
            </Link>
            <p className="text-base max-w-sm leading-relaxed">
              Curating the world&apos;s most exceptional travel experiences.
              From aerodynamic flight paths to bespoke luxury stays, we redefine
              the journey.
            </p>
          </div>

          {/* Quick Links Grid */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            {footerData.map((data) => (
              <div className="space-y-6" key={data.title}>
                <h5 className="text-label-caps uppercase tracking-wide">
                  {data.title}
                </h5>
                <ul className="space-y-4">
                  {data.links.map((item) => (
                    <li key={item}>
                      <Link
                        className="text-sm  hover:text-primary transition-colors duration-300"
                        href="#"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <h5 className="text-lg uppercase italic ">
                Join for new updates instantly.
              </h5>
              <p className="text-base">
                Receive curated travel intelligence and exclusive offers
                directly in your inbox.
              </p>
            </div>

            <p className="text-sm  italic">
              Join 50,000+ elite travelers already subscribed.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-muted/30  flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8 text-label-caps ">
            <span>© 2024 AEROEDIT TRAVEL GROUP</span>
            <div className="hidden md:flex gap-6">
              <Link href="#" className="hover:text-primary transition-colors">
                PRIVACY
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                TERMS
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                COOKIES
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-label-caps px-4 py-2  border border-muted/10">
              <Globe className="w-4 h-4" />
              <span>EN-INT</span>
            </div>
            <div className="flex items-center gap-2 text-label-caps  px-4 py-2 border border-muted/10">
              <span>USD ($)</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
