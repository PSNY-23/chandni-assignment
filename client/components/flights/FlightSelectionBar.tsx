"use client";

import { PlaneTakeoff, PlaneLanding, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/utils/helper";
import { SelectedFlightData, SectorDetail } from "@/types";

interface FlightSelectionBarProps {
  selectedOutbound?: SelectedFlightData;
  selectedInbound?: SelectedFlightData;
  outboundFlights: Record<string, SectorDetail>;
  inboundFlights: Record<string, SectorDetail>;
  isRoundTrip: boolean;
  totalPrice: number;
  isBooking: boolean;
  canProceed: boolean;
  onBookNow: () => void;
}

export const FlightSelectionBar = ({
  selectedOutbound,
  selectedInbound,
  outboundFlights,
  inboundFlights,
  isRoundTrip,
  totalPrice,
  isBooking,
  canProceed,
  onBookNow,
}: FlightSelectionBarProps) => {
  if (!selectedOutbound && !selectedInbound) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black text-white p-4 md:p-6 border-t-4 border-primary shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-1 gap-8 items-center overflow-x-auto no-scrollbar w-full md:w-auto">
          {selectedOutbound && outboundFlights[selectedOutbound.flUniqueId] && (
            <div className="flex items-center gap-4 shrink-0 border-r border-white/10 pr-8">
              <div className="w-8 h-8 bg-primary/20 flex items-center justify-center border border-primary/40">
                <PlaneTakeoff className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm uppercase  tracking-widest text-primary mb-1">
                  Departure Selected
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold tracking-tighter">
                    {
                      outboundFlights[selectedOutbound.flUniqueId].flights[0]
                        .departureAirport.code
                    }{" "}
                    →{" "}
                    {
                      outboundFlights[
                        selectedOutbound.flUniqueId
                      ].flights.slice(-1)[0].arrivalAirport.code
                    }
                  </span>
                </div>
              </div>
            </div>
          )}
          {isRoundTrip &&
            selectedInbound &&
            inboundFlights[selectedInbound.flUniqueId] && (
              <div className="flex items-center gap-4 shrink-0 pr-8">
                <div className="w-8 h-8 bg-primary/20 flex items-center justify-center border border-primary/40">
                  <PlaneLanding className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm uppercase  tracking-widest text-primary mb-1">
                    Return Selected
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold tracking-tighter">
                      {
                        inboundFlights[selectedInbound.flUniqueId].flights[0]
                          .departureAirport.code
                      }{" "}
                      →{" "}
                      {
                        inboundFlights[
                          selectedInbound.flUniqueId
                        ].flights.slice(-1)[0].arrivalAirport.code
                      }
                    </span>
                  </div>
                </div>
              </div>
            )}
        </div>

        <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end border-t border-white/10 pt-4 md:border-t-0 md:pt-0">
          <div className="text-right">
            <p className="text-[10px] md:text-sm  tracking-[0.2em] text-background/50 mb-1">
              Approx Fare/Adult*
            </p>
            <p className="text-xl md:text-2xl font-bold tracking-tighter text-white leading-none">
              {formatPrice(totalPrice)}
            </p>
          </div>
          <Button
            onClick={onBookNow}
            disabled={!canProceed || isBooking}
            className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-none uppercase  tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50"
          >
            {isBooking ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : canProceed ? (
              "Continue Booking"
            ) : (
              "Select Return Flight"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
