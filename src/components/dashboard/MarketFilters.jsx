import React from "react";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export default function MarketFilters({ activeFilter, setActiveFilter }) {
  const filters = [
    { label: "Favorites", value: "favorites", icon: Star },
    { label: "All", value: "all" },
    { label: "Futures", value: "futures" },
    { label: "Spot", value: "spot" },
    { label: "Margin", value: "margin" },
    { label: "New Listings", value: "new_listings" }
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={activeFilter === filter.value ? "default" : "ghost"}
          onClick={() => setActiveFilter(filter.value)}
          className={`
            rounded-full px-4 py-2 text-sm whitespace-nowrap
            ${activeFilter === filter.value
              ? 'bg-white text-black hover:bg-gray-200'
              : 'bg-transparent text-gray-400 hover:text-white hover:bg-[#1a1b23]'
            }
          `}
        >
          {filter.icon && <filter.icon className="w-4 h-4 mr-2" />}
          {filter.label}
        </Button>
      ))}
    </div>
  );
}