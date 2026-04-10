import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import Logo from './Logo';

const InstallPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show popup 2 seconds after the app loads
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="install-popup-overlay">
      <div className="install-popup-card">
        <button className="close-btn" onClick={() => setIsVisible(false)}>
          <X size={20} />
        </button>
        <Logo size={120} />
        <h3>Install Rihab Travel App</h3>
        <p>Get faster bookings, offline access, and exclusive mobile deals.</p>
        <button className="btn-install-large" onClick={() => setIsVisible(false)}>
          <Download size={18} /> Add to Home Screen
        </button>
      </div>
    </div>
  );
};

export default InstallPopup;