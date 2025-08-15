import React, { useEffect, useState } from 'react';

export default function LoadingOverlay() {
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const MIN_DURATION_MS = 1400; // slightly longer to let curtains open
    const total = setTimeout(() => {
      setFade(true);
      setTimeout(() => setVisible(false), 350);
    }, MIN_DURATION_MS);

    return () => clearTimeout(total);
  }, []);

  if (!visible) return null;

  const name = 'Bhavika';

  return (
    <div className={`fixed inset-0 z-[10050] flex items-center justify-center bg-gradient-to-br from-[#0f172a] to-[#1e293b] ${fade ? 'loading-fade-out' : ''}`}>
      {/* Curtain panels */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="curtain-panel curtain-left" />
        <div className="curtain-panel curtain-right" />
      </div>

      {/* Center content */}
      <div className="relative z-10 text-center select-none">
        <div className="loading-name text-4xl md:text-5xl font-extrabold tracking-wide">
          {name.split('').map((ch, i) => (
            <span
              key={i}
              className="loading-char gradient-text"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              {ch}
            </span>
          ))}
        </div>
        <div className="mt-3 text-white/60 text-xs md:text-sm tracking-widest">
          Getting things ready<span className="loading-dots ml-1" />
        </div>

        {/* Orbiting dots loader */}
        <div className="loading-spinner mt-6 mx-auto">
          <div className="spinner-ring" />
          <div className="spinner-dot" style={{ ['--i']: 0 }} />
          <div className="spinner-dot" style={{ ['--i']: 1 }} />
          <div className="spinner-dot" style={{ ['--i']: 2 }} />
        </div>
      </div>
    </div>
  );
} 