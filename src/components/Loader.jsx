import React, { useState, useEffect } from 'react';

const Loader = ({
  isDarkMode = false,
  lang = 'ភាសាខ្មែរ',
  fadeOut = false,
  onComplete,
}) => {
  const [progress, setProgress] = useState(1);
  const isKhmer = lang === 'ភាសាខ្មែរ' || lang === 'Khmer' || lang === 'km';

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 14);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100 && typeof onComplete === 'function') {
      const doneTimer = setTimeout(() => {
        onComplete();
      }, 250);
      return () => clearTimeout(doneTimer);
    }
  }, [progress, onComplete]);

  return (
    <div
      aria-live="polite"
      aria-busy="true"
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden select-none transition-all duration-700 ${
        fadeOut
          ? 'opacity-0 scale-105 pointer-events-none'
          : 'opacity-100 scale-100'
      } ${
        isDarkMode ? 'bg-[#060608] text-zinc-100' : 'bg-[#faf8f3] text-zinc-900'
      } ${isKhmer ? 'font-khmer' : 'font-sans'}`}
    >
      <style>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverseSlow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulsePower {
          0%, 100% { transform: scale(1); filter: brightness(1); }
          50% { transform: scale(1.05); filter: brightness(1.15); }
        }
        @keyframes auraPing {
          0%, 100% { transform: scale(0.95); opacity: 0.45; }
          50% { transform: scale(1.12); opacity: 0.85; }
        }
        @keyframes shimmerMove {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-spin-slow {
          animation: spinSlow 22s linear infinite;
        }
        .animate-spin-reverse-slow {
          animation: spinReverseSlow 15s linear infinite;
        }
        .animate-pulse-power {
          animation: pulsePower 2.4s ease-in-out infinite;
        }
        .animate-aura-ping {
          animation: auraPing 3s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmerMove 1.5s ease-in-out infinite;
        }
      `}</style>

      {/* ក្រឡាចត្រង្គផ្ទៃខាងក្រោយស្រាលៗ */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `radial-gradient(${
            isDarkMode ? '#fbbf24' : '#92400e'
          } 1px, transparent 1px)`,
          backgroundSize: '26px 26px',
        }}
      />

      {/* ពន្លឺថាមពលមាស និងបៃតងត្បូងមរកត */}
      <div
        className={`animate-aura-ping pointer-events-none absolute h-[400px] w-[400px] rounded-full blur-[105px] ${
          isDarkMode ? 'bg-amber-500/25' : 'bg-amber-400/35'
        }`}
      />
      <div
        className={`pointer-events-none absolute -translate-y-8 h-[260px] w-[260px] rounded-full blur-[80px] ${
          isDarkMode ? 'bg-emerald-500/20' : 'bg-emerald-500/25'
        }`}
      />

      {/* កណ្តាល៖ Backend / API / Code Core Emblem + រង្វង់ថាមពល */}
      <div className="relative z-10 flex flex-col items-center px-6">
        <div className="relative flex h-60 w-60 items-center justify-center">
          {/* រង្វង់ខាងក្រៅវិលយឺតៗ */}
          <div
            className={`animate-spin-slow pointer-events-none absolute inset-0 rounded-full border-2 border-dashed ${
              isDarkMode ? 'border-amber-400/45' : 'border-amber-600/45'
            }`}
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_12px_#f59e0b]" />
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
          </div>

          {/* រង្វង់ទី២ វិលបញ្ច្រាស */}
          <div
            className={`animate-spin-reverse-slow pointer-events-none absolute inset-4 rounded-full border ${
              isDarkMode ? 'border-amber-500/35' : 'border-amber-700/30'
            }`}
          >
            <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#fbbf24]" />
          </div>

          {/* ផ្ទៃមូលកញ្ចក់ខាងក្នុង */}
          <div
            className={`pointer-events-none absolute inset-8 rounded-full border backdrop-blur-md ${
              isDarkMode
                ? 'bg-zinc-900/75 border-amber-400/25 shadow-[inset_0_0_30px_rgba(245,158,11,0.16)]'
                : 'bg-white/85 border-amber-500/30 shadow-[inset_0_0_30px_rgba(245,158,11,0.18)]'
            }`}
          />

          {/* និមិត្តសញ្ញា Backend / API / Code Core មានអំណាច */}
          <div className="animate-pulse-power relative z-10 flex h-40 w-40 items-center justify-center">
            <svg
              viewBox="0 0 180 180"
              className={`h-full w-full ${
                isDarkMode
                  ? 'drop-shadow-[0_0_22px_rgba(245,158,11,0.55)]'
                  : 'drop-shadow-[0_8px_20px_rgba(180,83,9,0.32)]'
              }`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Powerful Backend API Code Core"
            >
              <defs>
                <linearGradient
                  id="powerGold"
                  x1="20"
                  y1="15"
                  x2="160"
                  y2="165"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#fef9c3" />
                  <stop offset="35%" stopColor="#facc15" />
                  <stop offset="75%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>

                <linearGradient
                  id="powerEmerald"
                  x1="35"
                  y1="30"
                  x2="145"
                  y2="150"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="55%" stopColor="#059669" />
                  <stop offset="100%" stopColor="#064e3b" />
                </linearGradient>
              </defs>

              {/* ខ្សែតភ្ជាប់ API Nodes ជុំវិញ */}
              <line
                x1="90"
                y1="10"
                x2="90"
                y2="26"
                stroke="url(#powerGold)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="90"
                y1="154"
                x2="90"
                y2="170"
                stroke="url(#powerEmerald)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="10"
                y1="90"
                x2="26"
                y2="90"
                stroke="url(#powerEmerald)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="154"
                y1="90"
                x2="170"
                y2="90"
                stroke="url(#powerGold)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* ស៊ុមឆកោនទី១ (Outer Power Hexagon) */}
              <polygon
                points="90,22 148,56 148,124 90,158 32,124 32,56"
                stroke="url(#powerGold)"
                strokeWidth="3.4"
                strokeLinejoin="round"
                fill={
                  isDarkMode ? 'rgba(24,24,27,0.82)' : 'rgba(255,255,255,0.75)'
                }
              />

              {/* ស៊ុមឆកោនទី២ ខាងក្នុង (Inner Core Hexagon) */}
              <polygon
                points="90,36 135,63 135,117 90,144 45,117 45,63"
                stroke="url(#powerEmerald)"
                strokeWidth="1.8"
                strokeDasharray="5 4"
                strokeLinejoin="round"
              />

              {/* រង្វង់ Core កណ្តាល */}
              <circle
                cx="90"
                cy="90"
                r="31"
                stroke="url(#powerGold)"
                strokeWidth="2"
                fill={
                  isDarkMode
                    ? 'rgba(245,158,11,0.08)'
                    : 'rgba(245,158,11,0.1)'
                }
              />

              {/* ចំណុច Node ពន្លឺនៅកំពូលឆកោន */}
              <circle cx="90" cy="22" r="4.5" fill="#facc15" />
              <circle cx="90" cy="158" r="4.5" fill="#10b981" />
              <circle cx="148" cy="56" r="4" fill="#fbbf24" />
              <circle cx="148" cy="124" r="4" fill="#34d399" />
              <circle cx="32" cy="56" r="4" fill="#34d399" />
              <circle cx="32" cy="124" r="4" fill="#fbbf24" />

              {/* Code Brackets < / > រឹងមាំនៅកណ្តាល */}
              <path
                d="M72 75 L56 90 L72 105"
                stroke="url(#powerGold)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M108 75 L124 90 L108 105"
                stroke="url(#powerGold)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M97 69 L83 111"
                stroke="url(#powerEmerald)"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Badge តំណែង Core + ឈ្មោះ + តួនាទី */}
        <div className="mt-4 text-center">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-widest uppercase mb-2 ${
              isDarkMode
                ? 'bg-amber-500/10 border-amber-400/30 text-amber-300'
                : 'bg-amber-500/10 border-amber-700/25 text-amber-800'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>BACKEND CORE · API ENGINE</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-amber-400 via-yellow-500 to-emerald-500 bg-clip-text text-transparent">
            Mao Sokchea
          </h2>

          <p
            className={`mt-1.5 text-xs sm:text-[13px] font-semibold tracking-wider uppercase ${
              isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
            }`}
          >
            {isKhmer
              ? 'អ្នកអភិវឌ្ឍន៍ Backend · Python និង Laravel'
              : 'Junior Backend Developer · Python & Laravel'}
          </p>
        </div>

        {/* ប្រអប់ភាគរយ និង Progress Bar */}
        <div
          className={`mt-6 w-64 sm:w-72 rounded-2xl border p-3.5 backdrop-blur-md transition-colors ${
            isDarkMode
              ? 'bg-zinc-900/80 border-zinc-800 shadow-xl shadow-black/40'
              : 'bg-white/90 border-amber-900/15 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className={isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}>
              {isKhmer ? 'កំពុងរៀបចំទំព័រ...' : 'Preparing portfolio...'}
            </span>
            <span
              className={`font-extrabold tabular-nums text-sm ${
                isDarkMode ? 'text-amber-400' : 'text-amber-700'
              }`}
            >
              {progress}%
            </span>
          </div>

          <div
            className={`relative h-2 w-full overflow-hidden rounded-full ${
              isDarkMode ? 'bg-zinc-800' : 'bg-amber-950/10'
            }`}
          >
            <div
              className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-red-500 transition-all duration-75"
              style={{ width: `${progress}%` }}
            >
              <span className="animate-shimmer absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;