"use client";

import { useState } from "react";
import { 
  Filter, 
  RotateCcw, 
  ArrowUpDown, 
  Coins, 
  Layers, 
  Plane, 
  Search 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export type StopFilter = "any" | "0" | "1" | "2+";
export type SortOrder = "low" | "high";

const airlines = [
  { code: "6E", name: "IndiGo" },
  { code: "AI", name: "Air India" },
  { code: "UK", name: "Vistara" },
  { code: "SG", name: "SpiceJet" },
  { code: "QP", name: "Akasa Air" },
  { code: "IX", name: "Air India Express" },
];

const inforMessage =
  "We didn't have the necessary information about the aggregator API to implement filtering, and while client-side filtering could have been an option, we felt it wouldn't be ideal for performance and scalability, so we opted not to include the filtering logic";
export const SidebarFilters = () => {
  const [airlineSearch, setAirlineSearch] = useState("");

  const showDisclaimer = () => {
    toast.info(inforMessage, {
      position: "bottom-left"
    });
  };

  const filteredAirlines = airlines.filter(a => 
    a.name.toLowerCase().includes(airlineSearch.toLowerCase()) || 
    a.code.toLowerCase().includes(airlineSearch.toLowerCase())
  ).slice(0, 10);

  return (
    <div className="w-full bg-card border border-border flex flex-col overflow-hidden h-fit pb-8 shadow-sm">
      {/* Header */}
      <div className="px-6 py-5 border-b border-border bg-muted/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary/10 flex items-center justify-center">
            <Filter className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground leading-none mb-1">Filter Results</h2>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Static View</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-9 w-9 text-muted-foreground"
          onClick={showDisclaimer}
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      <div className="px-6 py-8 space-y-12">
        {/* Sort */}
        <div className="space-y-4">
          <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-2 px-1">
            <ArrowUpDown className="w-3.5 h-3.5" />
            Sort By Price
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="default" 
              className="py-6 text-[10px] font-bold uppercase tracking-widest bg-primary text-primary-foreground"
              onClick={showDisclaimer}
            >
              Lowest Price
            </Button>
            <Button 
              variant="outline" 
              className="py-6 text-[10px] font-bold uppercase tracking-widest border-border text-muted-foreground hover:bg-accent/10"
              onClick={showDisclaimer}
            >
              Highest Price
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
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">Maximum Limit</p>
            <p className="text-3xl font-black text-foreground tracking-tighter">₹250,000</p>
          </div>
          <div className="px-1 pt-2">
            <input
              type="range"
              min={3000}
              max={250000}
              defaultValue={250000}
              className="w-full h-1.5 appearance-none bg-muted cursor-pointer accent-primary transition-all"
              onChange={showDisclaimer}
            />
            <div className="flex justify-between mt-3 px-1">
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">Low Range</span>
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">High Range</span>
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
            {["Any", "Non-stop", "1 Stop", "2+ Stops"].map((label, idx) => (
              <Button
                key={label}
                variant={idx === 0 ? "default" : "outline"}
                onClick={showDisclaimer}
                className={cn(
                  "px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest border transition-all",
                  idx === 0 ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground"
                )}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        {/* Airlines List */}
        <div className="space-y-4">
          <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground px-1">
            <Plane className="w-3.5 h-3.5" />
            Preferred Airlines
          </label>
          
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input 
              type="text"
              placeholder="Search airlines..."
              value={airlineSearch}
              onChange={(e) => {
                setAirlineSearch(e.target.value);
                if (e.target.value.length === 1) showDisclaimer();
              }}
              className="w-full pl-11 pr-4 py-3 text-[11px] font-medium bg-muted/50 border border-border focus:ring-1 focus:ring-primary h-10"
            />
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {filteredAirlines.map((airline) => (
              <div
                key={airline.code}
                onClick={showDisclaimer}
                className="flex items-center justify-between p-4 border border-transparent hover:bg-muted/50 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-5 h-5 border-2 border-muted-foreground/30 flex items-center justify-center transition-all">
                    {/* Checkmark could go here if selected */}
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
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
