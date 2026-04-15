"use client";

import { Users, ChevronDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { FlightSearchQuery } from "@/types";

interface TravellersSelectorProps {
  form: FlightSearchQuery;
  handleChange: (field: string, value: any) => void;
}

const travelclasses = ["Economy", "Premium Economy", "Business", "First Class"];

export const TravellersSelector = ({
  form,
  handleChange,
}: TravellersSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="h-full p-4 md:p-6 lg:p-8 hover:bg-muted/50 transition-colors cursor-pointer flex flex-col justify-center min-w-0">
          <div className="flex items-center gap-2 mb-2 text-primary uppercase tracking-[0.2em] text-sm font-bold">
            <Users className="w-4 h-4" />
            <span>Travellers</span>
            <ChevronDown className="w-3 h-3 ml-auto opacity-50" />
          </div>
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-2xl md:text-3xl font-bold text-foreground tracking-tighter">
              {parseInt(form.ADT) + parseInt(form.CHD) + parseInt(form.INF)}
            </span>
            <span className="text-xs md:text-sm text-foreground/60 uppercase tracking-widest font-bold">
              Passengers
            </span>
          </div>
          <div className="text-[10px] md:text-xs text-muted-foreground truncate uppercase tracking-[0.15em] font-medium">
            {form.className}
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent
        className="w-[95vw] md:w-[450px] lg:w-[500px] max-h-[85vh] overflow-y-auto p-4 md:p-6 border-2 rounded-none shadow-2xl custom-scrollbar"
        align="center"
        side="bottom"
        sideOffset={10}
        avoidCollisions={true}
      >
        <div className="space-y-6">
          {/* Adults */}
          <div className="space-y-3">
            <h4 className="text-xs tracking-widest font-bold text-foreground uppercase opacity-70">
              Adults (12y +)
            </h4>

            <div className="grid grid-cols-5 md:grid-cols-9 border-t border-l border-muted bg-muted/5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <Button
                  key={n}
                  type="button"
                  onClick={() => handleChange("ADT", n.toString())}
                  className={cn(
                    "py-2 md:py-3 text-sm transition-all border-r border-b border-muted rounded-none flex items-center justify-center",
                    form.ADT === n.toString()
                      ? "bg-primary text-muted"
                      : "bg-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                  )}
                >
                  {n}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {/* Children */}
            <div className="space-y-3">
              <h4 className="text-xs tracking-widest font-bold text-foreground uppercase opacity-70">
                Children (2y - 12y)
              </h4>

              <div className="grid grid-cols-7 border-t border-l border-muted bg-muted/5">
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <Button
                    key={n}
                    type="button"
                    onClick={() => handleChange("CHD", n.toString())}
                    className={cn(
                      "py-2 md:py-3 text-xs transition-all border-r border-b border-muted rounded-none flex items-center justify-center",
                      form.CHD === n.toString()
                        ? "bg-primary text-muted"
                        : "bg-transparent text-foreground hover:bg-muted/50 hover:text-foreground",
                    )}
                  >
                    {n}
                  </Button>
                ))}
              </div>
            </div>

            {/* Infants */}
            <div className="space-y-3">
              <h4 className="text-xs tracking-widest font-bold text-foreground uppercase opacity-70">
                Infants (below 2y)
              </h4>
              <div className="grid grid-cols-7 border-t border-l border-muted bg-muted/5">
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <Button
                    key={n}
                    type="button"
                    onClick={() => handleChange("INF", n.toString())}
                    className={cn(
                      "py-2 md:py-3 text-xs transition-all border-r border-b border-muted rounded-none flex items-center justify-center",
                      form.INF === n.toString()
                        ? "bg-primary text-muted font-bold"
                        : "bg-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                    )}
                  >
                    {n}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Class selection */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs tracking-widest font-bold text-foreground uppercase opacity-70">
              Travel Class
            </h4>
            <div className="grid grid-cols-2 md:flex border-l border-t border-muted bg-muted/5">
              {travelclasses.map((cls) => (
                <Button
                  key={cls}
                  type="button"
                  onClick={() => handleChange("className", cls)}
                  className={cn(
                    "flex-1 py-3 px-2 text-[10px] uppercase tracking-widest transition-all border-r border-b border-muted rounded-none font-bold",
                    form.className === cls
                      ? "bg-primary text-muted"
                      : "bg-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                  )}
                >
                  {cls}
                </Button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground italic text-right">*Travel Class can be modified later</p>
          </div>

          {/* Apply Action */}
          <div className="flex justify-end pt-4 border-t border-muted/30">
            <Button
              onClick={() => setIsOpen(false)}
              className="text-muted px-8 h-10 text-xs font-bold tracking-widest cursor-pointer uppercase rounded-none"
            >
              APPLY
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
