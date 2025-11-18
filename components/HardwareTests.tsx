import React, { useState } from 'react';
import { HardwareTestStatus } from '../types';

const HardwareTests: React.FC = () => {
  const [fullScreenColor, setFullScreenColor] = useState<string | null>(null);

  const runTest = (type: string) => {
    if (type === 'vibration') {
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
        alert("Did you feel a vibration?");
      } else {
        alert("Vibration API not supported on this device.");
      }
    } else if (type === 'screen') {
      setFullScreenColor('red');
    } else if (type === 'torch') {
      // Basic implementation attempt - permission heavy
      alert("Requesting camera for Torch test...");
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        .then(stream => {
           const track = stream.getVideoTracks()[0];
           // @ts-ignore
           const imageCapture = new ImageCapture(track);
           // @ts-ignore
           const photoCapabilities = imageCapture.getPhotoCapabilities().then(() => {
             track.applyConstraints({
               // @ts-ignore
               advanced: [{ torch: true }]
             });
             setTimeout(() => {
               track.stop();
             }, 2000);
           }).catch(() => {
             alert("Torch control not supported via browser on this device.");
             stream.getTracks().forEach(t => t.stop());
           });
        })
        .catch(err => alert("Cannot access camera/torch: " + err));
    }
  };

  // Render full screen color test
  if (fullScreenColor) {
    return (
      <div 
        className="fixed inset-0 z-50 cursor-pointer"
        style={{ backgroundColor: fullScreenColor }}
        onClick={() => {
          if (fullScreenColor === 'red') setFullScreenColor('green');
          else if (fullScreenColor === 'green') setFullScreenColor('blue');
          else if (fullScreenColor === 'blue') setFullScreenColor('white');
          else if (fullScreenColor === 'white') setFullScreenColor('black');
          else setFullScreenColor(null); // Exit
        }}
      >
        <div className="absolute top-10 left-0 right-0 text-center text-slate-400 bg-black/50 p-2 pointer-events-none">
          Tap to cycle colors. Tap on black to exit.
        </div>
      </div>
    );
  }

  const tests = [
    { id: 'screen', name: 'Screen Color', icon: 'fa-desktop' },
    { id: 'vibration', name: 'Vibration', icon: 'fa-mobile-screen-button' },
    { id: 'torch', name: 'Flashlight', icon: 'fa-lightbulb' },
    { id: 'speaker', name: 'Speaker', icon: 'fa-volume-high', action: () => {
      const audio = new AudioContext();
      const osc = audio.createOscillator();
      osc.connect(audio.destination);
      osc.start();
      osc.stop(audio.currentTime + 0.5);
    }},
  ];

  return (
    <div className="p-4 pb-24 animate-fade-in">
      <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">Hardware Tests</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">Interactive tests to check device functionality.</p>

      <div className="grid grid-cols-1 gap-4">
        {tests.map((test) => (
          <button
            key={test.id}
            onClick={() => test.action ? test.action() : runTest(test.id)}
            className="glass-panel p-4 rounded-xl flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/5 transition-all group shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors text-slate-700 dark:text-slate-300">
                <i className={`fas ${test.icon}`}></i>
              </div>
              <span className="font-medium text-slate-800 dark:text-slate-200">{test.name}</span>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 px-4 py-1 rounded-full text-xs text-primary border border-primary/30">
              TEST
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 p-4 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-center text-sm text-slate-500">
        Note: Some tests (Sensors, Fingerprint) are restricted by web browsers and require a native Android App wrapper.
      </div>
    </div>
  );
};

export default HardwareTests;