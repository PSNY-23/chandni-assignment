import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plane } from "lucide-react";
import { deals } from "@/lib/data";
export function Deals() {
  return (
    <section className="py-32">
      <div className="w-full">
        <div className="mb-20">
          <p className="text-primary uppercase tracking-[0.4em] text-sm mb-6">
            Exclusive Offers
          </p>
          <h2 className="text-5xl md:text-8xl tracking-tighter leading-[0.85]">
            CURATED{" "}
            <span className="text-primary italic font-serif normal-case tracking-normal">
              Deals
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mt-8 max-w-xl font-medium tracking-tight">
            Exclusive routes selected for their exceptional value and refined
            travel experience.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {deals.map((deal, idx) => (
            <Card
              key={idx}
              className={`p-10 z-50 rounded-none shadow-none border-2 border-border/60 hover:border-primary/40 transition-all duration-500 group ${
                deal.featured
                  ? "lg:scale-105 lg:z-10 border-primary/2"
                  : "bg-transparent"
              }`}
            >
              <div className="flex justify-between items-start mb-12">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-primary/5 flex items-center justify-center rounded-none group-hover:bg-primary transition-colors duration-500">
                    <Plane className="text-primary w-8 h-8 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-lg  uppercase tracking-tight">
                      {deal.airline}
                    </h4>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                      {deal.class}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={deal.tagVariant}
                  className="rounded-none text-sm  uppercase tracking-[0.2em] px-3 py-1.5"
                >
                  {deal.tag}
                </Badge>
              </div>
              <div className="space-y-6 mb-12">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-2xl  italic tracking-tighter">
                      {deal.from}
                    </p>
                    <p className="text-sm  uppercase tracking-widest text-muted-foreground">
                      {deal.fromCity}
                    </p>
                  </div>
                  <div className="flex-1 flex flex-col items-center px-4">
                    <p className="text-sm  uppercase tracking-widest mb-2 text-primary/60">
                      {deal.duration}
                    </p>
                    <div className="h-px w-full bg-border relative">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-none"></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl  italic tracking-tighter">
                      {deal.to}
                    </p>
                    <p className="text-sm  uppercase tracking-widest text-muted-foreground">
                      {deal.toCity}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-end justify-between pt-8 border-t border-border/40">
                <div>
                  <p className="text-sm  uppercase tracking-[0.2em] mb-2 text-muted-foreground">
                    Starting from
                  </p>
                  <p className="text-3xl  text-foreground tracking-tighter">
                    {deal.price}
                  </p>
                </div>
                <Button
                  className={`rounded-none px-8 py-6 h-auto text-xs  uppercase tracking-widest transition-all ${
                    deal.featured
                      ? "bg-primary hover:bg-primary"
                      : "bg-muted text-foreground hover:bg-primary hover:text-white"
                  }`}
                >
                  Book Now
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
