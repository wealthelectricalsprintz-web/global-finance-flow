import React from 'react';
import { LayoutDashboard, ArrowLeftRight, Wallet, History, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  activePage: string;
  onNavigate: (page: any) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activePage, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'exchange', label: 'Exchange', icon: ArrowLeftRight },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0F172A]/80 backdrop-blur-xl border-t border-slate-800 px-6 py-3 flex justify-between items-center z-50">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className="flex flex-col items-center gap-1 relative"
        >
          <item.icon className={cn(
            "w-6 h-6 transition-colors",
            activePage === item.id ? "text-amber-500" : "text-slate-500"
          )} />
          <span className={cn(
            "text-[10px] font-medium transition-colors",
            activePage === item.id ? "text-amber-500" : "text-slate-500"
          )}>
            {item.label}
          </span>
          {activePage === item.id && (
            <span className="absolute -top-1 w-1 h-1 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
          )}
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;