"use client";

import { useState } from "react";
import {
  AlertCircle,
  PlaneTakeoff,
  PlaneLanding,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FlightCard } from "./FlightCard";
import { cn } from "@/lib/utils";
import { selectFlight } from "@/lib/api";
import { FlightDetailsModal } from "./FlightDetailsModal";
import { FlightSelectionBar } from "./FlightSelectionBar";
import { Badge } from "@/components/ui/badge";
import { FlightSearchResult, SelectedFlightData } from "@/types";

export const FlightList = ({
  flightSearchResult,
  isRoundTrip,
}: {
  flightSearchResult: FlightSearchResult;
  isRoundTrip: boolean;
}) => {
  const router = useRouter();

  const [SelectedOutboundData, setSelectedOutboundData] =
    useState<SelectedFlightData>();
  const [SelectedInboundData, setSelectedInboundData] =
    useState<SelectedFlightData>();

  const [openFlightDetailsId, setOpenFlightDetailsId] = useState<string | null>(
    null,
  );
  const [activeSectorKey, setActiveSectorKey] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);

  if (!flightSearchResult) return null;

  // Extracting data from sectors
  const searchId = flightSearchResult.searchId;
  const sectors = flightSearchResult.result.sectors;
  const sectorsKeys = Object.keys(sectors);
  const outboundKey = sectorsKeys[0]; 
  const inboundKey = sectorsKeys[1]; 

  const outboundFlights = sectors[outboundKey] || {};
  const inboundFlights = sectors[inboundKey] || {};

  const totalOutbound = Object.keys(outboundFlights).length;
  const totalInbound = Object.keys(inboundFlights).length;

  if (!searchId) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-6 border-2 border-muted">
        <AlertCircle className="w-12 h-12 text-destructive/50" />
        <div className="text-center space-y-2">
          <p className=" text-destructive text-lg uppercase tracking-tighter">
            Search Initialisation Failed
          </p>
          <p className="text-muted-foreground text-xs uppercase font-bold tracking-widest">
            We couldn't start your search session
          </p>
        </div>
        <Link
          href="/"
          className="bg-primary px-8 py-3  uppercase tracking-[0.2em] text-xs shadow-xl active:scale-95 transition-all"
        >
          Try again
        </Link>
      </div>
    );
  }

  const handleSelect = (
    sectorId: string,
    flUniqueId: string,
    fareId: string,
  ) => {
    const selection = { searchId, sectorId, flUniqueId, fareId };
    if (sectorId === outboundKey) {
      setSelectedOutboundData(selection);
    } else {
      setSelectedInboundData(selection);
    }
  };

  const handleBookNow = async () => {
    if (!searchId) return;
    setIsBooking(true);
    try {
      const selectedFlights = [];
      if (SelectedOutboundData) {
        selectedFlights.push({
          flUnqiueId: SelectedOutboundData.flUniqueId,
          fareId: SelectedOutboundData.fareId,
        });
      }
      if (isRoundTrip && SelectedInboundData) {
        selectedFlights.push({
          flUnqiueId: SelectedInboundData.flUniqueId,
          fareId: SelectedInboundData.fareId,
        });
      }

      await selectFlight(searchId, selectedFlights);
      router.push(`/booking?searchId=${searchId}`);
    } catch (error) {
      console.error("Booking failed", error);
    } finally {
      setIsBooking(false);
    }
  };

  const currentDetailsFlight =
    activeSectorKey && openFlightDetailsId
      ? sectors[activeSectorKey][openFlightDetailsId]
      : null;

  const canProceed = isRoundTrip
    ? !!SelectedOutboundData && !!SelectedInboundData
    : !!SelectedOutboundData;

  const totalPrice =
    (SelectedOutboundData
      ? parseFloat(
          String(
            outboundFlights[SelectedOutboundData.flUniqueId]?.fares.find(
              (f) => f.fareId === SelectedOutboundData.fareId,
            )?.price.pricePerAdult || 0,
          ),
        )
      : 0) +
    (SelectedInboundData
      ? parseFloat(
          String(
            inboundFlights[SelectedInboundData.flUniqueId]?.fares.find(
              (f) => f.fareId === SelectedInboundData.fareId,
            )?.price.pricePerAdult || 0,
          ),
        )
      : 0);

  return (
    <div className="relative pb-40">
      <div className="space-y-8">
        {/* Route Header */}
        <div className=" p-4 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-xs text-muted-foreground uppercase  tracking-[0.2em] mb-1">
                Flight Results Found
              </p>
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold tracking-tighter uppercase">
                  {isRoundTrip ? "Round Trip Selection" : "One-Way selection"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary font-bold uppercase tracking-widest bg-primary/5 px-4 py-2 border border-primary/20">
              <TrendingUp className="w-4 h-4" />
              Best prices for this route
            </div>
          </div>
        </div>

        <div
          className={cn(
            "grid gap-6",
            isRoundTrip ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1",
          )}
        >
          {/* Outbound Column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2 py-1 bg-muted/10 border-l-4 border-primary">
              <div className="flex items-center gap-3">
                <PlaneTakeoff className="w-4 h-4 text-primary" />
                <h3 className="text-xs  uppercase tracking-[0.15em] text-foreground">
                  Departure Flights ({totalOutbound})
                </h3>
              </div>
            </div>
            <div className="space-y-4">
              {Object.values(outboundFlights).map((flightData) => (
                <FlightCard
                  key={flightData.flUnqiueId}
                  flightData={flightData}
                  searchId={searchId}
                  isCompact={isRoundTrip}
                  inboundOrOutbound="outbound"
                  selectedFareId={
                    SelectedOutboundData?.flUniqueId === flightData.flUnqiueId
                      ? SelectedOutboundData.fareId
                      : undefined
                  }
                  onSelect={(fareId) =>
                    handleSelect(outboundKey, flightData.flUnqiueId, fareId)
                  }
                  onViewDetails={() => {
                    setOpenFlightDetailsId(flightData.flUnqiueId);
                    setActiveSectorKey(outboundKey);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Inbound Column */}
          {isRoundTrip && (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2 py-1 bg-muted/10 border-l-4 border-primary">
                <div className="flex items-center gap-3">
                  <PlaneLanding className="w-4 h-4 text-primary" />
                  <h3 className="text-xs  uppercase tracking-[0.15em] text-foreground">
                    Return Flights ({totalInbound})
                  </h3>
                </div>
              </div>
              <div className="space-y-4">
                {Object.values(inboundFlights).map((flightData) => (
                  <FlightCard
                    key={flightData.flUnqiueId}
                    flightData={flightData}
                    searchId={searchId}
                    isCompact={isRoundTrip}
                    inboundOrOutbound="inbound"
                    selectedFareId={
                      SelectedInboundData?.flUniqueId === flightData.flUnqiueId
                        ? SelectedInboundData.fareId
                        : undefined
                    }
                    onSelect={(fareId) =>
                      handleSelect(inboundKey, flightData.flUnqiueId, fareId)
                    }
                    onViewDetails={() => {
                      setOpenFlightDetailsId(flightData.flUnqiueId);
                      setActiveSectorKey(inboundKey);
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Selection Popup Bar */}
      <FlightSelectionBar
        selectedOutbound={SelectedOutboundData}
        selectedInbound={SelectedInboundData}
        outboundFlights={outboundFlights}
        inboundFlights={inboundFlights}
        isRoundTrip={isRoundTrip}
        totalPrice={totalPrice}
        isBooking={isBooking}
        canProceed={canProceed}
        onBookNow={handleBookNow}
      />

      {/* Flight Details Modal */}
      <FlightDetailsModal
        isOpen={!!openFlightDetailsId}
        onClose={() => setOpenFlightDetailsId(null)}
        flight={currentDetailsFlight}
        activeSectorKey={activeSectorKey}
        selectedFareId={
          (activeSectorKey === outboundKey
            ? SelectedOutboundData
            : SelectedInboundData
          )?.fareId
        }
        selectedFlightId={
          (activeSectorKey === outboundKey
            ? SelectedOutboundData
            : SelectedInboundData
          )?.flUniqueId
        }
        onSelectFare={handleSelect}
      />
    </div>
  );
};
