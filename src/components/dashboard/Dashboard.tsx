import React from 'react';
import { TrendingUp, Wallet, ShieldCheck, Send, Landmark } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

const data = [
  { name: 'Mon', price: 42000 },
  { name: 'Tue', price: 43500 },
  { name: 'Wed', price: 41800 },
  { name: 'Thu', price: 45000 },
  { name: 'Fri', price: 46200 },
  { name: 'Sat', price: 45800 },
  { name: 'Sun', price: 48500 },
];

const recentTransactions = [
  { id: 1, type: 'P2P Exchange', asset: 'PayPal $250', amount: '+ $235.00', status: 'Completed', date: '2 mins ago', icon: <Send className="w-4 h-4 text-blue-500" /> },
  { id: 3, type: 'Bank Transfer', asset: 'Barclays (UK)', amount: '+ $1,250.00', status: 'Pending', date: '1 hour ago', icon: <Landmark className="w-4 h-4 text-emerald-500" /> },
];

interface DashboardProps {
  onNavigate: (page: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="py-6 space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-[#0F172A] to-slate-900 p-8 border border-slate-800 shadow-2xl">
        <div className="relative z-10 max-w-xl">
          <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 mb-4 px-3 py-1">Welcome back, Alex 👋</Badge>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
            Exchange Assets <span className="text-amber-500">Globally</span>.
          </h1>
          <p className="text-slate-400 text-lg mb-8">
            Trade Crypto, Gift Cards, and P2P payments like PayPal, Venmo, or Bank Transfers with ease.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={() => onNavigate('exchange')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-6 h-auto rounded-xl text-lg"
            >
              Get Started
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900/50 border-slate-800 p-6 backdrop-blur-md">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-amber-500/10 rounded-xl">
              <Wallet className="w-6 h-6 text-amber-500" />
            </div>
            <Badge variant="outline" className="text-green-500 border-green-500/20">+12%</Badge>
          </div>
          <p className="text-slate-400 text-sm mb-1 font-medium">Total Balance</p>
          <h3 className="text-3xl font-bold text-white tracking-tight">$24,580.45</h3>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6 backdrop-blur-md">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-indigo-500/10 rounded-xl">
              <Landmark className="w-6 h-6 text-indigo-500" />
            </div>
          </div>
          <p className="text-slate-400 text-sm mb-1 font-medium">Active Transfers</p>
          <h3 className="text-3xl font-bold text-white tracking-tight">2 Pending</h3>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6 backdrop-blur-md">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
            </div>
          </div>
          <p className="text-slate-400 text-sm mb-1 font-medium">Security Score</p>
          <h3 className="text-3xl font-bold text-white tracking-tight">Excellent</h3>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-slate-900/50 border-slate-800 p-6">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-white font-bold text-xl">Market Trend</h4>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#f59e0b' }}
                />
                <Area type="monotone" dataKey="price" stroke="#f59e0b" fillOpacity={1} fill="url(#colorPrice)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h4 className="text-white font-bold mb-4">Exchange Options</h4>
            <div className="space-y-3">
              {['Crypto', 'Gift Cards', 'PayPal/P2P', 'Bank Transfer'].map((option) => (
                <div 
                  key={option} 
                  onClick={() => onNavigate('exchange')}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700 transition-colors cursor-pointer group"
                >
                  <span className="text-slate-300 group-hover:text-white font-medium">{option}</span>
                  <TrendingUp className="w-4 h-4 text-amber-500" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <h4 className="text-white font-bold text-xl mb-6">Recent Transactions</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 text-xs uppercase tracking-wider border-b border-slate-800">
                <th className="pb-4 font-semibold">Type</th>
                <th className="pb-4 font-semibold">Asset/Target</th>
                <th className="pb-4 font-semibold">Amount</th>
                <th className="pb-4 font-semibold">Date</th>
                <th className="pb-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="group hover:bg-slate-800/30 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      {tx.icon}
                      <span className="text-slate-200 font-medium text-sm">{tx.type}</span>
                    </div>
                  </td>
                  <td className="py-4 text-slate-400 text-sm">{tx.asset}</td>
                  <td className="py-4 text-green-500 font-bold text-sm">{tx.amount}</td>
                  <td className="py-4 text-slate-500 text-xs">{tx.date}</td>
                  <td className="py-4">
                    <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                      {tx.status}
                    </Badge>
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

export default Dashboard;