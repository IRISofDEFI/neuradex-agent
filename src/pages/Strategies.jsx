import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, Plus, TrendingUp, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import StrategyCard from "../components/strategies/StrategyCard";
import CreateStrategyModal from "../components/strategies/CreateStrategyModal";
import AIChat from "../components/strategies/AIChat";

export default function Strategies() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const queryClient = useQueryClient();

  const { data: strategies, isLoading } = useQuery({
    queryKey: ['strategies'],
    queryFn: () => base44.entities.Strategy.list('-created_date'),
    initialData: [],
  });

  const deleteStrategy = useMutation({
    mutationFn: (id) => base44.entities.Strategy.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['strategies'] });
    },
  });

  const toggleStrategy = useMutation({
    mutationFn: ({ id, isActive }) => 
      base44.entities.Strategy.update(id, { is_active: !isActive }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['strategies'] });
    },
  });

  return (
    <div className="p-6 space-y-6 bg-[#0f1015] min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Brain className="w-8 h-8 text-purple-400" />
            AI Strategies
          </h1>
          <p className="text-gray-400 mt-1">Create and manage your AI-powered trading strategies</p>
        </div>
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Strategy
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-400">Total Strategies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{strategies.length}</div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-400">Active Now</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-400">
              {strategies.filter(s => s.is_active).length}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-400">Avg ROI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-400">
              {strategies.length > 0
                ? (strategies.reduce((sum, s) => sum + (s.roi_percentage || 0), 0) / strategies.length).toFixed(1)
                : 0}%
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Strategies Grid */}
        <div className="lg:col-span-2">
          <AnimatePresence>
            {strategies.length > 0 ? (
              <div className="grid gap-6">
                {strategies.map((strategy, index) => (
                  <StrategyCard
                    key={strategy.id}
                    strategy={strategy}
                    onToggle={() => toggleStrategy.mutate({ 
                      id: strategy.id, 
                      isActive: strategy.is_active 
                    })}
                    onDelete={() => deleteStrategy.mutate(strategy.id)}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <Brain className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No strategies yet</h3>
                <p className="text-gray-400 mb-6">Create your first AI-powered trading strategy</p>
                <Button 
                  onClick={() => setShowCreateModal(true)}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create Strategy
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* AI Chat Assistant */}
        <div>
          <AIChat />
        </div>
      </div>

      <CreateStrategyModal 
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </div>
  );
}