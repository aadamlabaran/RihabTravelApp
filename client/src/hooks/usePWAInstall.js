import { useState, useEffect } from 'react';

export const usePWAInstall = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    // Listen for the browser's native install prompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return;
    
    // Show the native browser prompt
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    // If installed, clear the prompt
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return { isInstallable: !!deferredPrompt, promptInstall };
};