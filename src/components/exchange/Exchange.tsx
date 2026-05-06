import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftRight, Gift, ArrowDown, Info, CheckCircle2, Globe, Send, DollarSign, Landmark } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const countries = [
  { name: 'United Kingdom', code: 'GB', currency: 'GBP', symbol: '£' },
  { name: 'European Union', code: 'EU', currency: 'EUR', symbol: '€' },
  { name: 'Nigeria', code: 'NG', currency: 'NGN', symbol: '₦' },
  { name: 'Kenya', code: 'KE', currency: 'KES', symbol: 'KSh' },
  { name: 'Ghana', code: 'GH', currency: 'GHS', symbol: '₵' },
  { name: 'South Africa', code: 'ZA', currency: 'ZAR', symbol: 'R' },
  { name: 'India', code: 'IN', currency: 'INR', symbol: '₹' },
];

const p2pMethods = [
  { id: 'paypal', name: 'PayPal', placeholder: 'PayPal Email Address' },
  { id: 'venmo', name: 'Venmo', placeholder: 'Venmo Username' },
  { id: 'zelle', name: 'Zelle', placeholder: 'Zelle Email or Phone' },
  { id: 'cashapp', name: 'Cash App', placeholder: 'Cash App $Cashtag' },
];

const Exchange: React.FC = () => {
  const [activeTab, setActiveTab] = useState('crypto');
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState('');
  const [p2pMethod, setP2pMethod] = useState('paypal');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);

  const handleExchange = () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      let description = `Your ${activeTab} transaction is being processed.`;
      if (activeTab === 'p2p') description = `Your ${p2pMethod} exchange is being verified.`;
      if (activeTab === 'bank') description = `Transfer to ${selectedCountry.name} initiated.`;

      toast.success('Exchange order placed successfully!', {
        description,
        icon: <CheckCircle2 className="text-green-500" />
      });
      setAmount('');
    }, 2000);
  };

  return (
    <div className="py-6 max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Exchange Assets</h2>
        <p className="text-slate-400">Trade crypto, gift cards, or use P2P & Bank transfers</p>
      </div>

      <Tabs defaultValue="crypto" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-slate-900 border border-slate-800 h-auto md:h-14 p-1 rounded-2xl mb-8 gap-1">
          <TabsTrigger value="crypto" className="rounded-xl py-3 md:py-0 data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 font-bold transition-all text-sm">
            <ArrowLeftRight className="w-4 h-4 mr-2 hidden sm:inline" />
            Crypto
          </TabsTrigger>
          <TabsTrigger value="giftcards" className="rounded-xl py-3 md:py-0 data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 font-bold transition-all text-sm">
            <Gift className="w-4 h-4 mr-2 hidden sm:inline" />
            Gift Cards
          </TabsTrigger>
          <TabsTrigger value="p2p" className="rounded-xl py-3 md:py-0 data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 font-bold transition-all text-sm">
            <Send className="w-4 h-4 mr-2 hidden sm:inline" />
            P2P App
          </TabsTrigger>
          <TabsTrigger value="bank" className="rounded-xl py-3 md:py-0 data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 font-bold transition-all text-sm">
            <Landmark className="w-4 h-4 mr-2 hidden sm:inline" />
            Bank
          </TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <TabsContent value="crypto" className="mt-0">
              <Card className="bg-slate-900/50 border-slate-800 p-6 md:p-8 backdrop-blur-md">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <Label className="text-slate-400 font-medium">You Pay</Label>
                      <span className="text-slate-500">Balance: 0.45 BTC</span>
                    </div>
                    <div className="flex gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700 items-center">
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="bg-transparent border-none text-2xl font-bold text-white focus-visible:ring-0 p-0 h-auto"
                      />
                      <Select defaultValue="BTC">
                        <SelectTrigger className="w-32 bg-slate-900 border-slate-700 h-10 rounded-xl text-white">
                          <SelectValue placeholder="BTC" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-slate-800 text-white">
                          <SelectItem value="BTC">BTC</SelectItem>
                          <SelectItem value="ETH">ETH</SelectItem>
                          <SelectItem value="USDT">USDT</SelectItem>
                          <SelectItem value="SOL">SOL</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-center -my-3 relative z-10">
                    <button className="bg-amber-500 text-slate-900 p-2 rounded-full border-4 border-[#0F172A] hover:rotate-180 transition-transform duration-500">
                      <ArrowDown className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <Label className="text-slate-400 font-medium">You Receive (Estimated)</Label>
                      <span className="text-amber-500 font-semibold">1 BTC = 48,520 USDT</span>
                    </div>
                    <div className="flex gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700 items-center">
                      <div className="flex-1">
                        <span className="text-2xl font-bold text-white">
                          {amount ? (parseFloat(amount) * 48520).toLocaleString() : '0.00'}
                        </span>
                      </div>
                      <Select defaultValue="USDT">
                        <SelectTrigger className="w-32 bg-slate-900 border-slate-700 h-10 rounded-xl text-white">
                          <SelectValue placeholder="USDT" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-slate-800 text-white">
                          <SelectItem value="USDT">USDT</SelectItem>
                          <SelectItem value="BTC">BTC</SelectItem>
                          <SelectItem value="ETH">ETH</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button 
                    onClick={handleExchange}
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-14 rounded-2xl text-lg shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                  >
                    {loading ? 'Processing Swap...' : 'Swap Now'}
                  </Button>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="giftcards" className="mt-0">
              <Card className="bg-slate-900/50 border-slate-800 p-6 md:p-8 backdrop-blur-md">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-400">Select Gift Card Category</Label>
                      <Select defaultValue="amazon">
                        <SelectTrigger className="bg-slate-800/50 border-slate-700 h-12 rounded-xl text-white">
                          <SelectValue placeholder="Select Brand" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-slate-800 text-white">
                          <SelectItem value="amazon">Amazon Gift Card</SelectItem>
                          <SelectItem value="itunes">iTunes / Apple</SelectItem>
                          <SelectItem value="steam">Steam Wallet</SelectItem>
                          <SelectItem value="google">Google Play</SelectItem>
                          <SelectItem value="nike">Nike</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-400">Card Region</Label>
                      <Select defaultValue="usa">
                        <SelectTrigger className="bg-slate-800/50 border-slate-700 h-12 rounded-xl text-white">
                          <SelectValue placeholder="Region" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-slate-800 text-white">
                          <SelectItem value="usa">USA ($)</SelectItem>
                          <SelectItem value="uk">UK (£)</SelectItem>
                          <SelectItem value="europe">Europe (€)</SelectItem>
                          <SelectItem value="canada">Canada (CA$)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-slate-400">Card Amount / Face Value</Label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                      <Input 
                        type="number" 
                        placeholder="100" 
                        className="bg-slate-800/50 border-slate-700 h-14 pl-8 rounded-xl text-lg text-white font-bold focus:ring-amber-500"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={handleExchange}
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-14 rounded-2xl text-lg"
                  >
                    {loading ? 'Submitting Order...' : 'Submit Gift Card'}
                  </Button>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="p2p" className="mt-0">
              <Card className="bg-slate-900/50 border-slate-800 p-6 md:p-8 backdrop-blur-md">
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {p2pMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setP2pMethod(method.id)}
                        className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                          p2pMethod === method.id 
                            ? 'border-amber-500 bg-amber-500/10' 
                            : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                           <DollarSign className={`w-5 h-5 ${p2pMethod === method.id ? 'text-amber-500' : 'text-slate-500'}`} />
                        </div>
                        <span className={`text-xs font-bold ${p2pMethod === method.id ? 'text-amber-500' : 'text-slate-400'}`}>
                          {method.name}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-400">
                        {p2pMethods.find(m => m.id === p2pMethod)?.name} Details
                      </Label>
                      <Input 
                        placeholder={p2pMethods.find(m => m.id === p2pMethod)?.placeholder}
                        className="bg-slate-800/50 border-slate-700 h-14 rounded-xl text-white px-4"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-400">Amount to Exchange</Label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                        <Input 
                          type="number" 
                          placeholder="0.00" 
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="bg-slate-800/50 border-slate-700 h-14 pl-8 rounded-xl text-lg text-white font-bold"
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">Estimated Payout</span>
                        <span className="text-green-500 font-bold text-lg">
                          {amount ? `$ ${(parseFloat(amount) * 0.94).toFixed(2)}` : '$ 0.00'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleExchange}
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-14 rounded-2xl text-lg"
                  >
                    {loading ? 'Initiating P2P...' : `Sell ${p2pMethods.find(m => m.id === p2pMethod)?.name} Balance`}
                  </Button>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="bank" className="mt-0">
              <Card className="bg-slate-900/50 border-slate-800 p-6 md:p-8 backdrop-blur-md">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-400">Select Target Country</Label>
                      <Select 
                        defaultValue={selectedCountry.code}
                        onValueChange={(val) => {
                          const country = countries.find(c => c.code === val);
                          if (country) setSelectedCountry(country);
                        }}
                      >
                        <SelectTrigger className="bg-slate-800/50 border-slate-700 h-12 rounded-xl text-white">
                          <SelectValue placeholder="Select Country" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-slate-800 text-white">
                          {countries.map(c => (
                            <SelectItem key={c.code} value={c.code}>{c.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-400">Bank Name</Label>
                      <Input 
                        placeholder="e.g. Barclays, HSBC, Kuda"
                        className="bg-slate-800/50 border-slate-700 h-12 rounded-xl text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-400">Account Number</Label>
                      <Input 
                        placeholder="Account digits"
                        className="bg-slate-800/50 border-slate-700 h-12 rounded-xl text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-400">SWIFT / IBAN</Label>
                      <Input 
                        placeholder="SWIFT or Sort Code"
                        className="bg-slate-800/50 border-slate-700 h-12 rounded-xl text-white uppercase"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-slate-400">Transfer Amount</Label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="bg-slate-800/50 border-slate-700 h-14 pl-8 rounded-xl text-lg text-white font-bold"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-indigo-400" />
                      <div>
                        <p className="text-slate-400 text-xs">Exchange Rate</p>
                        <p className="text-white font-bold text-sm">1 USD = {selectedCountry.symbol} 1.25 {selectedCountry.currency}</p>
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleExchange}
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold h-14 rounded-2xl text-lg"
                  >
                    {loading ? 'Processing Transfer...' : 'Confirm Bank Transfer'}
                  </Button>
                </div>
              </Card>
            </TabsContent>
          </motion.div>
        </AnimatePresence>
      </Tabs>
    </div>
  );
};

export default Exchange;