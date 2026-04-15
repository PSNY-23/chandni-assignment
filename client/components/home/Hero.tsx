import { Suspense } from "react";
import { FlightSearchForm } from "../FlightSearchForm";

export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center py-2 overflow-hidden">
      <div className="w-full">
        <div className="flex flex-col items-center gap-6 text-center py-12">
          <p className="text-primary tracking-[0.5em] text-sm mb-2">
            THE FUTURE OF TRAVEL
          </p>
          <h1 className=" flex flex-col items-center text-6xl md:text-9xl font-semibold text-foreground">
            <span>NEXT-GEN FLIGHT</span>
            <span className="text-primary italic font-serif tracking-normal">
              Search.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-medium tracking-tight mt-6 leading-relaxed">
            Experience aerodynamic luxury. Curated flight paths{" "}
            <br className="hidden md:block" /> for the modern global nomad.
          </p>
        </div>
      </div>
      <Suspense fallback={<div className="h-40 w-full animate-pulse bg-muted/20" />}>
        <FlightSearchForm />
      </Suspense>
    </section>
  );
}
