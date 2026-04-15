import { useState, useEffect } from "react";
import { popularAirports } from "@/lib/data";
import { Airport } from "@/types";

//TODO: Change this to use dynamic backend URL from environment variable
const BACKEND_URL = 'http://localhost:5000/api/airports';

export function useAirportSearch(initialQuery = "") {
  const [query, setQuery] = useState(initialQuery);
  const [airportSuggestions, setAirportSuggestions] = useState<Airport[]>(popularAirports);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (query.length < 2) {
      setAirportSuggestions(popularAirports);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);

    const timer = setTimeout(async () => {
      try {
        console.log('backend-url: ', BACKEND_URL)
        const res = await fetch(
          `${BACKEND_URL}?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Search failed");
        const data = await res.json();
        setAirportSuggestions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return {
    query,
    setQuery,
    airportSuggestions,
    isLoading,
    isOpen,
    setIsOpen,
  };
}
