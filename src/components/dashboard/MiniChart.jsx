import React from "react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

export default function MiniChart({ data, trend }) {
  const chartData = data.map((value, index) => ({ value, index }));
  const color = trend === "up" ? "#10b981" : "#ef4444";

  return (
    <ResponsiveContainer width={80} height={30}>
      <LineChart data={chartData}>
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke={color} 
          strokeWidth={1.5}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}