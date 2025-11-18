import React, { useEffect, useState } from 'react';
import { SystemInfo } from '../types';

const DeviceInfo: React.FC = () => {
  const [info, setInfo] = useState<SystemInfo | null>(null);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  useEffect(() => {
    // Gather what we can from the browser
    setInfo({
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      hardwareConcurrency: navigator.hardwareConcurrency,
      // @ts-ignore - Experimental API
      deviceMemory: navigator.deviceMemory || 'N/A',
      screenWidth: window.screen.width,
      screenHeight: window.screen.height,
      pixelRatio: window.devicePixelRatio,
      colorDepth: window.screen.colorDepth,
      orientation: screen.orientation ? screen.orientation.type : 'unknown',
      touchSupport: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
      online: navigator.onLine,
    });
  }, []);

  if (!info) return <div className="p-8 text-center text-slate-600 dark:text-slate-300">Loading Device Specs...</div>;

  return (
    <div className="p-4 space-y-6 pb-24 animate-fade-in">
      {showDisclaimer && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 p-3 rounded-lg flex items-start gap-3">
           <i className="fas fa-info-circle text-yellow-600 dark:text-yellow-500 mt-1"></i>
           <div className="text-sm text-yellow-800/80 dark:text-yellow-200/80">
             <p><strong>Web Privacy Notice:</strong> Web browsers restrict access to IMEI, IMSI, MAC Address, and exact CPU model for security. Displayed data is what is available to web apps.</p>
             <button onClick={() => setShowDisclaimer(false)} className="text-xs underline mt-1 hover:text-black dark:hover:text-white">Dismiss</button>
           </div>
        </div>
      )}

      <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Device Specifications</h2>

      <div className="space-y-4">
        {/* Display Section */}
        <section className="glass-panel rounded-xl overflow-hidden">
          <div className="bg-primary/20 p-3 px-4 font-semibold flex items-center gap-2 text-slate-800 dark:text-white">
            <i className="fas fa-mobile-alt"></i> Display & Screen
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
             <InfoRow label="Resolution" value={`${info.screenWidth} x ${info.screenHeight}`} />
             <InfoRow label="Pixel Ratio" value={`${info.pixelRatio}x`} />
             <InfoRow label="Color Depth" value={`${info.colorDepth}-bit`} />
             <InfoRow label="Orientation" value={info.orientation} />
          </div>
        </section>

        {/* Hardware Section */}
        <section className="glass-panel rounded-xl overflow-hidden">
          <div className="bg-secondary/20 p-3 px-4 font-semibold flex items-center gap-2 text-slate-800 dark:text-white">
            <i className="fas fa-microchip"></i> Hardware
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
             <InfoRow label="CPU Cores (Logical)" value={info.hardwareConcurrency?.toString() || "Unknown"} />
             <InfoRow label="Est. RAM" value={`${info.deviceMemory} GB`} />
             <InfoRow label="Touch Support" value={info.touchSupport ? "Yes" : "No"} />
          </div>
        </section>

        {/* System Section */}
        <section className="glass-panel rounded-xl overflow-hidden">
          <div className="bg-accent/20 p-3 px-4 font-semibold flex items-center gap-2 text-slate-800 dark:text-white">
            <i className="fab fa-android"></i> System & Network
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
             <InfoRow label="Platform" value={info.platform} />
             <InfoRow label="Language" value={info.language} />
             <InfoRow label="Status" value={info.online ? "Online" : "Offline"} />
             <div className="p-3 flex flex-col gap-1">
               <span className="text-xs text-slate-500 dark:text-slate-400">User Agent String</span>
               <code className="text-[10px] bg-slate-100 dark:bg-black/30 p-2 rounded break-all text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-transparent">
                 {info.userAgent}
               </code>
             </div>
          </div>
        </section>
        
        {/* Simulated ID Section */}
         <section className="glass-panel rounded-xl overflow-hidden opacity-75 grayscale-[0.5]">
          <div className="bg-slate-200/50 dark:bg-slate-700/50 p-3 px-4 font-semibold flex items-center gap-2 justify-between text-slate-800 dark:text-white">
             <div className="flex items-center gap-2">
                <i className="fas fa-fingerprint"></i> Identifiers (Simulated)
             </div>
             <i className="fas fa-lock text-xs"></i>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
             <InfoRow label="Android ID" value="****-****-****-A1B2" />
             <InfoRow label="IMEI 1" value="Hidden by Browser" />
             <InfoRow label="WiFi MAC" value="02:00:00:00:00:00" />
          </div>
        </section>
      </div>
    </div>
  );
};

const InfoRow: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="p-3 px-4 flex justify-between items-center hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
    <span className="text-slate-500 dark:text-slate-400 text-sm">{label}</span>
    <span className="text-slate-800 dark:text-slate-100 font-medium text-right text-sm">{value}</span>
  </div>
);

export default DeviceInfo;