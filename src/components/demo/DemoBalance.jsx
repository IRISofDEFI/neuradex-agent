import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, TrendingUp } from "lucide-react";

export default function DemoBalance({ balance }) {
  return (
    <Card className="bg-[#1a1b23] border-purple-500/50">
      <CardHeader>
        <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
          <Wallet className="w-4 h-4" />
          Demo Balance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold text-white mb-2">
          ${balance.toFixed(2)}
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-green-400" />
          <span className="text-sm text-green-400">+0.00%</span>
          <span className="text-xs text-gray-400">($0.00)</span>
        </div>
        <p className="text-xs text-gray-400 mt-3">Virtual funds for practice</p>
      </CardContent>
    </Card>
  );
}