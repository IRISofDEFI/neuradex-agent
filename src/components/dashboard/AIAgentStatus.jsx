import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Zap, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function AIAgentStatus({ activeStrategies, mode }) {
  const status = activeStrategies > 0 ? "active" : "idle";
  
  return (
    <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 border-gray-800 backdrop-blur-xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-400" />
            AI Agent Status
          </CardTitle>
          <Badge 
            className={`
              ${status === 'active' 
                ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
              } border
            `}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className={`w-2 h-2 rounded-full mr-2 ${
                status === 'active' ? 'bg-green-400' : 'bg-gray-400'
              }`}
            />
            {status === 'active' ? 'Active' : 'Idle'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="font-medium text-white">Strategies Running</p>
                <p className="text-sm text-gray-400">{activeStrategies} active</p>
              </div>
            </div>
            <div className="text-2xl font-bold text-purple-400">{activeStrategies}</div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="font-medium text-white">Trading Mode</p>
                <p className="text-sm text-gray-400">Currently {mode}</p>
              </div>
            </div>
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 border capitalize">
              {mode}
            </Badge>
          </div>

          {status === 'active' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20"
            >
              <p className="text-sm text-green-400 flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                >
                  <Brain className="w-4 h-4" />
                </motion.div>
                AI is actively monitoring markets and executing strategies
              </p>
            </motion.div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}