"use client";

import { useState, useCallback, useEffect } from "react";
import {
  Filter,
  RotateCcw,
  Coins,
  Layers,
  Plane,
  Search,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type StopFilter = "any" | "0" | "1" | "2+";
export type SortOrder = "low" | "high" | null;

export interface FlightFilters {
  sortOrder: SortOrder;
  maxBudget: number;
  stopFilter: StopFilter;
  selectedAirlines: string[];
}

const BUDGET_MIN = 3000;
const BUDGET_MAX = 250000;

interface SidebarFiltersProps {
  filters: FlightFilters;
  onFiltersChange: (filters: FlightFilters) => void;
  availableAirlines: { code: string; name: string }[];
}

export const getDefaultFilters = (): FlightFilters => ({
  sortOrder: null,
  maxBudget: BUDGET_MAX,
  stopFilter: "any",
  selectedAirlines: [],
});

export const SidebarFilters = ({
  filters,
  onFiltersChange,
  availableAirlines,
}: SidebarFiltersProps) => {
  const [airlineSearch, setAirlineSearch] = useState("");
  const [localBudget, setLocalBudget] = useState(filters.maxBudget);

  // Sync local budget when filters reset externally
  useEffect(() => {
    setLocalBudget(filters.maxBudget);
  }, [filters.maxBudget]);

  const updateFilter = useCallback(
    <K extends keyof FlightFilters>(key: K, value: FlightFilters[K]) => {
      onFiltersChange({ ...filters, [key]: value });
    },
    [filters, onFiltersChange]
  );

  const handleReset = () => {
    onFiltersChange(getDefaultFilters());
    setAirlineSearch("");
  };

  const toggleAirline = (code: string) => {
    const current = filters.selectedAirlines;
    const next = current.includes(code)
      ? current.filter((c) => c !== code)
      : [...current, code];
    updateFilter("selectedAirlines", next);
  };

  const filteredAirlines = availableAirlines
    .filter(
      (a) =>
        a.name.toLowerCase().includes(airlineSearch.toLowerCase()) ||
        a.code.toLowerCase().includes(airlineSearch.toLowerCase())
    )
    .slice(0, 10);

  const stopOptions: { label: string; value: StopFilter }[] = [
    { label: "Any", value: "any" },
    { label: "Non-stop", value: "0" },
    { label: "1 Stop", value: "1" },
    { label: "2+ Stops", value: "2+" },
  ];

  const activeFilterCount =
    (filters.sortOrder ? 1 : 0) +
    (filters.maxBudget < BUDGET_MAX ? 1 : 0) +
    (filters.stopFilter !== "any" ? 1 : 0) +
    (filters.selectedAirlines.length > 0 ? 1 : 0);

  return (
    <div className="w-full bg-card border border-border flex flex-col overflow-hidden h-fit pb-8 shadow-sm">
      {/* Header */}
      <div className="px-6 py-5 border-b border-border bg-muted/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary/10 flex items-center justify-center relative">
            <Filter className="w-4 h-4 text-primary" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[9px] font-bold flex items-center justify-center rounded-full">
                {activeFilterCount}
              </span>
            )}
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground leading-none mb-1">
              Filter Results
            </h2>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
              {activeFilterCount > 0
                ? `${activeFilterCount} filter${activeFilterCount > 1 ? "s" : ""} active`
                : "No filters applied"}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "h-9 w-9 transition-colors",
            activeFilterCount > 0
              ? "text-primary hover:text-primary/80"
              : "text-muted-foreground"
          )}
          onClick={handleReset}
          title="Reset all filters"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      <div className="px-6 py-8 space-y-12">
        {/* Sort */}
        <div className="space-y-4">
          <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-2 px-1">
            Sort By Price
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={filters.sortOrder === "low" ? "default" : "outline"}
              className={cn(
                "py-6 text-[10px] font-bold uppercase tracking-widest transition-all",
                filters.sortOrder === "low"
                  ? "bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:bg-accent/10"
              )}
              onClick={() =>
                updateFilter(
                  "sortOrder",
                  filters.sortOrder === "low" ? null : "low"
                )
              }
            >
              Low To High
            </Button>
            <Button
              variant={filters.sortOrder === "high" ? "default" : "outline"}
              className={cn(
                "py-6 text-[10px] font-bold uppercase tracking-widest transition-all",
                filters.sortOrder === "high"
                  ? "bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:bg-accent/10"
              )}
              onClick={() =>
                updateFilter(
                  "sortOrder",
                  filters.sortOrder === "high" ? null : "high"
                )
              }
            >
              High to Low
            </Button>
          </div>
        </div>

        {/* Budget */}
        <div className="space-y-6">
          <h1 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground px-1">
            <Coins className="w-3.5 h-3.5" />
            Set Your Budget
          </h1>
          <div className="bg-muted p-6 border border-border relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -mr-16 -mt-16 blur-2xl" />
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">
              Maximum Limit
            </p>
            <p className="text-3xl font-black text-foreground tracking-tighter">
              ₹{localBudget.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="px-1 pt-2">
            <input
              type="range"
              min={BUDGET_MIN}
              max={BUDGET_MAX}
              value={localBudget}
              className="w-full h-1.5 appearance-none bg-muted cursor-pointer accent-primary transition-all"
              onChange={(e) => setLocalBudget(Number(e.target.value))}
              onMouseUp={() => updateFilter("maxBudget", localBudget)}
              onTouchEnd={() => updateFilter("maxBudget", localBudget)}
            />
            <div className="flex justify-between mt-3 px-1">
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">
                ₹{BUDGET_MIN.toLocaleString("en-IN")}
              </span>
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">
                ₹{BUDGET_MAX.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Stops */}
        <div className="space-y-4">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground px-1">
            <Layers className="w-3.5 h-3.5" />
            Connection Types
          </p>
          <div className="flex flex-wrap gap-2">
            {stopOptions.map((opt) => (
              <Button
                key={opt.value}
                variant={
                  filters.stopFilter === opt.value ? "default" : "outline"
                }
                onClick={() => updateFilter("stopFilter", opt.value)}
                className={cn(
                  "px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest border transition-all",
                  filters.stopFilter === opt.value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground"
                )}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Airlines List */}
        <div className="space-y-4">
          <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground px-1">
            <Plane className="w-3.5 h-3.5" />
            Preferred Airlines
            {filters.selectedAirlines.length > 0 && (
              <span className="ml-auto text-primary">
                {filters.selectedAirlines.length} selected
              </span>
            )}
          </label>

          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search airlines..."
              value={airlineSearch}
              onChange={(e) => setAirlineSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 text-[11px] font-medium bg-muted/50 border border-border focus:ring-1 focus:ring-primary h-10"
            />
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {filteredAirlines.length === 0 && (
              <p className="text-xs text-muted-foreground text-center py-4">
                No airlines found
              </p>
            )}
            {filteredAirlines.map((airline) => {
              const isChecked = filters.selectedAirlines.includes(airline.code);
              return (
                <div
                  key={airline.code}
                  onClick={() => toggleAirline(airline.code)}
                  className={cn(
                    "flex items-center justify-between p-4 border transition-all cursor-pointer",
                    isChecked
                      ? "border-primary/30 bg-primary/5"
                      : "border-transparent hover:bg-muted/50"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "w-5 h-5 border-2 flex items-center justify-center transition-all",
                        isChecked
                          ? "border-primary bg-primary"
                          : "border-muted-foreground/30"
                      )}
                    >
                      {isChecked && (
                        <Check className="w-3 h-3 text-primary-foreground" />
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-md font-bold text-foreground leading-tight">
                        {airline.name}
                      </span>
                      <span className="text-xs text-muted-foreground font-bold tracking-widest uppercase">
                        {airline.code}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
