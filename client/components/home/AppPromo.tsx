'use client'
import { Button } from "@/components/ui/button";
import { Apple, Play, QrCode } from "lucide-react";
import { toast } from "sonner";

export function AppPromo() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="w-full">
        <div className="bg-foreground p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-16 shadow-2xl rounded-none">
          <div className="relative z-10 max-w-xl">
            <span className="text-primary tracking-[0.4em] text-sm block mb-6">
              MOBILE EXPERIENCE
            </span>
            <h2 className="text-4xl md:text-6xl text-background mb-8 tracking-tighter leading-[0.9]">
              YOUR TRAVEL <br />{" "}
              <span className="italic font-serif normal-case tracking-normal text-primary">
                companion, refined.
              </span>
            </h2>
            <p className="text-xl text-muted/50 mb-12 font-medium tracking-tight leading-relaxed max-w-md">
              Book, track, and manage your itineraries with our award-winning
              mobile app. Optimized for the modern nomad.
            </p>
            <div className="flex flex-wrap gap-8">
              <Button
                className="bg-background rounded-none px-10 py-6 h-auto flex items-center gap-6 hover:bg-primary hover:text-primary-foreground transition-all shadow-xl group"
                onClick={() => toast.info("Ios app is not available for now.", {position: "top-center"})}
              >
                <Apple className="text-foreground w-10 h-10 group-hover:text-primary-foreground transition-colors" />
                <div className="text-left">
                  <p className="text-sm  uppercase tracking-widest text-foreground/40 group-hover:text-primary-foreground/60">
                    Download on the
                  </p>
                  <p className="text-xl  text-foreground group-hover:text-primary-foreground leading-none mt-1 tracking-tighter">
                    App Store
                  </p>
                </div>
              </Button>
              <Button
                variant="outline"
                className="bg-transparent rounded-none border-background/20 px-10 py-6 h-auto flex items-center gap-6 hover:bg-background hover:text-foreground transition-all text-background group"
                onClick={() => toast.info("Android app is not available for now.", {position: "top-center"})}
              >
                <Play className="text-background w-10 h-10 fill-background group-hover:text-foreground group-hover:fill-foreground" />
                <div className="text-left">
                  <p className="text-sm  uppercase tracking-widest text-background/40 group-hover:text-foreground/40">
                    Get it on
                  </p>
                  <p className="text-xl  text-background group-hover:text-foreground leading-none mt-1 tracking-tighter">
                    Google Play
                  </p>
                </div>
              </Button>
            </div>
          </div>
          <div className="relative z-10 p-12 bg-background/5 backdrop-blur-xl border border-background/10 rounded-none group">
            <div className="w-48 h-48 bg-background flex items-center justify-center shadow-2xl rounded-none">
              <QrCode className="text-foreground w-28 h-28" />
            </div>
            <p className="text-center text-sm  uppercase tracking-[0.4em] mt-10 text-background/60 group-hover:text-primary transition-colors">
              Scan to Download
            </p>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-primary/10 to-transparent pointer-events-none" />
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/20 blur-[120px] opacity-50"></div>
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-primary/10 blur-[120px] opacity-30"></div>
        </div>
      </div>
    </section>
  );
}
