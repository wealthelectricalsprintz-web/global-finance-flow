import React from 'react';
import { motion } from 'framer-motion';
import { Wallet as WalletIcon, ArrowUpCircle, ArrowDownCircle, Plus, Copy, CreditCard, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const assets = [
  { name: 'Bitcoin', symbol: 'BTC', balance: '0.4582 BTC', value: '$22,234.12', color: 'bg-orange-500' },
  { name: 'Ethereum', symbol: 'ETH', balance: '2.1405 ETH', value: '$5,244.22', color: 'bg-indigo-500' },
  { name: 'Tether', symbol: 'USDT', balance: '1,245.00 USDT', value: '$1,245.00', color: 'bg-emerald-500' },
  { name: 'USD Wallet', symbol: 'USD', balance: '$850.45', value: '$850.45', color: 'bg-amber-500' },
];

const Wallet: React.FC = () => {
  const copyAddress = () => {
    navigator.clipboard.writeText('0x1234567890abcdef1234567890abcdef12345678');
    toast.success('Wallet address copied to clipboard');
  };

  return (
    <div className="py-6 space-y-8 max-w-6xl mx-auto">
      {/* Wallet Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-700 border-none p-8 text-white relative overflow-hidden shadow-xl rounded-3xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/20 rounded-full -ml-10 -mb-10 blur-2xl" />
          
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-indigo-100 text-sm font-medium mb-1">Estimated Total Balance</p>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">$29,573.79</h2>
              </div>
              <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                <WalletIcon className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-4">
              <Button className="bg-white text-indigo-700 hover:bg-slate-100 font-bold px-6 py-4 rounded-xl flex items-center gap-2">
                <Plus className="w-4 h-4" /> Deposit
              </Button>
              <Button className="bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-md font-bold px-6 py-4 rounded-xl flex items-center gap-2">
                <ArrowUpCircle className="w-4 h-4" /> Withdraw
              </Button>
            </div>
          </div>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6 flex flex-col justify-center gap-6 rounded-3xl border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Active Card</p>
              <p className="text-white font-bold">**** **** **** 4281</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Default Wallet Address</span>
              <button onClick={copyAddress} className="text-amber-500 hover:text-amber-400 flex items-center gap-1">
                <Copy className="w-3 h-3" /> Copy
              </button>
            </div>
            <p className="text-slate-300 font-mono text-xs truncate bg-slate-950 p-3 rounded-lg border border-slate-800">
              0x1234567890abcdef1234567890abcdef12345678
            </p>
          </div>
        </Card>
      </div>

      {/* Assets Table */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Your Assets</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {assets.map((asset, idx) => (
            <motion.div
              key={asset.symbol}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="bg-slate-900/50 border-slate-800 p-5 hover:bg-slate-800 transition-all cursor-pointer group flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl ${asset.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {asset.symbol[0]}
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{asset.name}</h4>
                    <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{asset.symbol}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-6">
                  <div>
                    <p className="text-white font-bold">{asset.balance}</p>
                    <p className="text-slate-500 text-xs">{asset.value}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-amber-500 transition-colors" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Additional Actions */}
      <div className="bg-slate-900/40 rounded-3xl border border-slate-800 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center">
            <ArrowDownCircle className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <h4 className="text-white text-lg font-bold">New Deposit Promotion</h4>
            <p className="text-slate-400">Deposit more than $1,000 and get 0.5% bonus cashback.</p>
          </div>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-12 rounded-xl">Claim Bonus</Button>
      </div>
    </div>
  );
};

export default Wallet;