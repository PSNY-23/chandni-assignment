"use client";

import { useState, useMemo } from "react";
import {
  AlertCircle,
  PlaneTakeoff,
  PlaneLanding,
  TrendingUp,
  SearchX,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FlightCard } from "./FlightCard";
import { cn } from "@/lib/utils";
import { selectFlight } from "@/lib/api";
import { FlightDetailsModal } from "./FlightDetailsModal";
import { FlightSelectionBar } from "./FlightSelectionBar";
import { Badge } from "@/components/ui/badge";
import { FlightSearchResult, SelectedFlightData, SectorDetail } from "@/types";
import { FlightFilters } from "./SidebarFilters";

function applyFilters(
  flights: Record<string, SectorDetail>,
  filters: FlightFilters
): Record<string, SectorDetail> {
  let entries = Object.entries(flights);

  // Filter by budget (cheapest fare must be within budget)
  if (filters.maxBudget < 250000) {
    entries = entries.filter(([, flight]) => {
      const cheapest = Math.min(
        ...flight.fares.map((f) => parseFloat(String(f.price.pricePerAdult)))
      );
      return cheapest <= filters.maxBudget;
    });
  }

  // Filter by stops
  if (filters.stopFilter !== "any") {
    entries = entries.filter(([, flight]) => {
      const stops = flight.otherDetails.totalStops;
      switch (filters.stopFilter) {
        case "0":
          return stops === 0;
        case "1":
          return stops === 1;
        case "2+":
          return stops >= 2;
        default:
          return true;
      }
    });
  }

  // Filter by airlines
  if (filters.selectedAirlines.length > 0) {
    entries = entries.filter(([, flight]) => {
      const flightAirlines = flight.otherDetails.airline;
      return flightAirlines.some((code) =>
        filters.selectedAirlines.includes(code)
      );
    });
  }

  // Sort by price
  if (filters.sortOrder) {
    entries.sort((a, b) => {
      const priceA = Math.min(
        ...a[1].fares.map((f) => parseFloat(String(f.price.pricePerAdult)))
      );
      const priceB = Math.min(
        ...b[1].fares.map((f) => parseFloat(String(f.price.pricePerAdult)))
      );
      return filters.sortOrder === "low" ? priceA - priceB : priceB - priceA;
    });
  }

  return Object.fromEntries(entries);
}

export const FlightList = ({
  flightSearchResult,
  isRoundTrip,
  filters,
}: {
  flightSearchResult: FlightSearchResult;
  isRoundTrip: boolean;
  filters: FlightFilters;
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

  const rawOutboundFlights = sectors[outboundKey] || {};
  const rawInboundFlights = sectors[inboundKey] || {};

  // Apply filters
  const outboundFlights = useMemo(
    () => applyFilters(rawOutboundFlights, filters),
    [rawOutboundFlights, filters]
  );
  const inboundFlights = useMemo(
    () => applyFilters(rawInboundFlights, filters),
    [rawInboundFlights, filters]
  );

  const totalOutbound = Object.keys(outboundFlights).length;
  const totalInbound = Object.keys(inboundFlights).length;
  const totalRawOutbound = Object.keys(rawOutboundFlights).length;
  const totalRawInbound = Object.keys(rawInboundFlights).length;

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
            rawOutboundFlights[SelectedOutboundData.flUniqueId]?.fares.find(
              (f) => f.fareId === SelectedOutboundData.fareId,
            )?.price.pricePerAdult || 0,
          ),
        )
      : 0) +
    (SelectedInboundData
      ? parseFloat(
          String(
            rawInboundFlights[SelectedInboundData.flUniqueId]?.fares.find(
              (f) => f.fareId === SelectedInboundData.fareId,
            )?.price.pricePerAdult || 0,
          ),
        )
      : 0);

  const NoResultsBanner = ({ label, total }: { label: string; total: number }) => (
    <div className="flex flex-col items-center justify-center py-16 gap-4 border-2 border-dashed border-muted">
      <SearchX className="w-10 h-10 text-muted-foreground/50" />
      <div className="text-center space-y-1">
        <p className="text-sm font-bold text-foreground uppercase tracking-wider">
          No {label} flights match
        </p>
        <p className="text-xs text-muted-foreground">
          {total} flight{total !== 1 ? "s" : ""} available — try adjusting your filters
        </p>
      </div>
    </div>
  );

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
                  Departure Flights ({totalOutbound}
                  {totalOutbound !== totalRawOutbound && (
                    <span className="text-muted-foreground"> of {totalRawOutbound}</span>
                  )}
                  )
                </h3>
              </div>
            </div>
            {totalOutbound === 0 ? (
              <NoResultsBanner label="departure" total={totalRawOutbound} />
            ) : (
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
            )}
          </div>

          {/* Inbound Column */}
          {isRoundTrip && (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2 py-1 bg-muted/10 border-l-4 border-primary">
                <div className="flex items-center gap-3">
                  <PlaneLanding className="w-4 h-4 text-primary" />
                  <h3 className="text-xs  uppercase tracking-[0.15em] text-foreground">
                    Return Flights ({totalInbound}
                    {totalInbound !== totalRawInbound && (
                      <span className="text-muted-foreground"> of {totalRawInbound}</span>
                    )}
                    )
                  </h3>
                </div>
              </div>
              {totalInbound === 0 ? (
                <NoResultsBanner label="return" total={totalRawInbound} />
              ) : (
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
              )}
            </div>
          )}
        </div>
      </div>

      {/* Selection Popup Bar */}
      <FlightSelectionBar
        selectedOutbound={SelectedOutboundData}
        selectedInbound={SelectedInboundData}
        outboundFlights={rawOutboundFlights}
        inboundFlights={rawInboundFlights}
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
