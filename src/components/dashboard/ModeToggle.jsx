import React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlayCircle, Zap } from "lucide-react";

export default function ModeToggle({ mode, setMode }) {
  return (
    <Tabs value={mode} onValueChange={setMode} className="w-fit">
      <TabsList className="bg-gray-800/50 border border-gray-700">
        <TabsTrigger 
          value="demo"
          className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400 flex items-center gap-2"
        >
          <PlayCircle className="w-4 h-4" />
          Demo Mode
        </TabsTrigger>
        <TabsTrigger 
          value="real"
          className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400 flex items-center gap-2"
        >
          <Zap className="w-4 h-4" />
          Real Mode
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}