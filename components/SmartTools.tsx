import React, { useState, useEffect } from 'react';

type ToolType = 'list' | 'calculator' | 'stopwatch' | 'unit' | 'compass' | 'speed' | 'colors';

const SmartTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>('list');

  const tools = [
    { id: 'calculator', name: 'Calculator', icon: 'fa-calculator', color: 'bg-orange-500' },
    { id: 'stopwatch', name: 'Stopwatch', icon: 'fa-stopwatch', color: 'bg-blue-500' },
    { id: 'unit', name: 'Unit Converter', icon: 'fa-ruler-combined', color: 'bg-green-500' },
    { id: 'compass', name: 'Compass', icon: 'fa-compass', color: 'bg-red-500' },
    { id: 'speed', name: 'Speedometer', icon: 'fa-gauge-high', color: 'bg-purple-500' },
    { id: 'colors', name: 'Hex <-> RGB', icon: 'fa-palette', color: 'bg-pink-500' },
  ];

  return (
    <div className="p-4 pb-24 h-full">
       {activeTool === 'list' ? (
         <div className="animate-fade-in">
           <div className="mb-6">
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-3 text-slate-400"></i>
                <input 
                  type="text" 
                  placeholder="Search tools..." 
                  className="w-full bg-white dark:bg-card border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-slate-800 dark:text-white focus:outline-none focus:border-primary shadow-sm"
                />
              </div>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
             {tools.map((tool) => (
               <button 
                 key={tool.id}
                 onClick={() => setActiveTool(tool.id as any)}
                 className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-slate-50 dark:hover:bg-white/5 transition-all group shadow-sm hover:shadow-md"
               >
                 <div className={`w-12 h-12 ${tool.color} rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                   <i className={`fas ${tool.icon} text-white text-xl`}></i>
                 </div>
                 <span className="font-medium text-sm text-slate-700 dark:text-slate-200">{tool.name}</span>
               </button>
             ))}
           </div>
         </div>
       ) : (
         <div className="animate-fade-in h-full flex flex-col">
            <button onClick={() => setActiveTool('list')} className="mb-4 text-sm text-slate-500 dark:text-slate-400 hover:text-primary flex items-center gap-2">
              <i className="fas fa-arrow-left"></i> Back to Tools
            </button>
            <div className="flex-1 glass-panel rounded-2xl overflow-hidden relative flex flex-col">
                {activeTool === 'calculator' && <ScientificCalculator />}
                {activeTool === 'stopwatch' && <Stopwatch />}
                {activeTool === 'unit' && <UnitConverter />}
                {activeTool === 'compass' && <CompassTool />}
                {activeTool === 'speed' && <SpeedometerTool />}
                {activeTool === 'colors' && <ColorConverterTool />}
                
                {!['calculator', 'stopwatch', 'unit', 'compass', 'speed', 'colors'].includes(activeTool) && (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400">
                    <i className="fas fa-tools text-4xl mb-2"></i>
                    <p>Tool coming soon in next update.</p>
                  </div>
                )}
            </div>
         </div>
       )}
    </div>
  );
};

// --- TOOLS COMPONENTS ---

const CompassTool = () => {
  const [heading, setHeading] = useState(0);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestAccess = () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      (DeviceOrientationEvent as any).requestPermission()
        .then((permissionState: string) => {
          if (permissionState === 'granted') {
            setPermissionGranted(true);
            window.addEventListener('deviceorientation', handleOrientation);
          } else {
            setError('Permission denied');
          }
        })
        .catch(console.error);
    } else {
      // Non-iOS 13+ devices
      setPermissionGranted(true);
      window.addEventListener('deviceorientation', handleOrientation);
    }
  };

  const handleOrientation = (event: DeviceOrientationEvent) => {
    if (event.alpha !== null) {
      setHeading(event.alpha);
    } else if ((event as any).webkitCompassHeading) {
       // iOS specific
       setHeading((event as any).webkitCompassHeading);
    }
  };

  useEffect(() => {
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <h3 className="text-lg font-bold mb-8 text-slate-800 dark:text-white z-10">Digital Compass</h3>
      
      {!permissionGranted ? (
        <div className="text-center z-10">
          <p className="mb-4 text-slate-500">Compass requires device orientation access.</p>
          <button 
            onClick={requestAccess}
            className="bg-primary text-white px-6 py-2 rounded-full shadow-lg hover:bg-sky-600"
          >
            Allow Access
          </button>
        </div>
      ) : (
        <div className="relative w-64 h-64 z-10">
           {/* Compass Bezel */}
           <div className="absolute inset-0 border-4 border-slate-300 dark:border-slate-600 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 shadow-inner">
              <div className="absolute top-2 text-red-500 font-bold text-xl">N</div>
              <div className="absolute bottom-2 text-slate-400 font-bold">S</div>
              <div className="absolute left-4 text-slate-400 font-bold">W</div>
              <div className="absolute right-4 text-slate-400 font-bold">E</div>
              
              {/* Ticks */}
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-1 h-3 bg-slate-300 dark:bg-slate-600 origin-bottom"
                  style={{ 
                    top: '10px', 
                    left: '50%', 
                    transformOrigin: '50% 110px', // approximate radius
                    transform: `translateX(-50%) rotate(${i * 30}deg)` 
                  }} 
                />
              ))}

              {/* Needle */}
              <div 
                className="absolute w-2 h-32 transition-transform duration-300 ease-out"
                style={{ transform: `rotate(${360 - heading}deg)` }}
              >
                 <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[60px] border-b-red-500 absolute bottom-1/2 left-1/2 -translate-x-1/2"></div>
                 <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[60px] border-t-slate-400 absolute top-1/2 left-1/2 -translate-x-1/2"></div>
                 <div className="w-4 h-4 bg-slate-800 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white"></div>
              </div>
           </div>
           
           <div className="absolute -bottom-16 left-0 right-0 text-center">
             <span className="text-3xl font-mono font-bold text-slate-800 dark:text-white">{Math.round(heading)}°</span>
           </div>
        </div>
      )}
      {error && <p className="text-red-500 mt-4 z-10">{error}</p>}
    </div>
  );
};

const SpeedometerTool = () => {
  const [speed, setSpeed] = useState<number>(0);
  const [locationAvailable, setLocationAvailable] = useState(false);

  useEffect(() => {
    if ('geolocation' in navigator) {
      const id = navigator.geolocation.watchPosition(
        (position) => {
          setLocationAvailable(true);
          // speed is in m/s, convert to km/h
          const speedKmh = (position.coords.speed || 0) * 3.6;
          setSpeed(speedKmh);
        },
        (err) => {
           console.error(err);
        },
        { enableHighAccuracy: true }
      );
      return () => navigator.geolocation.clearWatch(id);
    }
  }, []);

  // Calculate gauge rotation (-90deg to 90deg for 0 to 100 km/h)
  const maxSpeed = 100;
  const rotation = Math.min(Math.max((speed / maxSpeed) * 180 - 90, -90), 90);

  return (
    <div className="h-full flex flex-col items-center justify-center p-6">
      <h3 className="text-lg font-bold mb-8 text-slate-800 dark:text-white">GPS Speedometer</h3>
      
      <div className="relative w-64 h-32 overflow-hidden mb-4">
        {/* Gauge Background */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full border-[20px] border-slate-200 dark:border-slate-700 border-b-0 box-border"></div>
        
        {/* Gauge Needle Wrapper - Need to mask top half properly or use svg, simpler css version here */}
        <div 
          className="absolute bottom-0 left-1/2 w-full h-full origin-bottom-center transition-transform duration-500 ease-out"
          style={{ transformOrigin: '50% 100%' }}
        > 
           {/* CSS Arc is hard, falling back to needle rotation logic visually */}
        </div>
        
        {/* Simple Needle Implementation */}
         <div 
           className="absolute bottom-0 left-1/2 w-1 h-28 bg-red-500 origin-bottom transition-transform duration-300 ease-out -translate-x-1/2"
           style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
         ></div>
         
         <div className="absolute bottom-0 left-1/2 w-6 h-6 bg-slate-800 dark:bg-white rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </div>
      
      <div className="text-center">
        <div className="text-5xl font-mono font-bold text-slate-800 dark:text-white">{speed.toFixed(1)}</div>
        <div className="text-slate-500 dark:text-slate-400 text-sm uppercase tracking-widest">km/h</div>
      </div>

      {!locationAvailable && (
        <p className="text-xs text-orange-500 mt-4 animate-pulse">Waiting for GPS signal...</p>
      )}
    </div>
  );
};

const ColorConverterTool = () => {
  const [hex, setHex] = useState("#0ea5e9");
  const [rgb, setRgb] = useState({ r: 14, g: 165, b: 233 });

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  }

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  const handleHexChange = (val: string) => {
    setHex(val);
    const c = hexToRgb(val);
    if (c) setRgb(c);
  }

  const handleRgbChange = (key: 'r'|'g'|'b', val: string) => {
    const num = Math.min(255, Math.max(0, parseInt(val) || 0));
    const newRgb = { ...rgb, [key]: num };
    setRgb(newRgb);
    setHex(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  }

  return (
     <div className="h-full p-6 flex flex-col items-center overflow-y-auto">
        <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white">Color Converter</h3>
        
        <div 
          className="w-32 h-32 rounded-2xl shadow-lg mb-8 transition-colors border-4 border-white dark:border-slate-600"
          style={{ backgroundColor: hex }}
        ></div>

        <div className="w-full space-y-6">
          {/* Hex Input */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm">
            <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">HEX Code</label>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">#</span>
              <input 
                type="text" 
                value={hex.replace('#', '')}
                onChange={(e) => handleHexChange('#' + e.target.value)}
                className="w-full bg-transparent focus:outline-none text-lg font-mono text-slate-800 dark:text-white uppercase"
                maxLength={6}
              />
            </div>
          </div>

          {/* RGB Inputs */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm">
            <label className="block text-xs text-slate-500 dark:text-slate-400 mb-3">RGB Values</label>
            <div className="flex gap-4">
              {['r', 'g', 'b'].map((key) => (
                <div key={key} className="flex-1 text-center">
                  <label className="text-xs uppercase text-slate-400 mb-1 block">{key}</label>
                  <input 
                    type="number" 
                    value={rgb[key as keyof typeof rgb]}
                    onChange={(e) => handleRgbChange(key as any, e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-700 rounded-lg py-2 text-center font-mono text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
     </div>
  )
}

const ScientificCalculator = () => {
  const [display, setDisplay] = useState("");

  const btn = (val: string, col: string = "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white") => (
    <button 
      onClick={() => {
        if(val === 'C') setDisplay("");
        else if(val === '=') {
           try { setDisplay(eval(display).toString()) } catch { setDisplay("Error") }
        }
        else setDisplay(display + val);
      }}
      className={`${col} text-lg font-medium rounded-lg active:scale-95 transition-transform shadow-sm`}
    >
      {val}
    </button>
  );

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex-1 bg-slate-100 dark:bg-black/40 rounded-xl mb-4 flex items-end justify-end p-4 text-3xl font-mono break-all text-right text-slate-800 dark:text-white shadow-inner">
        {display || "0"}
      </div>
      <div className="grid grid-cols-4 gap-3 h-3/5">
        {btn('(', 'bg-slate-300 dark:bg-slate-800 text-slate-900 dark:text-slate-200')} 
        {btn(')', 'bg-slate-300 dark:bg-slate-800 text-slate-900 dark:text-slate-200')} 
        {btn('%', 'bg-slate-300 dark:bg-slate-800 text-slate-900 dark:text-slate-200')} 
        {btn('C', 'bg-red-100 dark:bg-red-500/80 text-red-600 dark:text-white')}
        
        {btn('7')} {btn('8')} {btn('9')} {btn('/', 'bg-primary/20 text-primary')}
        {btn('4')} {btn('5')} {btn('6')} {btn('*', 'bg-primary/20 text-primary')}
        {btn('1')} {btn('2')} {btn('3')} {btn('-', 'bg-primary/20 text-primary')}
        {btn('0')} {btn('.')} {btn('=','bg-green-500 text-white')} {btn('+', 'bg-primary/20 text-primary')}
      </div>
    </div>
  );
};

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => setTime(t => t + 10), 10);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (ms: number) => {
    const min = Math.floor((ms / 60000) % 60).toString().padStart(2, '0');
    const sec = Math.floor((ms / 1000) % 60).toString().padStart(2, '0');
    const centi = Math.floor((ms / 10) % 100).toString().padStart(2, '0');
    return `${min}:${sec}:${centi}`;
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 space-y-8">
      <div className="text-6xl font-mono font-bold text-primary tracking-widest drop-shadow-sm">
        {formatTime(time)}
      </div>
      <div className="flex gap-4">
        <button 
          onClick={() => setIsRunning(!isRunning)}
          className={`w-16 h-16 rounded-full flex items-center justify-center text-xl transition-all shadow-lg ${isRunning ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-green-500 hover:bg-green-600 text-white'}`}
        >
          <i className={`fas ${isRunning ? 'fa-pause' : 'fa-play'}`}></i>
        </button>
        <button 
           onClick={() => { setIsRunning(false); setTime(0); }}
           className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-xl hover:bg-slate-300 dark:hover:bg-slate-500 transition-all text-slate-700 dark:text-white shadow-lg"
        >
          <i className="fas fa-redo"></i>
        </button>
      </div>
    </div>
  );
};

const UnitConverter = () => {
  return (
    <div className="p-6 space-y-4">
      <h3 className="text-center font-semibold text-slate-800 dark:text-white">Length Converter</h3>
      <div className="flex flex-col gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-transparent">
           <label className="text-xs text-slate-500 dark:text-slate-400">Meters</label>
           <input type="number" className="w-full bg-transparent border-b border-slate-200 dark:border-slate-600 py-2 focus:outline-none text-xl text-slate-800 dark:text-white" placeholder="0" />
        </div>
        <i className="fas fa-exchange-alt self-center rotate-90 text-slate-400"></i>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-transparent">
           <label className="text-xs text-slate-500 dark:text-slate-400">Feet</label>
           <input type="number" className="w-full bg-transparent border-b border-slate-200 dark:border-slate-600 py-2 focus:outline-none text-xl text-slate-800 dark:text-white" placeholder="0" />
        </div>
      </div>
      <p className="text-center text-xs text-slate-500 mt-8">More units coming soon.</p>
    </div>
  );
}

export default SmartTools;