import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, Square, RotateCcw, TrendingUp, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import TradingChart from "../components/demo/TradingChart";
import DemoControls from "../components/demo/DemoControls";
import DemoBalance from "../components/demo/DemoBalance";

export default function DemoTrading() {
  const [isRunning, setIsRunning] = useState(false);
  const [balance, setBalance] = useState(10000);
  const [trades, setTrades] = useState([]);

  const handleStart = () => {
    setIsRunning(true);
    setTimeout(() => {
      setTrades([...trades, {
        time: new Date().toLocaleTimeString(),
        action: "BUY",
        pair: "SOMI/STT",
        amount: 100,
        price: 1.25
      }]);
    }, 2000);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setBalance(10000);
    setTrades([]);
    setIsRunning(false);
  };

  return (
    <div className="p-6 space-y-6 bg-[#0f1015] min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <PlayCircle className="w-8 h-8 text-purple-400" />
            Demo Trading
          </h1>
          <p className="text-gray-400 mt-1">Practice trading with virtual funds</p>
        </div>
        
        <div className="flex gap-3">
          {!isRunning ? (
            <Button 
              onClick={handleStart}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
            >
              <PlayCircle className="w-5 h-5 mr-2" />
              Start Demo
            </Button>
          ) : (
            <Button 
              onClick={handleStop}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
            >
              <Square className="w-5 h-5 mr-2" />
              Stop
            </Button>
          )}
          <Button 
            onClick={handleReset}
            variant="outline"
            className="border-gray-700 bg-[#1a1b23] hover:bg-gray-800 text-white"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {isRunning && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-purple-500/20 border border-purple-500/50"
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-3 h-3 bg-purple-400 rounded-full"
            />
            <p className="text-purple-400 font-medium">
              AI is actively monitoring demo markets and executing simulated trades...
            </p>
          </div>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <TradingChart />
          <DemoControls isRunning={isRunning} />
        </div>

        <div className="space-y-6">
          <DemoBalance balance={balance} />
          
          <Card className="bg-[#1a1b23] border-gray-800">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-white">Recent Demo Trades</CardTitle>
            </CardHeader>
            <CardContent>
              {trades.length > 0 ? (
                <div className="space-y-3">
                  {trades.map((trade, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-3 rounded-lg bg-green-500/20 border border-green-500/50"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <Badge className="bg-green-500/30 text-green-400 border-green-500/50 border">
                          {trade.action}
                        </Badge>
                        <span className="text-xs text-gray-400">{trade.time}</span>
                      </div>
                      <p className="text-sm text-white">
                        {trade.pair}: {trade.amount} @ ${trade.price}
                      </p>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <AlertCircle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400">No trades yet</p>
                  <p className="text-sm text-gray-500">Start demo to see trades</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}