import React, { useState, useEffect } from 'react';
import { BatteryManager, NavigationTab } from './types';
import Dashboard from './components/Dashboard';
import DeviceInfo from './components/DeviceInfo';
import SmartTools from './components/SmartTools';
import HardwareTests from './components/HardwareTests';
import Quiz from './components/Quiz';
import AIFeatures from './components/AIFeatures';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [isDark, setIsDark] = useState(true);
  const [battery, setBattery] = useState<BatteryManager | null>(null);

  // Theme Toggle
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Battery API Init
  useEffect(() => {
    // @ts-ignore - Navigator.getBattery is standard in Chrome but not fully typed in standard TS libs
    if (navigator.getBattery) {
      // @ts-ignore
      navigator.getBattery().then((batt: BatteryManager) => {
        setBattery(batt);
        batt.addEventListener('levelchange', () => setBattery({...batt}));
        batt.addEventListener('chargingchange', () => setBattery({...batt}));
      });
    }
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard 
          battery={battery} 
          toggleTheme={() => setIsDark(!isDark)} 
          isDark={isDark} 
          onNavigate={(tab) => setActiveTab(tab)}
        />;
      case 'device-info': return <DeviceInfo />;
      case 'tools': return <SmartTools />;
      case 'tests': return <HardwareTests />;
      case 'quiz': return <Quiz />;
      case 'ai-lab': return <AIFeatures />;
      default: return <Dashboard 
          battery={battery} 
          toggleTheme={() => setIsDark(!isDark)} 
          isDark={isDark} 
          onNavigate={(tab) => setActiveTab(tab)}
        />;
    }
  };

  return (
    <div className="min-h-screen font-sans relative overflow-hidden transition-colors duration-300">
      {/* Background Ambient Glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-md mx-auto min-h-screen bg-slate-50/50 dark:bg-darker/50 relative shadow-2xl shadow-black/20 dark:shadow-black border-x border-slate-200 dark:border-slate-800/50 flex flex-col">
         {renderContent()}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        <div className="max-w-md mx-auto bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe transition-colors duration-300">
          <div className="flex justify-around items-center h-16">
            <NavButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon="fa-chart-pie" label="Dash" />
            <NavButton active={activeTab === 'device-info'} onClick={() => setActiveTab('device-info')} icon="fa-info-circle" label="Info" />
            
            {/* Center Action Button (AI) */}
            <button 
              onClick={() => setActiveTab('ai-lab')}
              className={`-mt-6 w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-transform hover:scale-105 ${activeTab === 'ai-lab' ? 'bg-gradient-to-r from-primary to-secondary text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-primary'}`}
            >
              <i className="fas fa-sparkles text-xl"></i>
            </button>

            <NavButton active={activeTab === 'tools'} onClick={() => setActiveTab('tools')} icon="fa-toolbox" label="Tools" />
            <NavButton active={activeTab === 'tests'} onClick={() => setActiveTab('tests')} icon="fa-flask" label="Tests" />
          </div>
        </div>
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean, onClick: () => void, icon: string, label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full gap-1 ${active ? 'text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
  >
    <i className={`fas ${icon} text-lg mb-0.5 ${active ? 'animate-pulse-slow' : ''}`}></i>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default App;