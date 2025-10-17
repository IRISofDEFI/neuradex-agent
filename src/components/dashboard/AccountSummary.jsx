import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

export default function AccountSummary({ balance, totalValue, profitLoss, mode }) {
  const isProfit = profitLoss >= 0;
  const profitPercentage = totalValue > 0 ? ((profitLoss / totalValue) * 100).toFixed(2) : 0;

  return (
    <Card className="bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-pink-500/10 border-purple-500/20 backdrop-blur-xl">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-400">Account Balance</CardTitle>
        <DollarSign className="w-4 h-4 text-purple-400" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-white mb-2">
          ${(balance + totalValue).toFixed(2)}
        </div>
        <div className="flex items-center gap-2">
          {isProfit ? (
            <TrendingUp className="w-4 h-4 text-green-400" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-400" />
          )}
          <span className={`text-sm font-medium ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
            {isProfit ? '+' : ''}{profitPercentage}%
          </span>
          <span className="text-xs text-gray-400">
            (${Math.abs(profitLoss).toFixed(2)})
          </span>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          {mode === "demo" ? "Demo funds" : "Live balance"}
        </p>
      </CardContent>
    </Card>
  );
}