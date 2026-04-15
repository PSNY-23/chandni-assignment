"use client";

import { useState } from "react";
import { Plane, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  formatTime,
  formatDate,
  formatDuration,
  formatPrice,
} from "@/utils/helper";
import { cn } from "@/lib/utils";
import { SectorDetail } from "@/types";
import Image from "next/image";

export const FlightCard = ({
  flightData,
  selectedFareId,
  inboundOrOutbound,
  onSelect,
  onViewDetails,
}: {
  flightData: SectorDetail;
  searchId: string;
  isCompact?: boolean;
  inboundOrOutbound: string;
  selectedFareId?: string;
  onSelect: (fareId: string) => void;
  onViewDetails: () => void;
}) => {
  const [expandedFare, setExpandedFare] = useState(false);
 const [imageSrc, setImageSrc] = useState(
      `/airline-logos/${(flightData.flights[0].airlineCode.toUpperCase() || "not-found").toUpperCase()}.png`,
    );


  const cheapestFare = flightData.fares.reduce((prev, curr) => {
    return parseFloat(String(prev.price.pricePerAdult)) <
      parseFloat(String(curr.price.pricePerAdult))
      ? prev
      : curr;
  });

  const isSelected = selectedFareId !== undefined;

  const segments = flightData.flights;
  const firstSegment = segments[0];
  const lastSegment = segments[segments.length - 1];
  const totalMins = segments.reduce((sum, s) => sum + s.durationInMin, 0);
  const stops = flightData.otherDetails.totalStops;

  const depDate = new Date(firstSegment.departureAirport.time).getDate();
  const arrDate = new Date(lastSegment.arrivalAirport.time).getDate();
  const isNextDay = arrDate > depDate;

   const handleImageError = () => {
     setImageSrc("/airline-logos/not-found.png");
   };


  return (
    <div
      className={cn(
        "hover:bg-primary/5 border-2 transition-all rounded-none group overflow-hidden",
        isSelected
          ? "border-primary bg-primary/20 shadow-md"
          : "border-muted shadow-sm hover:border-primary/20",
      )}
    >
      {/*Compact Header */}
      <div className="px-4 py-2 border-b border-muted flex items-center justify-between bg-muted/5">
        <div className="flex items-center gap-2">
          <Plane
            className={cn(
              "w-5 h-5 text-primary transition-transform duration-300",
              inboundOrOutbound === "inbound" ? "rotate-90" : "",
            )}
          />

          <span className="text-sm font-bold text-muted-foreground">
            {firstSegment.airlineCode}-{firstSegment.fltNo}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {cheapestFare.refundable && (
            <Badge className="bg-green-50 text-green-700 text-sm  uppercase tracking-tighter border-none px-2 rounded-none">
              Refundable
            </Badge>
          )}
          {flightData.fares.length > 1 && (
            <span
              onClick={() => setExpandedFare(!expandedFare)}
              className="text-sm  text-primary uppercase tracking-widest"
            >
              {flightData.fares.length} Options
            </span>
          )}
        </div>
      </div>

      {/* 2. Main Body: Horizontal info with Far-Right Action Block */}
      <div className="p-2 md:px-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 flex items-center gap-a md:gap-a lg:gap-2 min-w-0">
            {/* Airline logo */}
            <div className="h-16 w-16 mr-1">
              <Image
                src={imageSrc}
                width={64}
                height={64}
                alt={firstSegment.airlineCode || "Not found"}
                className="object-contain w-full h-full"
                onError={handleImageError}
              />
            </div>
            {/* Departure */}
            <div className="shrink-0 ">
              <div className="text-md md:text-lg lg:text-lg font-semibold text-foreground tracking-tighter leading-none mb-1">
                {formatTime(firstSegment.departureAirport.time)}
              </div>
              <div className="text-[8px] md:text-xs lg:text-sm  text-primary uppercase tracking-widest">
                <span>{firstSegment.departureAirport.code}</span>
                <span> • {formatDate(firstSegment.departureAirport.time)}</span>
              </div>
            </div>

            {/* Duration Indicator */}
            <div className="flex flex-col items-center flex-1 max-w-32 px-2 overflow-hidden">
              <span className="text-[8px] md:text-xs lg:text-sm text-muted-foreground mb-1 leading-none">
                {formatDuration(totalMins)}
              </span>
              <div className="w-full h-px bg-muted relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <ChevronRight className="w-2 h-2 text-primary" />
                </div>
              </div>
              <span className="text-[8px]  mt-1 leading-none whitespace-nowrap">
                {stops === 0 ? "NON-STOP" : `${stops} STOP`}
              </span>
            </div>

            {/* Arrival */}
            <div className="shrink-0 min-w-[70px]">
              <div className="flex items-start gap-0.5">
                <div className="text-md md:text-lg lg:text-lg font-semibold text-foreground tracking-tighter leading-none mb-1">
                  {formatTime(lastSegment.arrivalAirport.time)}
                </div>
                {isNextDay && (
                  <span className="text-[8px] lg:text-md text-red-500  mt-1">
                    +1D
                  </span>
                )}
              </div>
              <div className="text-[8px] sm:text-xs md:text-sm  text-primary uppercase tracking-widest">
                <span>{lastSegment.arrivalAirport.code}</span>
                <span> • {formatDate(lastSegment.arrivalAirport.time)}</span>
              </div>
            </div>
          </div>
          <div className="shrink-0 flex flex-col items-end gap-3 pl-6 border-l border-muted/30 min-w-[120px]">
            <div className="text-right">
              <div className="text-md md:text-lg lg:text-lg font-semibold text-foreground tracking-tighter leading-none">
                {formatPrice(cheapestFare.price.pricePerAdult)}
                <span className="font-semibold">/Adult</span>
              </div>
            </div>

            <Button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails();
              }}
              className="bg-primary text-white px-4 py-2 cursor-pointer transition-all hover:bg-primary/90"
            >
              <span className="text-sm  uppercase tracking-widest">Select</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
