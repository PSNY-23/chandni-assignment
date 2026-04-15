import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Plane } from "lucide-react";

import { formatTime, formatPrice } from "@/utils/helper";
export const TicketSummary = ({
  selections,
  totalCTC,
}: {
  selections: any[];
  totalCTC: number;
}) => (
  <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
    <section className="bg-foreground text-white border-2 border-primary shadow-xl p-6 md:p-8 space-y-8 border-t-10">
      <div className="flex items-center justify-between">
        <h3 className="text-sm uppercase tracking-[0.3em] opacity-80">
          Ticket Summary
        </h3>
        <Badge className="bg-primary text-white text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-none border-none">
          {selections[0]?.fares?.[0]?.fareIdentifiers?.brandName}
        </Badge>
      </div>

      {selections.map((sel, idx) => {
        const s = sel.flights;
        const f = s[0];
        const l = s[s.length - 1];
        return (
          <div
            key={idx}
            className="border-y border-white/10 py-5 last:border-b-0"
          >
            <p className="text-[9px] opacity-30 uppercase tracking-[0.4em] mb-3">
              {idx === 0 ? "Outbound Flight" : "Return Flight"}
            </p>
            <div className="flex flex-row items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-2xl md:text-3xl tracking-tighter leading-none">
                  {f?.departureAirport.code}
                </p>
                <p className="text-[10px] font-bold opacity-40 mt-1 uppercase">
                  {formatTime(f?.departureAirport.time)}
                </p>
              </div>

              <div className="flex items-center gap-2 opacity-20">
                <div className="h-px w-6 md:w-10 bg-white" />
                <Plane
                  className={cn(
                    "w-4 h-4 text-primary",
                    idx === 1 && "rotate-180",
                  )}
                />
                <div className="h-px w-6 md:w-10 bg-white" />
              </div>

              <div className="flex-1 text-right">
                <p className="text-2xl md:text-3xl tracking-tighter leading-none">
                  {l?.arrivalAirport.code}
                </p>
                <p className="text-[10px] font-bold opacity-40 mt-1 uppercase">
                  {formatTime(l?.arrivalAirport.time)}
                </p>
              </div>
            </div>
          </div>
        );
      })}

      <div className="space-y-3">
        <p className="text-[10px] opacity-30 uppercase tracking-[0.4em]">
          Passengers
        </p>
        <div className="flex gap-2">
          {selections[0]?.fares?.[0]?.paxFare?.map((pf: any, i: number) => (
            <div
              key={i}
              className="bg-white/5 px-4 py-2 border border-white/5 min-w-[70px]"
            >
              <p className="text-[9px] opacity-30 uppercase">{pf.paxType}</p>
              <p className="text-xl">0{pf.paxCount}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-baseline border-t border-white/10 pt-6">
        <p className="text-[10px] opacity-40 uppercase tracking-[0.4em]">
          Total Fare
        </p>
        <p className="text-3xl md:text-4xl text-primary tracking-tighter">
          {formatPrice(totalCTC)}
        </p>
      </div>
    </section>
  </div>
);
