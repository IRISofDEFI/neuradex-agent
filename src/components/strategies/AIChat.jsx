import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AIChat() {
  const [messages, setMessages] = useState([
    { type: "ai", text: "Hi! I'm your AI assistant. Ask me to generate a trading strategy!" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages([...messages, { type: "user", text: input }]);
    
    setTimeout(() => {
      setMessages(prev => [...prev, {
        type: "ai",
        text: "I've analyzed your request and can help create a custom strategy. Use the 'Create Strategy' button to get started with AI-powered trading!"
      }]);
    }, 1000);
    
    setInput("");
  };

  return (
    <Card className="bg-[#1a1b23] border-gray-800 h-fit sticky top-6">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-400" />
          AI Assistant
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="h-64 overflow-y-auto space-y-3 mb-4">
            <AnimatePresence>
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-lg ${
                    msg.type === "ai"
                      ? "bg-purple-500/20 border border-purple-500/30"
                      : "bg-blue-500/20 border border-blue-500/30 ml-auto"
                  }`}
                >
                  <p className="text-sm text-gray-200">{msg.text}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Ask AI to generate a strategy..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="bg-[#0f1015] border-gray-700 text-white"
            />
            <Button
              onClick={handleSend}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}