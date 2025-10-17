import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Leaderboard() {
  const [filter, setFilter] = useState("all");

  const { data: strategies } = useQuery({
    queryKey: ['strategies'],
    queryFn: () => base44.entities.Strategy.list('-roi_percentage'),
    initialData: [],
  });

  const filteredStrategies = filter === "all" 
    ? strategies 
    : strategies.filter(s => s.mode === filter);

  const topStrategies = filteredStrategies.slice(0, 10);

  const getRankIcon = (index) => {
    switch(index) {
      case 0:
        return <Trophy className="w-6 h-6 text-yellow-400" />;
      case 1:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 2:
        return <Award className="w-6 h-6 text-orange-400" />;
      default:
        return <span className="text-xl font-bold text-gray-400">#{index + 1}</span>;
    }
  };

  return (
    <div className="p-6 space-y-6 bg-[#0f1015] min-h-screen">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Trophy className="w-8 h-8 text-yellow-400" />
          Leaderboard
        </h1>
        <p className="text-gray-400 mt-1">Top performing AI strategies</p>
      </div>

      <Tabs value={filter} onValueChange={setFilter} className="w-fit">
        <TabsList className="bg-[#1a1b23] border border-gray-700">
          <TabsTrigger value="all" className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400">
            All
          </TabsTrigger>
          <TabsTrigger value="demo" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400">
            Demo
          </TabsTrigger>
          <TabsTrigger value="real" className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400">
            Real
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="bg-[#1a1b23] border-gray-800">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-white">Top Strategies</CardTitle>
        </CardHeader>
        <CardContent>
          {topStrategies.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-400 w-16">Rank</TableHead>
                    <TableHead className="text-gray-400">Strategy Name</TableHead>
                    <TableHead className="text-gray-400">AI Model</TableHead>
                    <TableHead className="text-gray-400">ROI</TableHead>
                    <TableHead className="text-gray-400">Win Rate</TableHead>
                    <TableHead className="text-gray-400">Trades</TableHead>
                    <TableHead className="text-gray-400">Mode</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topStrategies.map((strategy, index) => (
                    <motion.tr
                      key={strategy.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-gray-800 hover:bg-[#0f1015] transition-colors"
                    >
                      <TableCell>
                        <div className="flex items-center justify-center">
                          {getRankIcon(index)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-white">{strategy.name}</p>
                          <p className="text-xs text-gray-400">{strategy.created_by}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/50 border">
                          {strategy.ai_model}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-400" />
                          <span className="font-bold text-green-400">
                            +{strategy.roi_percentage?.toFixed(1) || 0}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-400">
                        {strategy.win_rate?.toFixed(1) || 0}%
                      </TableCell>
                      <TableCell className="text-gray-400">
                        {strategy.total_trades || 0}
                      </TableCell>
                      <TableCell>
                        <Badge className={`${
                          strategy.mode === 'real'
                            ? 'bg-green-500/20 text-green-400 border-green-500/50'
                            : 'bg-blue-500/20 text-blue-400 border-blue-500/50'
                        } border capitalize`}>
                          {strategy.mode}
                        </Badge>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 mb-2">No strategies yet</p>
              <p className="text-sm text-gray-500">Create strategies to see them on the leaderboard</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}