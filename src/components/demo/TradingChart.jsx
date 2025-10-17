import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp } from "lucide-react";

const mockData = [
  { time: "00:00", price: 1.20 },
  { time: "04:00", price: 1.22 },
  { time: "08:00", price: 1.25 },
  { time: "12:00", price: 1.23 },
  { time: "16:00", price: 1.28 },
  { time: "20:00", price: 1.27 },
  { time: "24:00", price: 1.30 },
];

export default function TradingChart() {
  return (
    <Card className="bg-[#1a1b23] border-gray-800">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-blue-400" />
          SOMI/STT Price Chart (Demo)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1b23",
                border: "1px solid #374151",
                borderRadius: "8px"
              }}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#8b5cf6" 
              strokeWidth={2}
              dot={{ fill: "#8b5cf6", r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}