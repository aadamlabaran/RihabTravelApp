import React from 'react';

const Logo = ({ size = 160, stacked = false }) => {
  const iconSize = Math.max(44, Math.round(size * 0.26));
  const titleSize = Math.max(20, Math.round(size * 0.12));
  const subSize = Math.max(8, Math.round(size * 0.04));

  return (
    <div className={`flex ${stacked ? 'flex-col items-start gap-2' : 'items-center gap-3'}`}>
      <div
        className="relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 via-cyan-500 to-emerald-500 shadow-[0_14px_30px_rgba(14,165,233,0.28)]"
        style={{ width: iconSize, height: iconSize }}
      >
        <svg
          viewBox="0 0 64 64"
          className="h-[68%] w-[68%]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M18 42C18 31.5066 26.5066 23 37 23H41C33.268 23 27 16.732 27 9V9C27 19.4934 18.4934 28 8 28H11C14.866 28 18 31.134 18 35V42Z"
            fill="white"
            opacity="0.96"
          />
          <path
            d="M34 18C34 27.3888 41.6112 35 51 35H54C46.8203 35 41 40.8203 41 48V50C41 40.6112 33.3888 33 24 33H20C27.1797 33 33 27.1797 33 20V18H34Z"
            fill="white"
            opacity="0.78"
          />
          <circle cx="46" cy="18" r="3" fill="white" opacity="0.9" />
        </svg>
      </div>

      <div className="leading-tight">
        <h1
          className="font-black tracking-tight text-slate-950"
          style={{ fontSize: `${titleSize}px` }}
        >
          Rihab Travels
        </h1>
        <p
          className="font-semibold uppercase tracking-[0.28em] text-slate-500"
          style={{ fontSize: `${subSize}px` }}
        >
          Umrah • Tours • Luxury Trips
        </p>
      </div>
    </div>
  );
};

export default Logo;