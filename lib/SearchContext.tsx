"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { properties, type Property } from "./data";

export type PriceRange = "any" | "500k-1m" | "1m-3m" | "3m-6m" | "6m-plus";

export type Filters = {
  tab: "Buy" | "Rent" | "Sell";
  city: string;
  priceRange: PriceRange;
  beds: number;
  baths: number;
  propType: string;
};

const defaultFilters: Filters = {
  tab: "Buy",
  city: "",
  priceRange: "any",
  beds: 0,
  baths: 0,
  propType: "any",
};

function inRange(price: number, range: PriceRange) {
  switch (range) {
    case "500k-1m":
      return price >= 500_000 && price <= 1_000_000;
    case "1m-3m":
      return price > 1_000_000 && price <= 3_000_000;
    case "3m-6m":
      return price > 3_000_000 && price <= 6_000_000;
    case "6m-plus":
      return price > 6_000_000;
    default:
      return true;
  }
}

const SearchFiltersContext = createContext<{
  filters: Filters;
  setFilters: (f: Filters) => void;
  results: Property[];
} | null>(null);

export function SearchFiltersProvider({
  children,
  initialProperties,
}: {
  children: React.ReactNode;
  initialProperties?: Property[];
}) {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const source = initialProperties ?? properties;

  const results = useMemo(() => {
    return source.filter((p) => {
      if (filters.city && !`${p.city} ${p.state}`.toLowerCase().includes(filters.city.toLowerCase())) return false;
      if (!inRange(p.price, filters.priceRange)) return false;
      if (filters.beds && p.beds < filters.beds) return false;
      if (filters.baths && p.baths < filters.baths) return false;
      if (filters.propType !== "any" && p.type !== filters.propType) return false;
      return true;
    });
  }, [filters, source]);

  return (
    <SearchFiltersContext.Provider value={{ filters, setFilters, results }}>
      {children}
    </SearchFiltersContext.Provider>
  );
}

export function useSearchFilters() {
  const ctx = useContext(SearchFiltersContext);
  if (!ctx) throw new Error("useSearchFilters must be used within SearchFiltersProvider");
  return ctx;
}
