import React from "react";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Star, MoreVertical, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import MiniChart from "./MiniChart";

export default function MarketsTable({ filter, searchQuery }) {
  const markets = [
    { 
      rank: 1, 
      name: "Tether", 
      pair: "USDT", 
      price: 1.00, 
      change24h: 0.22, 
      volume24h: 218533780, 
      turnover: 5763203118,
      chartData: [1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00],
      trend: "up"
    },
    { 
      rank: 2, 
      name: "Bitcoin", 
      pair: "BTC", 
      price: 26735.59, 
      change24h: -5.12, 
      volume24h: 23621421545, 
      turnover: 2487902497,
      chartData: [28000, 27500, 27000, 26800, 26735, 26700, 26735],
      trend: "down"
    },
    { 
      rank: 3, 
      name: "SushiSwap", 
      pair: "SUSHI", 
      price: 0.8802, 
      change24h: 0.6, 
      volume24h: 8050630845, 
      turnover: 236620186,
      chartData: [0.87, 0.875, 0.88, 0.878, 0.88, 0.881, 0.8802],
      trend: "up"
    },
    { 
      rank: 4, 
      name: "Bitstamp", 
      pair: "BT", 
      price: 0.1802, 
      change24h: 0.8, 
      volume24h: 1050630844, 
      turnover: 236620186,
      chartData: [0.17, 0.175, 0.178, 0.179, 0.18, 0.181, 0.1802],
      trend: "up"
    },
    { 
      rank: 5, 
      name: "Gemini", 
      pair: "GUSD", 
      price: 0.909802, 
      change24h: 2.60, 
      volume24h: 4150560455, 
      turnover: 236620186,
      chartData: [0.88, 0.89, 0.90, 0.905, 0.908, 0.909, 0.909802],
      trend: "up"
    }
  ];

  const filteredMarkets = markets.filter(market => {
    if (searchQuery && !market.name.toLowerCase().includes(searchQuery.toLowerCase()) && !market.pair.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <Card className="bg-[#1a1b23] border-gray-800 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-800 hover:bg-transparent">
              <TableHead className="text-gray-400 font-semibold">#</TableHead>
              <TableHead className="text-gray-400 font-semibold">Trading pairs name</TableHead>
              <TableHead className="text-gray-400 font-semibold text-right">Last price</TableHead>
              <TableHead className="text-gray-400 font-semibold text-right">24h Turnover</TableHead>
              <TableHead className="text-gray-400 font-semibold text-right">24Volume</TableHead>
              <TableHead className="text-gray-400 font-semibold text-right">24h Change</TableHead>
              <TableHead className="text-gray-400 font-semibold text-center">Chart</TableHead>
              <TableHead className="text-gray-400 font-semibold text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMarkets.map((market, index) => (
              <motion.tr
                key={market.rank}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-gray-800 hover:bg-[#151621] transition-colors cursor-pointer"
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-gray-600 hover:text-yellow-400 cursor-pointer transition-colors" />
                    <span className="text-gray-400 font-medium">{market.rank}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#2d2e3a] flex items-center justify-center">
                      <span className="text-sm font-bold text-purple-400">{market.pair[0]}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-white">{market.name}</p>
                      <p className="text-xs text-gray-500">{market.pair}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <p className="font-semibold text-white">${market.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                </TableCell>
                <TableCell className="text-right">
                  <p className="text-gray-400">${(market.volume24h / 1000000).toFixed(2)}M</p>
                </TableCell>
                <TableCell className="text-right">
                  <p className="text-gray-400">${(market.turnover / 1000000).toFixed(2)}M</p>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    {market.change24h >= 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    )}
                    <span className={`font-semibold ${market.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {market.change24h >= 0 ? '+' : ''}{market.change24h.toFixed(2)}%
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex justify-center">
                    <MiniChart data={market.chartData} trend={market.trend} />
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white hover:bg-[#2d2e3a]">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}