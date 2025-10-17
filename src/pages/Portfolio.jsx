import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import ModeToggle from "../components/dashboard/ModeToggle";
import PortfolioTable from "../components/portfolio/PortfolioTable";
import PerformanceChart from "../components/portfolio/PerformanceChart";

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

export default function Portfolio() {
  const [mode, setMode] = useState("demo");

  const { data: portfolio } = useQuery({
    queryKey: ['portfolio', mode],
    queryFn: () => base44.entities.Portfolio.filter({ mode }),
    initialData: [],
  });

  const totalValue = portfolio.reduce((sum, asset) => sum + (asset.total_value || 0), 0);
  const totalProfitLoss = portfolio.reduce((sum, asset) => sum + (asset.profit_loss || 0), 0);
  const profitLossPercentage = totalValue > 0 ? ((totalProfitLoss / totalValue) * 100).toFixed(2) : 0;

  const chartData = portfolio.map(asset => ({
    name: asset.asset,
    value: asset.total_value || 0
  }));

  return (
    <div className="p-6 space-y-6 bg-[#0f1015] min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Wallet className="w-8 h-8 text-green-400" />
            Portfolio
          </h1>
          <p className="text-gray-400 mt-1">Track your assets and performance</p>
        </div>
        <ModeToggle mode={mode} setMode={setMode} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-[#1a1b23] border-purple-500/50">
          <CardHeader>
            <CardTitle className="text-sm text-gray-400">Total Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">${totalValue.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader>
            <CardTitle className="text-sm text-gray-400">Total Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{portfolio.length}</div>
          </CardContent>
        </Card>

        <Card className={`bg-[#1a1b23] ${totalProfitLoss >= 0 ? 'border-green-500/50' : 'border-red-500/50'}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-400">Total P/L</CardTitle>
            {totalProfitLoss >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-400" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-400" />
            )}
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${totalProfitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalProfitLoss >= 0 ? '+' : ''}${totalProfitLoss.toFixed(2)}
            </div>
            <p className={`text-sm mt-1 ${totalProfitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalProfitLoss >= 0 ? '+' : ''}{profitLossPercentage}%
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white">Asset Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            {portfolio.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1b23",
                      border: "1px solid #374151",
                      borderRadius: "8px"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center">
                <p className="text-gray-400">No assets in portfolio</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <PerformanceChart mode={mode} />
        </div>
      </div>

      <PortfolioTable portfolio={portfolio} />
    </div>
  );
}