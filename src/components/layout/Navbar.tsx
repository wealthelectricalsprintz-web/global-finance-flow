import React from 'react';
import { Bell, Search, ChevronDown } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface NavbarProps {
  onNavigate: (page: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  return (
    <header className="h-20 flex items-center justify-between px-4 md:px-8 border-b border-slate-800 bg-[#0F172A]/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="flex items-center gap-2 md:hidden">
        <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
          <span className="text-slate-900 font-bold text-xs">WS</span>
        </div>
      </div>

      <div className="hidden md:flex items-center flex-1 max-w-md bg-slate-800/50 rounded-full px-4 py-2 border border-slate-700">
        <Search className="w-4 h-4 text-slate-500" />
        <input 
          type="text" 
          placeholder="Search crypto, stocks, gift cards..." 
          className="bg-transparent border-none outline-none text-sm text-slate-200 ml-2 w-full"
        />
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full border-2 border-[#0F172A]" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
          <div className="hidden md:block text-right">
            <p className="text-sm font-semibold text-white">Alex Johnson</p>
            <p className="text-[11px] text-slate-400">Verified Pro</p>
          </div>
          <Avatar className="h-10 w-10 border-2 border-slate-800">
            <AvatarImage src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/001816b8-3420-418e-999b-d14f29a00340/user-avatar-1-b1d6c2f9-1778095911547.webp" />
            <AvatarFallback>AJ</AvatarFallback>
          </Avatar>
          <ChevronDown className="w-4 h-4 text-slate-500 hidden md:block cursor-pointer" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;