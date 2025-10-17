import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, TrendingUp, Play, Pause, Trash2, Clock, Target } from "lucide-react";
import { motion } from "framer-motion";

const aiModelColors = {
  "GPT-4": "from-green-500 to-emerald-500",
  "Grok": "from-purple-500 to-pink-500",
  "Gemini": "from-blue-500 to-cyan-500"
};

const riskColors = {
  low: "bg-green-500/20 text-green-400 border-green-500/50",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
  high: "bg-red-500/20 text-red-400 border-red-500/50"
};

export default function StrategyCard({ strategy, onToggle, onDelete, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="bg-[#1a1b23] border-gray-800 hover:border-gray-700 transition-all">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${aiModelColors[strategy.ai_model]} flex items-center justify-center`}>
                <Brain className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{strategy.name}</h3>
                <p className="text-sm text-gray-400">{strategy.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  <Badge className={`${riskColors[strategy.risk_level]} border capitalize`}>
                    {strategy.risk_level} risk
                  </Badge>
                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/50 border">
                    {strategy.ai_model}
                  </Badge>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50 border capitalize">
                    {strategy.mode}
                  </Badge>
                </div>
              </div>
            </div>
            
            {strategy.is_active && (
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-3 h-3 bg-green-400 rounded-full"
              />
            )}
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-3 rounded-lg bg-[#0f1015] border border-green-500/30">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-xs text-gray-400">ROI</span>
              </div>
              <p className="text-lg font-bold text-green-400">
                {strategy.roi_percentage ? `+${strategy.roi_percentage.toFixed(1)}%` : '-'}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#0f1015] border border-blue-500/30">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4 text-blue-400" />
                <span className="text-xs text-gray-400">Win Rate</span>
              </div>
              <p className="text-lg font-bold text-blue-400">
                {strategy.win_rate ? `${strategy.win_rate.toFixed(1)}%` : '-'}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#0f1015] border border-purple-500/30">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-gray-400">Trades</span>
              </div>
              <p className="text-lg font-bold text-purple-400">
                {strategy.total_trades || 0}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#0f1015] border border-orange-500/30">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-orange-400" />
                <span className="text-xs text-gray-400">Time</span>
              </div>
              <p className="text-sm font-medium text-orange-400">
                {strategy.timeframe || 'N/A'}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={onToggle}
              className={`flex-1 ${
                strategy.is_active
                  ? 'bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 border border-yellow-500/50'
                  : 'bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/50'
              }`}
            >
              {strategy.is_active ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Activate
                </>
              )}
            </Button>
            <Button
              onClick={onDelete}
              variant="outline"
              className="border-red-500/50 bg-red-500/10 hover:bg-red-500/20 text-red-400"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}