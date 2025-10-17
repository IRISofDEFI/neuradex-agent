
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Zap, 
  Brain, 
  Shield, 
  TrendingUp, 
  Sparkles,
  ChevronRight,
  Github,
  Twitter,
  MessageCircle,
  FileText,
  Lock,
  Wallet,
  BarChart3,
  Cpu,
  ArrowRight
} from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0 opacity-60"
        style={{
          backgroundImage: 'url(https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68ee8fe22f34796ff67881bd/7b5364ef7_faded_gallery-OfdOEdGYiuk-unsplash.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="px-6 py-6 border-b border-gray-800/50 backdrop-blur-xl bg-black/40">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div 
                className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center"
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <Zap className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="font-bold text-2xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  NeuraDex
                </h1>
                <p className="text-xs text-gray-400">AI DeFi Trading</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6 text-sm">
              <Link to={createPageUrl("Dashboard")} className="text-gray-300 hover:text-white transition-colors">
                Markets
              </Link>
              <Link to={createPageUrl("Strategies")} className="text-gray-300 hover:text-white transition-colors">
                AI Strategies
              </Link>
              <Link to={createPageUrl("Portfolio")} className="text-gray-300 hover:text-white transition-colors">
                Portfolio
              </Link>
              <Link to={createPageUrl("Leaderboard")} className="text-gray-300 hover:text-white transition-colors">
                Leaderboard
              </Link>
            </div>
            
            <div className="flex items-center gap-3">
              <Link to={createPageUrl("DemoTrading")}>
                <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800">
                  Try Demo
                </Button>
              </Link>
              <Link to={createPageUrl("Dashboard")}>
                <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0">
                  Launch Dapp
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="px-6 py-20 md:py-32">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 mb-8 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-400 font-medium">Built on Somnia Blockchain</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Trade Smarter with
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  AI-Powered Intelligence
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
                Your AI DeFi companion that trades while you sleep. 
                Non-custodial, secure, and built for the future of decentralized finance.
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Link to={createPageUrl("Dashboard")}>
                  <Button size="lg" className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 px-8 py-6 text-lg">
                    <Zap className="w-5 h-5 mr-2" />
                    Launch Dapp
                  </Button>
                </Link>
                <Link to={createPageUrl("DemoTrading")}>
                  <Button size="lg" className="bg-[#1a1b23] border-2 border-gray-700 hover:border-purple-500 hover:bg-[#2a2b33] text-white px-8 py-6 text-lg transition-all">
                    Explore Demo
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
            >
              {[
                { label: "Total Volume", value: "$1.2B+" },
                { label: "Active Traders", value: "50K+" },
                { label: "AI Strategies", value: "10K+" },
                { label: "Success Rate", value: "89%" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </p>
                  <p className="text-gray-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="px-6 py-20 backdrop-blur-sm bg-black/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Why Choose{" "}
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  NeuraDex
                </span>
              </h2>
              <p className="text-xl text-gray-400">Powerful features for intelligent trading</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Brain,
                  title: "AI-Powered Strategies",
                  description: "Advanced AI models analyze markets and execute optimal trading strategies automatically",
                  gradient: "from-green-500 to-emerald-500"
                },
                {
                  icon: Lock,
                  title: "Non-Custodial Wallet",
                  description: "Full control of your assets. Your keys, your crypto, your rules",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  icon: BarChart3,
                  title: "Real + Demo Trading",
                  description: "Practice with virtual funds or trade live on Somnia mainnet",
                  gradient: "from-purple-500 to-pink-500"
                },
                {
                  icon: Shield,
                  title: "Secure & Fast",
                  description: "Built on Somnia blockchain for lightning-fast, secure transactions",
                  gradient: "from-orange-500 to-red-500"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl bg-[#1a1b23] border border-gray-800 hover:border-gray-700 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-20">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="p-12 rounded-3xl bg-[#1a1b23] border border-purple-500/30 text-center backdrop-blur-xl"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to revolutionize
                <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  your trading?
                </span>
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Join thousands of traders using AI to maximize their profits
              </p>
              <Link to={createPageUrl("Dashboard")}>
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 px-12 py-6 text-lg">
                  Get Started Now
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-12 border-t border-gray-800 backdrop-blur-sm bg-black/20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">NeuraDex</h3>
                  <p className="text-sm text-gray-400">© 2024 All rights reserved</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  <FileText className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
