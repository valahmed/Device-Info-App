import React, { useState, useEffect } from 'react';
import { BatteryManager, NavigationTab } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

interface DashboardProps {
  battery: BatteryManager | null;
  toggleTheme: () => void;
  isDark: boolean;
  onNavigate: (tab: NavigationTab) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ battery, toggleTheme, isDark, onNavigate }) => {
  const [ramUsage, setRamUsage] = useState<any[]>([]);
  
  // Mock RAM usage simulation since web API doesn't expose real-time RAM
  useEffect(() => {
    const interval = setInterval(() => {
      setRamUsage(prev => {
        const newVal = { time: new Date().toLocaleTimeString(), usage: 40 + Math.random() * 30 };
        const newData = [...prev, newVal];
        if (newData.length > 10) newData.shift();
        return newData;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Battery Data for Chart
  const batteryLevel = battery ? battery.level * 100 : 0;
  const batteryData = [
    { name: 'Charged', value: batteryLevel },
    { name: 'Empty', value: 100 - batteryLevel },
  ];
  const batteryColors = batteryLevel > 20 ? ['#0ea5e9', '#334155'] : ['#ef4444', '#334155'];
  const batteryColorsLight = batteryLevel > 20 ? ['#0ea5e9', '#e2e8f0'] : ['#ef4444', '#e2e8f0'];

  const currentBatteryColors = isDark ? batteryColors : batteryColorsLight;

  return (
    <div className="p-4 space-y-6 pb-24 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            TechLab Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">System Overview</p>
        </div>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full bg-white dark:bg-card border border-slate-200 dark:border-slate-700 text-primary hover:bg-slate-100 dark:hover:bg-slate-700 transition-all shadow-sm"
        >
          {isDark ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
        </button>
      </div>

      {/* Battery & Storage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Battery Card */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
             <i className="fas fa-bolt text-accent"></i> Battery Info
          </h3>
          <div className="flex items-center justify-between">
            <div className="h-32 w-32 relative">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={batteryData}
                    innerRadius={40}
                    outerRadius={55}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    startAngle={90}
                    endAngle={-270}
                  >
                    {batteryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={currentBatteryColors[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-bold text-slate-800 dark:text-white">{batteryLevel.toFixed(0)}%</span>
                <i className={`fas ${battery?.charging ? 'fa-plug text-green-500' : 'fa-battery-half text-slate-400'}`}></i>
              </div>
            </div>
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p>Status: <span className="font-medium text-slate-900 dark:text-white">{battery?.charging ? 'Charging' : 'Discharging'}</span></p>
              <p>Health: <span className="text-green-500 font-medium">Good</span></p>
              <p>Tech: <span className="text-slate-500 dark:text-slate-400">Li-Poly</span></p>
            </div>
          </div>
        </div>

        {/* RAM Usage (Simulated) */}
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
            <i className="fas fa-memory text-secondary"></i> RAM Activity (Sim)
          </h3>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ramUsage}>
                <XAxis dataKey="time" hide />
                <YAxis domain={[0, 100]} hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#ffffff', borderColor: isDark ? '#334155' : '#e2e8f0', borderRadius: '8px', color: isDark ? '#fff' : '#000' }}
                  itemStyle={{ color: '#8b5cf6' }}
                />
                <Line type="monotone" dataKey="usage" stroke="#8b5cf6" strokeWidth={3} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-500 dark:text-slate-400">
             <span>Used: ~{(ramUsage[ramUsage.length-1]?.usage || 0).toFixed(1)}%</span>
             <span>Free: ~{(100 - (ramUsage[ramUsage.length-1]?.usage || 0)).toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: 'fa-microchip', label: 'Device', color: 'text-blue-500', bg: 'bg-blue-500/10', action: () => onNavigate('device-info') },
          { icon: 'fa-wifi', label: 'Network', color: 'text-green-500', bg: 'bg-green-500/10', action: () => onNavigate('device-info') },
          { icon: 'fa-hard-drive', label: 'Storage', color: 'text-orange-500', bg: 'bg-orange-500/10', action: () => onNavigate('device-info') },
          { icon: 'fa-fingerprint', label: 'Sensors', color: 'text-purple-500', bg: 'bg-purple-500/10', action: () => onNavigate('device-info') },
        ].map((item, i) => (
          <button 
            key={i} 
            onClick={item.action}
            className={`${item.bg} rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:scale-105 transition-transform cursor-pointer border border-transparent hover:border-current ${item.color}`}
          >
            <i className={`fas ${item.icon} ${item.color} text-2xl`}></i>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Detailed Storage Bars */}
      <div className="glass-panel rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">Storage Analysis</h3>
        <div className="space-y-4">
          {[
            { label: 'System', percent: 25, color: 'bg-red-500' },
            { label: 'Apps', percent: 45, color: 'bg-secondary' },
            { label: 'Media', percent: 15, color: 'bg-primary' },
            { label: 'Free', percent: 15, color: 'bg-slate-200 dark:bg-slate-600' },
          ].map((item, i) => (
            <div key={i}>
               <div className="flex justify-between text-xs mb-1 text-slate-600 dark:text-slate-400">
                 <span>{item.label}</span>
                 <span>{item.percent}%</span>
               </div>
               <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                 <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percent}%` }}></div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;