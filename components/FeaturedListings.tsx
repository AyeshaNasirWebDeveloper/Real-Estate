"use client";

import { useSearchFilters } from "@/lib/SearchContext";
import PropertyCard from "./PropertyCard";

export default function FeaturedListings() {
  const { results, filters } = useSearchFilters();
  const isFiltered =
    filters.city || filters.priceRange !== "any" || filters.beds > 0 || filters.baths > 0 || filters.propType !== "any";

  return (
    <section id="properties" className="py-32 bg-ink">
      <div className="max-w-wrap mx-auto px-6 md:px-12">
        <div className="flex flex-wrap justify-between items-end gap-6 mb-14">
          <div>
            <div className="eyebrow mb-4">{isFiltered ? "Search Results" : "Featured Listings"}</div>
            <h2 className="font-serif text-[clamp(32px,4vw,54px)] text-bone max-w-xl">
              {isFiltered ? (
                <>
                  {results.length} {results.length === 1 ? "property matches" : "properties match"} your search.
                </>
              ) : (
                <>
                  A closer look at <em className="italic text-brass-bright font-normal">select</em> current listings.
                </>
              )}
            </h2>
          </div>
          <a
            href="#search"
            className="font-mono text-[12px] uppercase tracking-[0.08em] text-bone/60 hover:text-brass-bright border-b border-transparent hover:border-brass-bright transition-colors"
          >
            {isFiltered ? "Refine search →" : "View all listings →"}
          </a>
        </div>

        {results.length === 0 ? (
          <div className="border border-line py-20 text-center text-bone/60 font-mono text-[13px]">
            No listings match those filters yet — try widening your price range or bedrooms.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((p, i) => (
              <PropertyCard property={p} index={i} key={p.slug} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
