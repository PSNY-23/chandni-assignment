import { Loader2, MapPin, Search, SearchIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Input } from "./ui/input";
import { Airport } from "@/types";

interface AirportSearchFieldProps {
  label: string;
  icon: React.ElementType;

  airportShortName: string;
  airportCountry: string;

  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  query: string;
  setQuery: (query: string) => void;
  results: any[];
  isLoading: boolean;
  onSelect: (airport: any) => void;
  placeholder: string;
  emptyMessage: string;
}

export const AirportSearchField = ({
  label,
  icon: Icon,
  airportShortName,
  airportCountry,
  isOpen,
  setIsOpen,
  query,
  setQuery,
  results,
  isLoading,
  onSelect,
  placeholder,
  emptyMessage,
}: AirportSearchFieldProps) => (
  <Popover open={isOpen} onOpenChange={setIsOpen}>
    <PopoverTrigger asChild>
      <div className="flex-1 p-4 md:p-6 lg:p-10 border-b lg:border-b-0 lg:border-r border-muted hover:bg-muted/50 transition-colors cursor-pointer relative group flex flex-col justify-center min-w-0">
        <div className="flex items-center gap-2 mb-3 text-primary uppercase tracking-[0.2em]  text-xs">
          <Icon className="w-6 h-6" />
          <span className=" font-bold">{label}</span>
        </div>
        <div className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 truncate">
          {airportShortName}
        </div>
        <div className="truncate text-md text-lg text-muted-foreground">
          {airportCountry}
        </div>
      </div>
    </PopoverTrigger>
    <PopoverContent className="w-[calc(100vw-2rem)] md:w-[400px] p-0 border-2 overflow-hidden shadow-lg">
      <div className="p-6 border-b-2 border-muted-foreground relative">
        <div className="relative">
          {isLoading ? (
            <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 text-primary animate-spin" />
          ) : (
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 text-primary" />
          )}

          <Input
            autoFocus
            placeholder={placeholder}
            className="pl-14 h-16 border-2 text-xl md:text-2xl focus-visible:ring-0 focus-visible:border-primary transition-all placeholder:text-muted-foreground"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
        {query.length < 2 && (
          <div className="px-6 py-4 bg-muted/5 border-b border-muted">
            <p className="text-sm  text-primary uppercase tracking-[0.3em]">
              Airports/cities
            </p>
          </div>
        )}
        {results.map((airport: Airport, idx: number) => (
          <div
            key={idx}
            onClick={() => onSelect(airport)}
            className="p-6 hover:bg-primary hover:text-white cursor-pointer group transition-all border-b border-muted last:border-0 flex items-center justify-between"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-muted group-hover:bg-white/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary group-hover:text-white" />
              </div>

              <div className="min-w-0 overflow-hidden">
                <p className=" text-xl uppercase tracking-tight line-clamp-1">
                  {airport.city || airport.state}, {airport.country}
                </p>
                <p className="text-sm font-bold text-muted-foreground group-hover:text-white/60 line-clamp-1">
                  {airport.name}
                </p>
              </div>
            </div>
            <div className="text-2xl group-hover:opacity-100 transition-opacity ml-4">
              {airport.iata}
            </div>
          </div>
        ))}
        {!isLoading && query.length >= 2 && results.length === 0 && (
          <div className="p-16 text-center">
            <SearchIcon className="w-12 h-12 text-muted/30 mx-auto mb-4" />
            <p className="text-xl  text-muted-foreground uppercase tracking-[0.2em]">
              {emptyMessage}
            </p>
          </div>
        )}
      </div>
    </PopoverContent>
  </Popover>
);
