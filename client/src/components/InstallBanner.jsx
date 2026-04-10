import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import Logo from './Logo';

const InstallBanner = () => {
  const { isInstallable, promptInstall } = usePWAInstall();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isInstallable) {
      // Small delay so it doesn't pop up instantly on load
      const timer = setTimeout(() => setIsVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [isInstallable]);

  if (!isVisible || !isInstallable) return null;

  return (
    <div className="fixed bottom-[85px] md:bottom-6 left-1/2 -translate-x-1/2 w-[95%] max-w-sm bg-slate-900/95 backdrop-blur-xl border border-white/10 p-4 rounded-3xl shadow-2xl z-[100] flex items-center justify-between animate-[slideUp_0.5s_ease-out]">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-inner p-1">
          <Logo size={40} />
        </div>
        <div>
          <h4 className="text-white font-bold text-sm">Rihab Travel App</h4>
          <p className="text-slate-400 text-xs">Faster bookings & offline maps.</p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={promptInstall}
          className="bg-rihab-blue text-white text-xs font-bold px-4 py-2 rounded-full shadow-md hover:bg-rihab-light transition-colors"
        >
          Install
        </button>
        <button onClick={() => setIsVisible(false)} className="text-slate-400 hover:text-white">
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default InstallBanner;