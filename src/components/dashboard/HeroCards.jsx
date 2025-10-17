import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, TrendingUp, Sparkles, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function HeroCards({ strategies }) {
  const topGainers = [
    { rank: 1, name: "GPS", symbol: "GPS", price: 0.032641, change: 29.49, icon: "🔷" },
    { rank: 2, name: "SPEC", symbol: "SPEC", price: 0.6431, change: 26.00, icon: "⚡" },
    { rank: 1, name: "DEFI", symbol: "DEFI", price: 0.002661, change: 30.42, icon: "🔥" }
  ];

  const newListings = [
    { rank: 2, name: "H Perpetual", symbol: "H Perpetual", price: 0.032641, change: 49.69, icon: "🧠" },
    { rank: 2, name: "AURA Perpe...", symbol: "AURA", price: 0.032641, change: 26.49, icon: "🔗" },
    { rank: 3, name: "SYRUP", symbol: "SYRUP", price: 0.6431, change: 28.00, icon: "🍯" }
  ];

  const defiData = [
    { rank: 1, name: "DEFI", symbol: "DEFI", price: 0.002661, change: 30.42, icon: "🔥" },
    { rank: 2, name: "GPS", symbol: "GPS", price: 0.032641, change: 26.49, icon: "🔷" },
    { rank: 3, name: "SYRUP", symbol: "SYRUP", price: 0.6431, change: 27.00, icon: "🍯" }
  ];

  const CardItem = ({ item, index }) => (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center justify-between py-3 px-3 hover:bg-[#1a1b23] rounded-lg transition-colors cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <span className="text-gray-400 font-medium w-6">{item.rank}</span>
        <div className="w-8 h-8 rounded-full bg-[#1a1b23] flex items-center justify-center text-lg">
          {item.icon}
        </div>
        <div>
          <p className="font-medium text-white text-sm">{item.name}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium text-white text-sm mb-0.5">
          {item.price.toFixed(6)}
        </p>
        <div className="flex items-center gap-1 justify-end">
          <span className="text-xs font-medium text-green-400">
            +{item.change.toFixed(2)}%
          </span>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* DeFi Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0 }}
      >
        <Card className="bg-[#1a1b23] border-gray-800 overflow-hidden h-full">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <CardTitle className="text-lg font-bold text-white">DeFi</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-1">
            {defiData.map((item, idx) => (
              <CardItem key={idx} item={item} index={idx} />
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Top Gainers Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-[#1a1b23] border-gray-800 overflow-hidden h-full">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <CardTitle className="text-lg font-bold text-white">Top Gainers</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-1">
            {topGainers.map((item, idx) => (
              <CardItem key={idx} item={item} index={idx} />
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* New Listings Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-[#1a1b23] border-gray-800 overflow-hidden h-full">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <CardTitle className="text-lg font-bold text-white">New Listings</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-1">
            {newListings.map((item, idx) => (
              <CardItem key={idx} item={item} index={idx} />
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}