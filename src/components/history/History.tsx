import React from 'react';
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft, Clock, XCircle, Landmark, Smartphone, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const historyData = [
  { id: 'TX90827', type: 'P2P Exchange', asset: 'PayPal $250', amount: '$235.00', status: 'Completed', date: 'Jan 15, 2024 - 10:15', icon: <DollarSign className="text-blue-400" /> },
  { id: 'TX90828', type: 'Bank Transfer', asset: 'Barclays (UK)', amount: '$1,500.00', status: 'Pending', date: 'Jan 14, 2024 - 16:30', icon: <Landmark className="text-amber-500" /> },
  { id: 'TX90829', type: 'Cash App Sell', asset: '$Alex123', amount: '$100.00', status: 'Completed', date: 'Jan 14, 2024 - 12:45', icon: <Smartphone className="text-green-500" /> },
  { id: 'TX90821', type: 'Gift Card Sell', asset: 'Amazon $100', amount: '$85.00', status: 'Completed', date: 'Jan 12, 2024 - 14:20', icon: <ArrowDownLeft className="text-emerald-500" /> },
  { id: 'TX90822', type: 'Exchange', asset: 'BTC to USDT', amount: '0.052 BTC', status: 'Pending', date: 'Jan 12, 2024 - 13:45', icon: <Clock className="text-amber-500" /> },
  { id: 'TX90823', type: 'Withdrawal', asset: 'Bank Account', amount: '-$1,200.00', status: 'Completed', date: 'Jan 10, 2024 - 09:12', icon: <ArrowUpRight className="text-red-500" /> },
];

const History: React.FC = () => {
  return (
    <div className="py-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-bold text-white">Transaction History</h2>
          <p className="text-slate-400 text-sm">Keep track of all your asset movements</p>
        </div>
        <Button variant="outline" className="border-slate-800 text-slate-300 gap-2 h-11 rounded-xl">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <Input 
            placeholder="Search by TXID, asset..." 
            className="pl-10 bg-slate-900/50 border-slate-800 h-11 rounded-xl focus:ring-amber-500 text-white"
          />
        </div>
        <Button variant="outline" className="border-slate-800 text-slate-300 gap-2 h-11 px-6 rounded-xl">
          <Filter className="w-4 h-4" /> Filter
        </Button>
      </div>

      <Card className="bg-slate-900/50 border-slate-800 overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/80 text-slate-500 text-[11px] uppercase tracking-widest border-b border-slate-800">
                <th className="px-6 py-4 font-bold">Transaction</th>
                <th className="px-6 py-4 font-bold">TXID</th>
                <th className="px-6 py-4 font-bold">Amount</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Date</th>
                <th className="px-6 py-4 font-bold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {historyData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-slate-200 font-bold text-sm">{item.type}</p>
                        <p className="text-slate-500 text-xs">{item.asset}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-slate-400 font-mono text-xs bg-slate-800 px-2 py-1 rounded">
                      {item.id}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`font-bold text-sm ${item.amount.startsWith('-') ? 'text-red-400' : 'text-slate-100'}`}>
                      {item.amount}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <Badge className={cn(
                      "font-semibold px-2 py-0.5 rounded-full text-[10px]",
                      item.status === 'Completed' ? "bg-green-500/10 text-green-500 border-green-500/20" : 
                      item.status === 'Pending' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" : 
                      "bg-red-500/10 text-red-500 border-red-500/20"
                    )}>
                      {item.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-5 text-slate-500 text-xs">
                    {item.date}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <Button variant="ghost" size="sm" className="text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg">
                      Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default History;