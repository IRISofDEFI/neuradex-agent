

import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  LayoutDashboard, 
  Brain, 
  PlayCircle, 
  Wallet, 
  Trophy,
  Settings,
  Menu,
  X,
  Zap,
  ArrowLeft,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { motion } from "framer-motion";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
  },
  {
    title: "AI Strategies",
    url: createPageUrl("Strategies"),
    icon: Brain,
  },
  {
    title: "Demo Trading",
    url: createPageUrl("DemoTrading"),
    icon: PlayCircle,
  },
  {
    title: "Portfolio",
    url: createPageUrl("Portfolio"),
    icon: Wallet,
  },
  {
    title: "Leaderboard",
    url: createPageUrl("Leaderboard"),
    icon: Trophy,
  },
  {
    title: "Settings",
    url: createPageUrl("Settings"),
    icon: Settings,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = currentPageName === "Landing";
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (isLanding) {
    return <div className="min-h-screen bg-[#0a0a0f]">{children}</div>;
  }

  const SidebarNav = () => (
    <nav className="flex-1 p-4">
      {navigationItems.map((item) => {
        const isActive = location.pathname === item.url;
        return (
          <Link key={item.title} to={item.url} onClick={() => setIsSidebarOpen(false)}>
            <motion.div 
              className={`
                relative group flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors duration-200
                ${isActive 
                  ? 'bg-[#2d2e3a] text-white border border-purple-500/50' 
                  : 'hover:bg-[#1a1b23] text-gray-400 hover:text-white'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-purple-400' : ''}`} />
              <span className="font-medium">{item.title}</span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute right-2 w-2 h-2 bg-purple-400 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.div>
          </Link>
        );
      })}

      <div className="mt-6 p-4 rounded-xl bg-[#1a1b23] border border-purple-500/30">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-semibold text-purple-400">AI Assistant</span>
        </div>
        <p className="text-xs text-gray-400 mb-3">
          Your trading companion is ready to help
        </p>
        <Button 
          size="sm" 
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0"
        >
          Chat Now
        </Button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen flex w-full bg-[#0f1015] text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#151621] border-r border-gray-800">
        <div className="border-b border-gray-800 p-6">
          <Link to={createPageUrl("Landing")} className="flex items-center gap-3 group">
            <motion.div 
              className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Zap className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h2 className="font-bold text-xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                NeuraDex
              </h2>
              <p className="text-xs text-gray-400">AI Trading Platform</p>
            </div>
          </Link>
        </div>
        
        <SidebarNav />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <SheetContent side="left" className="w-64 bg-[#151621] border-gray-800 p-0">
          <div className="border-b border-gray-800 p-6">
            <Link to={createPageUrl("Landing")} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  NeuraDex
                </h2>
                <p className="text-xs text-gray-400">AI Trading Platform</p>
              </div>
            </Link>
          </div>
          <SidebarNav />
        </SheetContent>
      </Sheet>

      <main className="flex-1 flex flex-col">
        <header className="bg-[#151621] border-b border-gray-800 px-6 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden hover:bg-[#1a1b23]">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
              </Sheet>

              {/* Back Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(-1)}
                className="hover:bg-[#1a1b23] text-gray-400 hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              
              <div>
                <h1 className="text-xl font-bold">{currentPageName}</h1>
                <p className="text-xs text-gray-400">Somnia Blockchain</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1a1b23] border border-yellow-500/30">
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-yellow-400">Testnet</span>
              </div>
              
              <Button 
                className="bg-[#5865F2] hover:bg-[#4752C4] text-white border-0"
              >
                <Wallet className="w-4 h-4 mr-2" />
                Connect Wallet
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

