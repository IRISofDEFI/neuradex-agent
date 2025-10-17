import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

import HeroCards from "../components/dashboard/HeroCards";
import MarketFilters from "../components/dashboard/MarketFilters";
import MarketsTable from "../components/dashboard/MarketsTable";
import QuickStats from "../components/dashboard/QuickStats";

export default function Dashboard() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: strategies } = useQuery({
    queryKey: ['strategies'],
    queryFn: () => base44.entities.Strategy.list('-roi_percentage'),
    initialData: [],
  });

  const { data: trades } = useQuery({
    queryKey: ['trades'],
    queryFn: () => base44.entities.Trade.list('-created_date', 10),
    initialData: [],
  });

  const { data: portfolio } = useQuery({
    queryKey: ['portfolio'],
    queryFn: () => base44.entities.Portfolio.list(),
    initialData: [],
  });

  return (
    <div className="min-h-screen bg-[#0f1015]">
      <div className="p-6 space-y-6">
        {/* Page Title */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Markets</h1>
          <p className="text-gray-400">AI-powered trading on Somnia Blockchain</p>
        </div>

        {/* Hero Cards */}
        <HeroCards strategies={strategies} />

        {/* Quick Stats Bar - Removed for cleaner Phemex-like design */}

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <MarketFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
          
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#1a1b23] border-gray-800 text-white"
            />
          </div>
        </div>

        {/* Markets Table */}
        <MarketsTable filter={activeFilter} searchQuery={searchQuery} />
      </div>
    </div>
  );
}