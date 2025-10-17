import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function PortfolioTable({ portfolio }) {
  return (
    <Card className="bg-[#1a1b23] border-gray-800">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white">Holdings</CardTitle>
      </CardHeader>
      <CardContent>
        {portfolio.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-gray-800">
                  <TableHead className="text-gray-400">Asset</TableHead>
                  <TableHead className="text-gray-400">Amount</TableHead>
                  <TableHead className="text-gray-400">Avg Buy Price</TableHead>
                  <TableHead className="text-gray-400">Current Price</TableHead>
                  <TableHead className="text-gray-400">Total Value</TableHead>
                  <TableHead className="text-gray-400">P/L</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {portfolio.map((asset) => {
                  const isProfit = (asset.profit_loss || 0) >= 0;
                  return (
                    <TableRow key={asset.id} className="border-gray-800">
                      <TableCell className="font-medium text-white">{asset.asset}</TableCell>
                      <TableCell className="text-gray-400">{asset.amount}</TableCell>
                      <TableCell className="text-gray-400">${asset.avg_buy_price?.toFixed(2)}</TableCell>
                      <TableCell className="text-gray-400">${asset.current_price?.toFixed(2)}</TableCell>
                      <TableCell className="text-white font-medium">${asset.total_value?.toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {isProfit ? (
                            <TrendingUp className="w-4 h-4 text-green-400" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-400" />
                          )}
                          <span className={`font-medium ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
                            {isProfit ? '+' : ''}${asset.profit_loss?.toFixed(2)}
                          </span>
                          <Badge 
                            className={`${
                              isProfit 
                                ? 'bg-green-500/20 text-green-400 border-green-500/50' 
                                : 'bg-red-500/20 text-red-400 border-red-500/50'
                            } border`}
                          >
                            {isProfit ? '+' : ''}{asset.profit_loss_percentage?.toFixed(2)}%
                          </Badge>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-2">No assets in portfolio</p>
            <p className="text-sm text-gray-500">Start trading to build your portfolio</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}