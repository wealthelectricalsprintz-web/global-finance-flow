import React, { useState, useEffect } from 'react';
import Dashboard from './components/dashboard/Dashboard';
import Exchange from './components/exchange/Exchange';
import Wallet from './components/wallet/Wallet';
import History from './components/history/History';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import BottomNav from './components/layout/BottomNav';
import { Toaster } from './components/ui/sonner';

type Page = 'dashboard' | 'exchange' | 'wallet' | 'history' | 'settings';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  useEffect(() => {
    document.title = 'Wizitant stocks';
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onNavigate={setCurrentPage} />;
      case 'exchange': return <Exchange />;
      case 'wallet': return <Wallet />;
      case 'history': return <History />;
      default: return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <Sidebar activePage={currentPage} onNavigate={setCurrentPage} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <Navbar onNavigate={setCurrentPage} />
        
        <main className="flex-1 overflow-y-auto pb-24 md:pb-6 px-4 md:px-8 max-w-7xl mx-auto w-full">
          {renderPage()}
        </main>

        {/* Bottom Navigation - Mobile */}
        <BottomNav activePage={currentPage} onNavigate={setCurrentPage} />
      </div>

      <Toaster position="top-center" expand={true} richColors />
    </div>
  );
}

export default App;