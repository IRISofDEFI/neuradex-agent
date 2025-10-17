import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Activity, Brain, Wallet } from "lucide-react";

export default function QuickStats({ portfolio, trades, strategies }) {
  const totalValue = portfolio.reduce((sum, asset) => sum + (asset.total_value || 0), 0);
  const activeStrategies = strategies.filter(s => s.is_active).length;

  const stats = [
    { label: "Portfolio Value", value: `$${totalValue.toFixed(2)}`, icon: Wallet, color: "purple" },
    { label: "Active Strategies", value: activeStrategies, icon: Brain, color: "blue" },
    { label: "Total Trades", value: trades.length, icon: Activity, color: "green" },
    { label: "24h Volume", value: "$1.2M", icon: TrendingUp, color: "orange" }
  ];

  const colorClasses = {
    purple: "bg-[#2d2e3a] border-purple-500/30 text-purple-400",
    blue: "bg-[#1e2a3a] border-blue-500/30 text-blue-400",
    green: "bg-[#1e2f2a] border-green-500/30 text-green-400",
    orange: "bg-[#2f2a1e] border-orange-500/30 text-orange-400"
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`p-4 rounded-xl ${colorClasses[stat.color]} border`}
        >
          <div className="flex items-center gap-3">
            <stat.icon className="w-5 h-5" />
            <div>
              <p className="text-xs text-gray-400">{stat.label}</p>
              <p className="text-xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}