import { Suspense } from "react";
import { FlightSearchForm } from "@/components/FlightSearchForm";
import { searchFlights } from "@/lib/api";
import { FlightSearchQuery, FlightSearchResult } from "@/types";
import { FlightsClientWrapper } from "./FlightsClientWrapper";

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

        <FlightsClientWrapper
          flightSearchResult={flightSearchResult}
          isRoundTrip={query.type === "R"}
        />
      </Suspense>
    </div>
  );
};

export default Page;
