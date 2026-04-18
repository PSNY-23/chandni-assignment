"use client";

import { useState, useMemo, useCallback } from "react";
import { SidebarFilters, FlightFilters, getDefaultFilters } from "@/components/flights/SidebarFilters";
import { FlightList } from "@/components/flights/FlightList";
import { FlightSearchResult } from "@/types";

interface FlightsClientWrapperProps {
  flightSearchResult: FlightSearchResult;
  isRoundTrip: boolean;
}

export const FlightsClientWrapper = ({
  flightSearchResult,
  isRoundTrip,
}: FlightsClientWrapperProps) => {
  const [filters, setFilters] = useState<FlightFilters>(getDefaultFilters());

  // Extract unique airlines from the actual flight data
  const availableAirlines = useMemo(() => {
    const airlineMap = new Map<string, string>();
    const sectors = flightSearchResult.result.sectors;
    const metadata = flightSearchResult.result.metadata;

    // Collect airlines from all sectors
    for (const sectorFlights of Object.values(sectors)) {
      for (const flight of Object.values(sectorFlights)) {
        for (const code of flight.otherDetails.airline) {
          if (!airlineMap.has(code)) {
            // Try to get name from metadata, fallback to code
            const name = metadata?.airlineDetails?.[code]?.name || code;
            airlineMap.set(code, name);
          }
        }
      }
    }

    return Array.from(airlineMap.entries())
      .map(([code, name]) => ({ code, name }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [flightSearchResult]);

  const handleFiltersChange = useCallback((newFilters: FlightFilters) => {
    setFilters(newFilters);
  }, []);

  return (
    <div className="flex gap-8">
      <div className="w-80 shrink-0 hidden lg:block">
        <SidebarFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          availableAirlines={availableAirlines}
        />
      </div>

      <div className="flex-1">
        <FlightList
          flightSearchResult={flightSearchResult}
          isRoundTrip={isRoundTrip}
          filters={filters}
        />
      </div>
    </div>
  );
};
