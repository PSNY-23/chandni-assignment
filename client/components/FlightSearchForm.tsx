"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRightLeft,
  ChevronDown,
  X,
  Circle,
  CheckCircle2,
  Loader2,
  PlaneTakeoff,
  PlaneLanding,
  CalendarDays,
  SearchIcon,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { tripTypes, specialFares } from "@/lib/data";
import { AirportSearchField } from "./AirportSearchFileld";
import { formatDateLabel } from "@/utils/helper";
import { useAirportSearch } from "@/hooks/use-airport-search";
import { TravellersSelector } from "./home/TravellersSelector";
import { Airport } from "@/types";
import { toast } from "sonner";

export function FlightSearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSwapArrowRotated, setIsSwapArrowRotated] = useState(false)
  //TODO: merge this selectedSpecialFares in the form if you know how this is send in API Fetching.
  const [selectedSpecialFares, setSelectedSpecialFares] = useState( specialFares[0] );

  const [form, setForm] = useState({
    type: (searchParams.get("type") as "O" | "R") || "R",
    className: (searchParams.get("className") as "ECONOMY" | "BUSINESS" | "PREMIUM_ECONOMY" | "FIRST") || "ECONOMY",
    ADT: searchParams.get("ADT") || "2",
    CHD: searchParams.get("CHD") || "2",
    INF: searchParams.get("INF") || "1",
    noOfSegments: searchParams.get("noOfSegments") || "2",
    origin: searchParams.get("origin") || "BOM",
    originCountry: searchParams.get("originCountry") || "IN",
    destination: searchParams.get("destination") || "DXB",
    destinationCountry: searchParams.get("destinationCountry") || "IN",
    departureDate: searchParams.get("departureDate") || "2026-01-05",
    returnDate: searchParams.get("returnDate") || "2026-04-18",
  });

  //state for airprots suggestions
  const suggestedOrigins = useAirportSearch("");
  const suggestedDestinations = useAirportSearch("");

  useEffect(() => {
    setLoading(false);
  }, [searchParams]);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFareChange = (fareId: string) => {
    toast.info("This selection is just for UI as I don't have the aggregator api schema to understnad how to send it in request")
    const selected = specialFares.find((fare) => fare.id === fareId);
    if (selected) {
      setSelectedSpecialFares(selected);
    }
  };

  const handleSearch = () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({
        type: form.type.toUpperCase(),
        className: form.className.toUpperCase(),
        ADT: form.ADT,
        CHD: form.CHD,
        INF: form.INF,
        noOfSegments: form.noOfSegments,
        origin: form.origin.toUpperCase(),
        originCountry: form.originCountry.toUpperCase(),
        destination: form.destination.toUpperCase(),
        destinationCountry: form.destinationCountry.toUpperCase(),
        departureDate: form.departureDate,
        returnDate: form.returnDate,
      });
      router.push(`/flights?${params.toString()}`);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full z-20 transition-all pt-2">
      <Card className="p-0 pt-2 md:p-4 lg:p-8 rounded-none">
        <CardContent>
          {/* Top Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-8">
              {tripTypes.map((t) => (
                <Button
                  variant="outline"
                  key={t.value}
                  onClick={() => handleChange("type", t.value)}
                  className="flex items-center gap-2 group cursor-pointer rounded-none border-0"
                >
                  <div
                    className={cn(
                      "flex items-center justify-center transition-all",
                      form.type === t.value
                        ? "text-primary"
                        : "text-muted-foreground/30 group-hover:text-muted-foreground",
                    )}
                  >
                    {form.type === t.value ? (
                      <CheckCircle2 className="w-5 h-5 fill-primary text-primary-foreground" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-xl font-bold tracking-tight",
                      form.type === t.value
                        ? "text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {t.label}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          {/* Main Search Input Container */}
          <div className="relative border border-muted flex flex-col lg:flex-row mb-12 bg-card transition-all">
            {/* FROM SECTION */}
            <AirportSearchField
              //Static
              label="From"
              icon={PlaneTakeoff}
              //Related to form state
              airportShortName={form.origin}
              airportCountry={form.originCountry}
              //Related to Modal state
              isOpen={suggestedOrigins.isOpen}
              setIsOpen={suggestedOrigins.setIsOpen}
              query={suggestedOrigins.query}
              setQuery={suggestedOrigins.setQuery}
              results={suggestedOrigins.airportSuggestions}
              isLoading={suggestedOrigins.isLoading}
              placeholder="Type any city or airport name..."
              emptyMessage="No matching airfields"
              onSelect={(airport: Airport) => {
                setForm((prev) => ({
                  ...prev,
                  origin: airport.iata,
                  originCountry: airport.country,
                }));
                suggestedOrigins.setIsOpen(false);
                suggestedOrigins.setQuery("");
              }}
            />

            {/* SWAP BUTTON ANCHOR */}
            <div className="relative w-full h-0 lg:w-0 lg:h-auto z-30 flex lg:block justify-end pb-4 pr-8 lg:p-0">
              <div className="absolute lg:top-1/2 left-[80%] lg:left-0 -translate-x-1/2 -translate-y-1/2 lg:-translate-y-1/2">
                <Button
                  size="icon"
                  variant="outline"
                  className="w-14 h-14 rounded-none shadow-2xl border-2 border-foreground bg-card transition-all duration-300 group/swap z-40"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsSwapArrowRotated((isSwapArrowRotated) => !isSwapArrowRotated)
                    setForm((prev) => ({
                      ...prev,
                      origin: prev.destination,
                      originCountry: prev.destinationCountry,
                      destination: prev.origin,
                      destinationCountry: prev.originCountry,
                    }));
                  }}
                >
                  <ArrowRightLeft
                    className={cn(
                      "w-5 h-5  transition-transform duration-500",
                      isSwapArrowRotated
                        ? "rotate-180"
                        : "rotate-90 lg:rotate-0 ",
                    )}
                  />
                </Button>
              </div>
            </div>

            {/* TO SECTION */}
            <AirportSearchField
              //static
              label="To"
              icon={PlaneLanding}
              //Related to form state
              airportShortName={form.destination}
              airportCountry={form.destinationCountry}
              //Related to Modal state
              isOpen={suggestedDestinations.isOpen}
              setIsOpen={suggestedDestinations.setIsOpen}
              query={suggestedDestinations.query}
              setQuery={suggestedDestinations.setQuery}
              results={suggestedDestinations.airportSuggestions}
              isLoading={suggestedDestinations.isLoading}
              placeholder="Where to?"
              emptyMessage="No destinations found"
              onSelect={(airport: Airport) => {
                setForm((prev) => ({
                  ...prev,
                  destination: airport.iata,
                  destinationCountry: airport.country,
                }));
                suggestedDestinations.setIsOpen(false);
                suggestedDestinations.setQuery("");
              }}
            />

            {/* DEPARTURE SECTION */}
            <div className="flex-1 relative">
              <Popover>
                <PopoverTrigger asChild>
                  <div className="h-full p-4 md:p-6 lg:p-10 border-b lg:border-b-0 lg:border-r border-muted hover:bg-muted/50 transition-colors cursor-pointer relative group flex flex-col justify-center min-w-0">
                    <div className="flex items-center gap-2 mb-3 text-primary uppercase tracking-[0.2em]  text-xs">
                      <CalendarDays className="w-6 h-6" />
                      <span>Departure</span>
                      <ChevronDown className="w-3 h-3 ml-auto opacity-50" />
                    </div>
                    <div className="text-3xl md:text-3xl  text-foreground mb-1 truncate tracking-tighter">
                      {formatDateLabel(form.departureDate).main}
                    </div>
                    <div className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-tight">
                      {formatDateLabel(form.departureDate).sub}
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto p-0 border-2 rounded-none shadow-2xl"
                  align="start"
                  side="bottom"
                  sideOffset={0}
                >
                  <Calendar
                    mode="single"
                    selected={new Date(form.departureDate)}
                    onSelect={(date) => {
                      if (date) {
                        handleChange(
                          "departureDate",
                          format(date, "yyyy-MM-dd"),
                        );
                      }
                    }}
                    initialFocus
                    className="rounded-none capitalize"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* RETURN SECTION */}
            <div className="flex-1 relative">
              <Popover>
                <PopoverTrigger asChild>
                  <div
                    className={cn(
                      "h-full p-4 md:p-6 lg:p-10 border-b lg:border-b-0 lg:border-r border-muted transition-colors cursor-pointer relative flex flex-col justify-center min-w-0",
                      form.type === "O"
                        ? "bg-muted/5 opacity-60"
                        : "hover:bg-muted/50",
                    )}
                  >
                    <div className="flex items-center gap-2 mb-3 text-primary uppercase tracking-[0.2em]  text-xs">
                      <CalendarDays className="w-6 h-6" />
                      <span>Return</span>
                      <ChevronDown className="w-3 h-3 ml-auto opacity-50" />
                    </div>

                    {form.type === "R" ? (
                      <>
                        <div className="text-3xl md:text-3xl  text-foreground mb-1 truncate tracking-tighter">
                          {formatDateLabel(form.returnDate).main}
                        </div>
                        <div className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-tight">
                          {formatDateLabel(form.returnDate).sub}
                        </div>
                        <button
                          type="button"
                          className="absolute top-4 right-4 text-muted-foreground/30 hover:text-destructive transition-colors z-20"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleChange("type", "O");
                          }}
                        >
                          <X className="w-5 h-5 bg-muted rounded-none p-1" />
                        </button>
                      </>
                    ) : (
                      <div className="text-sm  text-muted-foreground/40 leading-tight uppercase tracking-widest italic mt-2">
                        Select Return
                      </div>
                    )}
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto p-0 border-2 rounded-none shadow-2xl"
                  align="start"
                  side="bottom"
                  sideOffset={0}
                >
                  <Calendar
                    mode="single"
                    selected={new Date(form.returnDate)}
                    onSelect={(date) => {
                      if (date) {
                        handleChange("returnDate", format(date, "yyyy-MM-dd"));
                        if (form.type === "O") handleChange("type", "R");
                      }
                    }}
                    initialFocus
                    className="rounded-none capitalize"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* TRAVELLERS SECTION */}
            <div className="flex-1 relative border-r-0 md:border-r-0">
              <TravellersSelector form={form} handleChange={handleChange} />
            </div>
          </div>

          {/* Special Fares Row */}
          <div className="flex gap-3 mb-12 overflow-x-auto pb-4 custom-scrollbar">
            <div className="flex flex-nowrap gap-3">
              {specialFares.map((fare) => (
                <Button
                  variant="outline"
                  key={fare.id}
                  onClick={() => handleFareChange(fare.id)}
                  className={cn(
                    "h-auto flex flex-col items-start p-4 border-2 transition-all duration-300 text-left min-w-35 rounded-none",
                    selectedSpecialFares.id === fare.id
                      ? "bg-primary border-primary hover:bg-primary/90"
                      : "bg-background border-muted hover:border-primary/50 hover:bg-muted/30",
                  )}
                >
                  <div
                    className={cn(
                      "text-sm  uppercase tracking-tight mb-1",
                      selectedSpecialFares.id === fare.id
                        ? "text-primary-foreground"
                        : "text-foreground",
                    )}
                  >
                    {fare.title}
                  </div>
                  <div
                    className={cn(
                      "text-sm font-bold leading-tight uppercase tracking-wider",
                      selectedSpecialFares.id === fare.id
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground",
                    )}
                  >
                    {fare.desc}
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* Search Button */}
          <div className="flex items-center justify-center">
            <Button
              variant="default"
              onClick={handleSearch}
              disabled={loading}
              className="px-6 py-6 md:px-8 md:py-8 rounded-none border-0 w-full md:w-auto"
            >
              {loading ? (
                <span className="text-2xl lg:text-4xl flex gap-4 md:gap-6 items-center justify-center tracking-[0.2em] px-4 md:px-10">
                  <Loader2 className="w-8 h-8 lg:h-16 lg:w-16 animate-spin" />
                  SEARCH
                </span>
              ) : (
                <span className="text-2xl lg:text-4xl flex gap-4 md:gap-6 items-center justify-center tracking-[0.2em] px-4 md:px-10">
                  <SearchIcon className="h-8 w-8 lg:h-16 lg:w-16 stroke-3" />
                  SEARCH
                </span>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {error && (
        <p className="text-destructive text-xs  mt-16 text-center uppercase tracking-widest">
          {error}
        </p>
      )}
    </div>
  );
}
