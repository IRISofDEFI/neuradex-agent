import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings as SettingsIcon, Network, Moon, Sun, Key, Wallet } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Settings() {
  const [network, setNetwork] = useState("mainnet");
  const [theme, setTheme] = useState("dark");

  return (
    <div className="p-6 space-y-6 bg-[#0f1015] min-h-screen">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-purple-400" />
          Settings
        </h1>
        <p className="text-gray-400 mt-1">Configure your trading preferences</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
              <Network className="w-6 h-6 text-blue-400" />
              Network Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-gray-400">Select Network</Label>
              <Tabs value={network} onValueChange={setNetwork}>
                <TabsList className="grid w-full grid-cols-2 bg-[#0f1015]">
                  <TabsTrigger 
                    value="mainnet"
                    className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
                  >
                    Mainnet
                  </TabsTrigger>
                  <TabsTrigger 
                    value="testnet"
                    className="data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-400"
                  >
                    Testnet
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="p-4 rounded-xl bg-blue-500/20 border border-blue-500/50">
              <p className="text-sm text-gray-400 mb-2">Current Network</p>
              <p className="font-medium text-white">Somnia {network === 'mainnet' ? 'Mainnet' : 'Testnet'}</p>
              <p className="text-xs text-gray-400 mt-1">Chain ID: {network === 'mainnet' ? '5031' : '5032'}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
              {theme === 'dark' ? <Moon className="w-6 h-6 text-purple-400" /> : <Sun className="w-6 h-6 text-yellow-400" />}
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-gray-400">Theme</Label>
              <Tabs value={theme} onValueChange={setTheme}>
                <TabsList className="grid w-full grid-cols-2 bg-[#0f1015]">
                  <TabsTrigger 
                    value="dark"
                    className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400"
                  >
                    <Moon className="w-4 h-4 mr-2" />
                    Dark
                  </TabsTrigger>
                  <TabsTrigger 
                    value="light"
                    className="data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-400"
                  >
                    <Sun className="w-4 h-4 mr-2" />
                    Light
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="p-4 rounded-xl bg-purple-500/20 border border-purple-500/50">
              <p className="text-sm text-gray-400">
                Currently using <span className="text-white font-medium">{theme}</span> mode
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
              <Key className="w-6 h-6 text-green-400" />
              AI Provider API Keys
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="openai" className="text-gray-400">OpenAI API Key</Label>
              <Input
                id="openai"
                type="password"
                placeholder="sk-..."
                className="bg-[#0f1015] border-gray-700 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="grok" className="text-gray-400">Grok API Key</Label>
              <Input
                id="grok"
                type="password"
                placeholder="grok-..."
                className="bg-[#0f1015] border-gray-700 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gemini" className="text-gray-400">Gemini API Key</Label>
              <Input
                id="gemini"
                type="password"
                placeholder="AIza..."
                className="bg-[#0f1015] border-gray-700 text-white"
              />
            </div>

            <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
              Save API Keys
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1b23] border-gray-800">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
              <Wallet className="w-6 h-6 text-orange-400" />
              Wallet Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-orange-500/20 border border-orange-500/50">
              <p className="text-sm text-gray-400 mb-2">Connected Wallet</p>
              <p className="font-mono text-white text-sm">Not connected</p>
            </div>

            <Button 
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
            >
              <Wallet className="w-4 h-4 mr-2" />
              Connect Wallet
            </Button>

            <p className="text-xs text-gray-400 text-center">
              Connect your wallet to start trading on Somnia blockchain
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}