"use client";

import { useState } from "react";
import {
  Plane,
  Clock,
  Briefcase,
  Shield,
  Luggage,
  Users,
  Info,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatTime,
  formatDate,
  formatDuration,
  formatPrice,
} from "@/utils/helper";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { SectorDetail } from "@/types";

interface FlightDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  flight: SectorDetail | null;
  activeSectorKey: string | null;
  selectedFareId?: string;
  selectedFlightId?: string;
  onSelectFare: (sectorId: string, flUniqueId: string, fareId: string) => void;
}

export const FlightDetailsModal = ({
  isOpen,
  onClose,
  flight,
  activeSectorKey,
  selectedFareId,
  selectedFlightId,
  onSelectFare,
}: FlightDetailsModalProps) => {
  const [expandedSegments, setExpandedSegments] = useState<number[]>([]);
  const [showFareDetails, setShowFareDetails] = useState(false);

  if (!flight) return null;

  const toggleSegment = (idx: number) => {
    setExpandedSegments((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const formatPaxType = (type: string) => {
    switch (type) {
      case "ADT":
        return "Adult";
      case "CHD":
        return "Child";
      case "INF":
        return "Infant";
      default:
        return type;
    }
  };

  const selectedFare = flight.fares.find(
    (f) =>
      f.fareId === selectedFareId && flight.flUnqiueId === selectedFlightId,
  );

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
          setExpandedSegments([]);
          setShowFareDetails(false);
        }
      }}
    >
      <DialogContent className="max-w-5xl w-full p-0 flex flex-col max-h-[90vh] bg-background gap-0 overflow-hidden rounded-xl">
        <DialogHeader className="px-6 py-4 border-b bg-muted/30 shrink-0">
          <div className="flex justify-between items-center">
            <div>
              <DialogDescription className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">
                Detailed flight itinerary and fare options for your selected route.
              </DialogDescription>
              <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                {flight.flights[0].departureAirport.code}
                <Plane className="w-5 h-5 text-primary" />
                {flight.flights[flight.flights.length - 1].arrivalAirport.code}
              </DialogTitle>
            </div>
            <div className="text-right flex flex-col items-end gap-2">
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                {flight.otherDetails.totalStops === 0
                  ? "Non-stop"
                  : `${flight.otherDetails.totalStops} Stop${flight.otherDetails.totalStops > 1 ? "s" : ""}`}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        {/* ────────────────── BODY (SCROLLABLE) ────────────────── */}
        <div className="overflow-y-auto flex-1 p-6 space-y-8 custom-scrollbar">
          {/* 1. COMPACT FLIGHT ITINERARY */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold flex items-center gap-2 text-foreground/80">
              <Clock className="w-4 h-4" /> Itinerary Details
            </h3>
            <div className="border rounded-lg divide-y bg-card">
              {flight.flights.map((segment, idx) => {
                const isExpanded = expandedSegments.includes(idx);
                return (
                  <div key={idx} className="flex flex-col">
                    <div className="p-4 flex items-center justify-between gap-4">
                      {/* Departure */}
                      <div className="flex-1">
                        <p className="text-lg font-bold">
                          {formatTime(segment.departureAirport.time)}
                        </p>
                        <p className="text-sm font-medium">
                          {segment.departureAirport.code}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(segment.departureAirport.time)}
                        </p>
                      </div>

                      {/* Duration Line */}
                      <div className="flex-2 flex flex-col items-center px-4">
                        <span className="text-xs text-muted-foreground mb-1">
                          {formatDuration(segment.durationInMin)}
                        </span>
                        <div className="w-full flex items-center gap-2">
                          <div className="h-px flex-1 bg-border" />
                          <Plane className="w-4 h-4 text-primary/50" />
                          <div className="h-px flex-1 bg-border" />
                        </div>
                        <span className="text-xs text-muted-foreground mt-1">
                          {segment.airlineCode} {segment.fltNo}
                        </span>
                      </div>

                      {/* Arrival */}
                      <div className="flex-1 text-right">
                        <p className="text-lg font-bold">
                          {formatTime(segment.arrivalAirport.time)}
                        </p>
                        <p className="text-sm font-medium">
                          {segment.arrivalAirport.code}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(segment.arrivalAirport.time)}
                        </p>
                      </div>

                      <button
                        onClick={() => toggleSegment(idx)}
                        className="p-2 hover:bg-muted rounded-md transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Expanded Segment Details */}
                    {isExpanded && (
                      <div className="p-4 bg-muted/30 border-t text-sm grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <p className="font-semibold text-xs text-muted-foreground uppercase">
                            Terminal Info
                          </p>
                          <div className="flex justify-between">
                            <span>
                              Departs: T
                              {segment.departureAirport.terminal?.name || "-"}{" "}
                              (Gate{" "}
                              {segment.departureAirport.terminal?.gate || "-"})
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>
                              Arrives: T
                              {segment.arrivalAirport.terminal?.name || "-"}{" "}
                              (Gate{" "}
                              {segment.arrivalAirport.terminal?.gate || "-"})
                            </span>
                          </div>
                        </div>

                        {segment.stops && (
                          <div className="space-y-2 text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
                            <p className="font-semibold text-xs uppercase">
                              Layover: {segment.stops.code}
                            </p>
                            <p className="text-xs">
                              Duration:{" "}
                              {formatDuration(segment.stops.layOverTimeInMins)}
                            </p>
                          </div>
                        )}

                        {segment.layoverInformation?.map((layover, li) => (
                          <div
                            key={li}
                            className="col-span-1 md:col-span-2 flex gap-4 text-xs mt-2 p-3 bg-blue-50/50 rounded text-blue-800"
                          >
                            <div className="flex items-center gap-2">
                              <Shield className="w-4 h-4" />
                              <span>{layover.transitVisaMessage}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Luggage className="w-4 h-4" />
                              <span>
                                {layover.baggageReCheckInRequired
                                  ? "Bag Re-check Req."
                                  : "Auto Bag Transfer"}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. FARE SELECTION (PRIMARY FOCUS) */}
          <section className="space-y-4">
            <div className="flex justify-between items-end border-b pb-2">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" /> Select Fare Type
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              {flight.fares.map((fare) => {
                const isSelected =
                  selectedFareId === fare.fareId &&
                  selectedFlightId === flight.flUnqiueId;

                return (
                  <div
                    key={fare.fareId}
                    onClick={() =>
                      activeSectorKey &&
                      onSelectFare(
                        activeSectorKey,
                        flight.flUnqiueId,
                        fare.fareId,
                      )
                    }
                    className={cn(
                      "relative border-2 p-4 cursor-pointer transition-all flex flex-col h-full bg-card hover:shadow-md",
                      isSelected
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/40",
                    )}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 text-primary animate-in zoom-in">
                        <CheckCircle2 className="w-6 h-6 fill-primary/10" />
                      </div>
                    )}

                    <div className="mb-4">
                      <h4 className="text-xl font-bold capitalize text-foreground">
                        {fare.fareIdentifiers.brandName ||
                          fare.fareGroup.replace(/_/g, " ")}
                      </h4>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                        {fare.fareIdentifiers.cabinType}
                      </p>
                    </div>

                    <div className="mb-6">
                      <p className="text-3xl font-extrabold text-foreground tracking-tight">
                        {formatPrice(fare.price.CTC)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Total for all passengers
                      </p>
                    </div>

                    {/* Concise Baggage Summary (Takes Segment 0 as representative) */}
                    <div className="mt-auto pt-4 border-t space-y-3">
                      {fare.baggages && fare.baggages["0"]?.map((b, bi) => (
                        <div
                          key={bi}
                          className="flex items-center gap-3 text-sm text-foreground/80"
                        >
                          {b.type.includes("CABIN") ? (
                            <Briefcase className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <Luggage className="w-4 h-4 text-muted-foreground" />
                          )}
                          <span className="flex-1 capitalize">
                            {b.type
                              .replace("BAGGAGE_", "")
                              .toLowerCase()
                              .replace("_", " ")}
                          </span>
                          <span className="font-semibold text-right">
                            {b.allowedBaggages[0].piece}pc (
                            {b.allowedBaggages[0].quantity}
                            {b.allowedBaggages[0].unit})
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. DETAILED FARE BREAKDOWN (TOGGLE) */}
          <section>
            <button
              onClick={() => setShowFareDetails(!showFareDetails)}
              className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors py-2"
            >
              <Info className="w-4 h-4" />
              {showFareDetails
                ? "Hide technical price breakdown"
                : "View technical price breakdown"}
              {showFareDetails ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {showFareDetails && (
              <div className="mt-4 border rounded-lg overflow-hidden bg-card text-sm animate-in fade-in slide-in-from-top-2">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-muted/50 border-b text-xs uppercase text-muted-foreground">
                      <tr>
                        <th className="p-3 font-medium">Passenger Type</th>
                        <th className="p-3 font-medium">Base Fare</th>
                        <th className="p-3 font-medium">Taxes & Fees</th>
                        <th className="p-3 font-medium text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {flight.fares.map((f) =>
                        f.paxFare.map((pax, pi) => {
                          const base =
                            pax.priceComponents.find((c) => c.category === "BF")
                              ?.amount || 0;
                          const total = pax.priceComponents.reduce(
                            (s, c) => s + c.amount,
                            0,
                          );
                          const taxes = total - base;
                          return (
                            <tr
                              key={`${f.fareId}-${pi}`}
                              className="hover:bg-muted/20"
                            >
                              <td className="p-3">
                                <span className="font-medium">
                                  {formatPaxType(pax.paxType)}
                                </span>
                                <Badge
                                  variant="outline"
                                  className="ml-2 text-[10px]"
                                >
                                  {f.fareIdentifiers.brandName}
                                </Badge>
                              </td>
                              <td className="p-3">{formatPrice(base)}</td>
                              <td className="p-3">{formatPrice(taxes)}</td>
                              <td className="p-3 text-right font-semibold">
                                {formatPrice(total)}
                              </td>
                            </tr>
                          );
                        }),
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* ────────────────── FOOTER (STICKY) ────────────────── */}
        <div className="border-t bg-background p-4 sm:px-6 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-10">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            {selectedFare ? (
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">
                  Total Amount
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">
                    {formatPrice(selectedFare.price.CTC)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    ({selectedFare.fareIdentifiers.brandName})
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Please select a fare type to continue.
              </p>
            )}
          </div>

          <button
            onClick={onClose}
            disabled={!selectedFare}
            className={cn(
              "w-full sm:w-auto px-10 py-3 rounded-lg font-semibold transition-all duration-300",
              selectedFare
                ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg"
                : "bg-muted text-muted-foreground cursor-not-allowed",
            )}
          >
            Confirm Selection
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
