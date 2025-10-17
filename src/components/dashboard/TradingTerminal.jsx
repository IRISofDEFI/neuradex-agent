import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";

export default function TradingTerminal({ mode }) {
  const [pair, setPair] = useState("SOMI/STT");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("buy");
  const queryClient = useQueryClient();

  const mockPrice = 1.25;

  const executeTrade = useMutation({
    mutationFn: (tradeData) => base44.entities.Trade.create(tradeData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trades'] });
      setAmount("");
    },
  });

  const handleTrade = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    const tradeData = {
      pair,
      type,
      amount: parseFloat(amount),
      price: mockPrice,
      total_value: parseFloat(amount) * mockPrice,
      mode,
      status: "completed"
    };

    executeTrade.mutate(tradeData);
  };

  return (
    <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 border-gray-800 backdrop-blur-xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-400" />
            Trading Terminal
          </CardTitle>
          <Select value={pair} onValueChange={setPair}>
            <SelectTrigger className="w-32 bg-gray-800/50 border-gray-700 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-700">
              <SelectItem value="SOMI/STT">SOMI/STT</SelectItem>
              <SelectItem value="SOMI/USDT">SOMI/USDT</SelectItem>
              <SelectItem value="ETH/SOMI">ETH/SOMI</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Display */}
        <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Current Price</p>
              <p className="text-3xl font-bold text-white">${mockPrice}</p>
            </div>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/30"
            >
              <ArrowUpRight className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-green-400">+2.4%</span>
            </motion.div>
          </div>
        </div>

        {/* Buy/Sell Tabs */}
        <Tabs value={type} onValueChange={setType} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gray-800/50">
            <TabsTrigger 
              value="buy"
              className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
            >
              Buy
            </TabsTrigger>
            <TabsTrigger 
              value="sell"
              className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400"
            >
              Sell
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Amount Input */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Amount</label>
          <Input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-gray-800/50 border-gray-700 text-white text-lg"
          />
          <p className="text-xs text-gray-400">
            Total: ${amount ? (parseFloat(amount) * mockPrice).toFixed(2) : "0.00"}
          </p>
        </div>

        {/* Execute Button */}
        <Button
          onClick={handleTrade}
          disabled={!amount || executeTrade.isPending}
          className={`w-full py-6 text-lg font-semibold ${
            type === 'buy'
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
              : 'bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600'
          }`}
        >
          {executeTrade.isPending ? 'Executing...' : `${type === 'buy' ? 'Buy' : 'Sell'} ${pair.split('/')[0]}`}
        </Button>

        {mode === 'demo' && (
          <p className="text-xs text-center text-yellow-400 flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
            Trading with demo funds
          </p>
        )}
      </CardContent>
    </Card>
  );
}