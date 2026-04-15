import { Suspense } from "react";
import { SidebarFilters } from "@/components/flights/SidebarFilters";
import { FlightList } from "@/components/flights/FlightList";
import { FlightSearchForm } from "@/components/FlightSearchForm";
import { searchFlights } from "@/lib/api";
import { FlightSearchQuery, FlightSearchResult } from "@/types";

interface FlightPageProps {
  searchParams: Promise<FlightSearchQuery>;
}

const Page = async ({ searchParams }: FlightPageProps) => {
  const query = await searchParams;
  const flightSearchResult: FlightSearchResult = await searchFlights(query);

  if (!flightSearchResult)
    return <div className="p-10 text-center">No search data found</div>;

  return (
    <div className="space-y-10">
      <Suspense
        fallback={<div className="h-40 w-full animate-pulse bg-muted/20" />}
      >
        <FlightSearchForm />

        <div className="flex gap-8">
          <div className="w-80 shrink-0 hidden lg:block">
            <SidebarFilters />
          </div>

          <div className="flex-1">
            <FlightList
              flightSearchResult={flightSearchResult}
              isRoundTrip={query.type === "R"}
            />
          </div>
        </div>
      </Suspense>
    </div>
  );
};

export default Page;
