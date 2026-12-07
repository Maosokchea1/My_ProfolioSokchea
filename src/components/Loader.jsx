import React, { useState, useEffect } from 'react';

const Loader = ({
  isDarkMode = false,
  lang = 'ភាសាខ្មែរ',
  fadeOut = false,
  onComplete,
}) => {
  const [progress, setProgress] = useState(1);
  const isKhmer = lang === 'ភាសាខ្មែរ';

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 12); // 100 ជំហាន * 12ms ≈ 1.2 វិនាទី

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100 && typeof onComplete === 'function') {
      const doneTimer = setTimeout(() => {
        onComplete();
      }, 200);
      return () => clearTimeout(doneTimer);
    }
  }, [progress, onComplete]);

  return (
    <div
      aria-live="polite"
      aria-busy="true"
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden select-none transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${
        isDarkMode ? 'bg-[#0a0a0c] text-zinc-100' : 'bg-[#fbfaf7] text-zinc-900'
      } ${isKhmer ? 'font-khmer' : 'font-sans'}`}
    >
      {/* ពន្លឺមាស-ក្រហម ផ្ទៃខាងក្រោយ (Static) */}
      <div
        className={`pointer-events-none absolute h-[340px] w-[340px] rounded-full blur-[85px] ${
          isDarkMode ? 'bg-amber-500/20' : 'bg-amber-400/30'
        }`}
      />

      {/* រង្វង់ក្បាច់ខ្មែរជុំវិញ (Static) */}
      <div className="pointer-events-none absolute flex items-center justify-center">
        <div
          className={`h-[265px] w-[265px] rounded-full border-2 border-dashed ${
            isDarkMode ? 'border-amber-400/45' : 'border-amber-600/45'
          }`}
        />
        <div
          className={`absolute h-[288px] w-[288px] rounded-full border ${
            isDarkMode ? 'border-red-500/30' : 'border-red-600/30'
          }`}
        />
      </div>

      {/* និមិត្តសញ្ញានាគខ្មែរ និងក្បាច់ភ្ញីទេស (Static) */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex h-44 w-44 items-center justify-center">
          <svg
            viewBox="0 0 140 150"
            className={`h-full w-full ${
              isDarkMode
                ? 'drop-shadow-[0_0_16px_rgba(245,158,11,0.45)]'
                : 'drop-shadow-[0_0_14px_rgba(180,83,9,0.3)]'
            }`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Khmer Naga motif"
          >
            <defs>
              <linearGradient
                id="khmerGold"
                x1="20"
                y1="10"
                x2="120"
                y2="135"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="45%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
              <linearGradient
                id="khmerEmerald"
                x1="30"
                y1="30"
                x2="110"
                y2="135"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="55%" stopColor="#15803d" />
                <stop offset="100%" stopColor="#14532d" />
              </linearGradient>
              <linearGradient
                id="khmerCrimson"
                x1="20"
                y1="20"
                x2="120"
                y2="120"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>
            </defs>

            {/* ក្បាច់ភ្ញីទេសកោងក្រោយ */}
            <path
              d="M70 128 C35 128 18 102 26 76 C31 60 44 55 52 62 C38 68 35 86 45 98 C53 108 64 110 70 105"
              stroke="url(#khmerGold)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M70 128 C105 128 122 102 114 76 C109 60 96 55 88 62 C102 68 105 86 95 98 C87 108 76 110 70 105"
              stroke="url(#khmerGold)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* ដងខ្លួននាគខ្មែររមួល */}
            <path
              d="M44 126 C64 128 96 116 94 94 C92 74 52 76 52 56 C52 40 86 42 84 28"
              stroke="url(#khmerEmerald)"
              strokeWidth="13"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* ក្បាច់ស្រកានាគពណ៌មាស */}
            <path
              d="M44 126 C64 128 96 116 94 94 C92 74 52 76 52 56 C52 40 86 42 84 28"
              stroke="#fde047"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="5 5"
            />

            {/* ក្បាលនាគខ្មែរ និងហុង (Crest) */}
            <path
              d="M70 14 L62 27 L50 22 L56 36 L44 38 L58 46 L82 46 L96 38 L84 36 L90 22 L78 27 Z"
              fill="url(#khmerGold)"
              stroke="#92400e"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />

            {/* មុខនាគខ្មែរ */}
            <path
              d="M57 38 C57 31 63 27 70 27 C77 27 83 31 83 38 C83 45 77 50 70 50 C63 50 57 45 57 38 Z"
              fill="url(#khmerEmerald)"
              stroke="url(#khmerGold)"
              strokeWidth="2.2"
            />

            {/* ភ្នែកនាគ និងចង្កូម */}
            <ellipse cx="64" cy="37" rx="3.2" ry="2" fill="#fef08a" />
            <ellipse cx="76" cy="37" rx="3.2" ry="2" fill="#fef08a" />
            <circle cx="64" cy="37" r="1.3" fill="#dc2626" />
            <circle cx="76" cy="37" r="1.3" fill="#dc2626" />

            {/* ក្បាច់មាត់ និងអណ្តាតភ្លើងពណ៌ក្រហម-មាស */}
            <path
              d="M62 48 L70 55 L78 48"
              stroke="url(#khmerCrimson)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="70" cy="60" r="3" fill="#f59e0b" />
          </svg>
        </div>

        {/* ឈ្មោះ និងតួនាទី */}
        <div className="mt-4 text-center">
          <h2 className="text-lg font-bold tracking-wide">Mao Sokchea</h2>
          <p
            className={`mt-1 text-xs font-semibold tracking-wider uppercase ${
              isDarkMode ? 'text-amber-400' : 'text-amber-700'
            }`}
          >
            {isKhmer
              ? 'អ្នកអភិវឌ្ឍន៍ Backend · Python និង Laravel'
              : 'Junior Backend Developer · Python and laravel'}
          </p>
        </div>

        {/* លេខភាគរយ ១% ដល់ ១០០% */}
        <div className="mt-4 text-xl font-extrabold tabular-nums tracking-wider">
          {progress}%
        </div>

        {/* របារដំណើរការរត់តាមភាគរយ */}
        <div
          className={`mt-2 h-1.5 w-48 overflow-hidden rounded-full ${
            isDarkMode ? 'bg-zinc-800' : 'bg-amber-950/15'
          }`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-amber-400 to-red-600 transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* អត្ថបទស្ថានភាព */}
        <p
          className={`mt-3 text-xs font-medium tracking-wide ${
            isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          {isKhmer ? 'កំពុងរៀបចំទំព័រ...' : 'Preparing portfolio...'}
        </p>
      </div>
    </div>
  );
};

export default Loader;