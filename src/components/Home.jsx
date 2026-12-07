import React, { useState, useEffect } from 'react';
import profileImage from '../assets/images/Myself1.png';
import TechIcon from './TechIcon';

const Home = ({ t, isDarkMode, lang }) => {
  const fullName = 'Mao Sokchea';
  const [displayedName, setDisplayedName] = useState('');

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timer;

    const typeEffect = () => {
      if (!isDeleting) {
        setDisplayedName(fullName.substring(0, index + 1));
        index++;

        if (index === fullName.length) {
          timer = setTimeout(() => {
            isDeleting = true;
            typeEffect();
          }, 2200);
          return;
        }
      } else {
        setDisplayedName(fullName.substring(0, index - 1));
        index--;

        if (index === 0) {
          isDeleting = false;
        }
      }

      const speed = isDeleting ? 65 : 110;
      timer = setTimeout(typeEffect, speed);
    };

    timer = setTimeout(typeEffect, 150);
    return () => clearTimeout(timer);
  }, []);

  const isKhmer = lang === 'ភាសាខ្មែរ' || lang === 'Khmer' || lang === 'km';
  const currentFontClass = isKhmer ? 'font-khmer' : 'font-sans';

  const aiIconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const buttonIconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const statusText = isKhmer
    ? 'បើកទទួលគម្រោងថ្មីៗ & ការងារ'
    : 'Available for new opportunities';

  const roleTitle = isKhmer
    ? 'Junior Backend Developer (Python) & Full-Stack'
    : t?.welcomeTitle || 'Junior Backend Developer (Python) & Full-Stack';

  const roleSubtitle = isKhmer
    ? 'ខ្ញុំគឺជា Developer ដែលផ្តោតលើការបង្កើត Backend APIs ជាមួយ Python FastAPI និង Laravel រួមផ្សំជាមួយ Frontend React, Tailwind CSS និងមូលដ្ឋានទិន្នន័យ PostgreSQL & MySQL យ៉ាងរលូន។'
    : t?.welcomeSubtitle ||
      'Passionate developer focused on building scalable Backend APIs with Python FastAPI and Laravel, paired with clean frontends using React, Tailwind CSS, and PostgreSQL & MySQL.';

  const viewProjectsText = isKhmer ? 'មើលគម្រោង' : t?.viewProjects || 'View Projects';
  const contactText = isKhmer ? 'ទាក់ទងខ្ញុំ' : t?.contactMe || 'Get in Touch';
  const coreTechLabel = isKhmer ? 'បច្ចេកវិទ្យាស្នូល' : 'Core Technologies';

  const techStack = [
    { name: 'React', url: 'https://react.dev' },
    { name: 'FastAPI', url: 'https://fastapi.tiangolo.com' },
    { name: 'Laravel', url: 'https://laravel.com' },
    { name: 'Tailwind CSS', url: 'https://tailwindcss.com' },
    { name: 'Python', url: 'https://www.python.org' },
    { name: 'MySQL', url: 'https://www.mysql.com' },
    { name: 'PostgreSQL', url: 'https://www.postgresql.org' },
  ];

  const radius = 138;

  const aiIconStyle = isDarkMode
    ? 'text-indigo-400/25'
    : 'text-indigo-600/20';

  return (
    <section
      id="home"
      className={`relative overflow-hidden py-20 md:py-28 transition-colors duration-200 ${currentFontClass} ${
        isDarkMode ? 'bg-[#0c0c0e] text-white' : 'bg-[#f8faff] text-zinc-900'
      }`}
    >
      {/* Background & Profile Animations */}
      <style>{`
        @keyframes profileGentleFloat {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-10px) scale(1.012);
          }
        }
        .profile-motion-img {
          animation: profileGentleFloat 5.2s ease-in-out infinite;
          will-change: transform;
          transition: transform 300ms ease-out;
        }
        .profile-motion-img:hover {
          transform: translateY(-12px) scale(1.025);
        }

        @keyframes aiFloatBg {
          0%, 100% {
            transform: translateY(0px) rotate(var(--rot, 0deg));
          }
          50% {
            transform: translateY(-10px) rotate(calc(var(--rot, 0deg) + 4deg));
          }
        }
        @keyframes aiPulseSoft {
          0%, 100% {
            opacity: 0.7;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.03);
          }
        }
        @keyframes aiSpinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .ai-bg-float-1 {
          --rot: -12deg;
          animation: aiFloatBg 5.5s ease-in-out infinite;
          will-change: transform;
        }
        .ai-bg-float-2 {
          --rot: 12deg;
          animation: aiFloatBg 6.2s ease-in-out 0.8s infinite;
          will-change: transform;
        }
        .ai-bg-float-3 {
          --rot: -6deg;
          animation: aiFloatBg 6.8s ease-in-out 1.4s infinite;
          will-change: transform;
        }
        .ai-bg-pulse {
          animation: aiPulseSoft 4.5s ease-in-out infinite;
          will-change: transform, opacity;
        }
        .ai-ring-spin {
          transform-origin: 300px 300px;
          animation: aiSpinSlow 45s linear infinite;
          will-change: transform;
        }
      `}</style>

      {/* Background Layer with Animated AI Technology Illustrations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        {/* Soft AI Ambient Glows */}
        <div
          className={`ai-bg-pulse absolute -top-24 left-1/4 h-[380px] w-[560px] -translate-x-1/2 rounded-full blur-[130px] ${
            isDarkMode ? 'bg-indigo-600/15' : 'bg-indigo-500/10'
          }`}
        />
        <div
          className={`ai-bg-pulse absolute bottom-0 right-1/5 h-[360px] w-[480px] rounded-full blur-[130px] ${
            isDarkMode ? 'bg-cyan-500/15' : 'bg-sky-400/10'
          }`}
        />

        {/* Subtle Dot Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: isDarkMode
              ? 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)'
              : 'radial-gradient(rgba(79, 70, 229, 0.11) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Large AI Neural Network / Ring Graphic Behind Profile Area */}
        <svg
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`hidden sm:block absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] ${
            isDarkMode ? 'text-indigo-400/15' : 'text-indigo-600/15'
          }`}
          aria-hidden="true"
        >
          <g className="ai-ring-spin">
            <circle
              cx="300"
              cy="300"
              r="235"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeDasharray="6 8"
            />
            <circle cx="300" cy="65" r="5" fill="currentColor" />
            <circle cx="535" cy="300" r="5" fill="currentColor" />
            <circle cx="300" cy="535" r="5" fill="currentColor" />
            <circle cx="65" cy="300" r="5" fill="currentColor" />
          </g>
          <circle
            cx="300"
            cy="300"
            r="175"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line x1="150" y1="180" x2="300" y2="300" stroke="currentColor" strokeWidth="1.1" />
          <line x1="450" y1="180" x2="300" y2="300" stroke="currentColor" strokeWidth="1.1" />
          <line x1="150" y1="420" x2="300" y2="300" stroke="currentColor" strokeWidth="1.1" />
          <line x1="450" y1="420" x2="300" y2="300" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="150" cy="180" r="6" fill="currentColor" />
          <circle cx="450" cy="180" r="6" fill="currentColor" />
          <circle cx="150" cy="420" r="6" fill="currentColor" />
          <circle cx="450" cy="420" r="6" fill="currentColor" />
          <circle cx="300" cy="300" r="10" fill="currentColor" />
        </svg>

        {/* 1. AI Sparkles / Intelligence (Top Left) */}
        <svg
          {...aiIconProps}
          className={`ai-bg-float-1 hidden sm:block absolute top-14 left-10 w-16 h-16 ${aiIconStyle}`}
          aria-hidden="true"
        >
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
          <path d="M20 3v4" />
          <path d="M22 5h-4" />
        </svg>

        {/* 2. AI Bot / Assistant (Top Right) */}
        <svg
          {...aiIconProps}
          className={`ai-bg-float-2 hidden sm:block absolute top-14 right-14 w-16 h-16 ${aiIconStyle}`}
          aria-hidden="true"
        >
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path d="M15 13v2" />
          <path d="M9 13v2" />
        </svg>

        {/* 3. AI Brain / Cognition (Mid Left) */}
        <svg
          {...aiIconProps}
          className={`ai-bg-float-3 hidden lg:block absolute top-1/2 left-6 w-14 h-14 ${aiIconStyle}`}
          aria-hidden="true"
        >
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
          <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
        </svg>

        {/* 4. AI Chip / Neural Processor (Bottom Right) */}
        <svg
          {...aiIconProps}
          className={`ai-bg-float-1 hidden md:block absolute bottom-24 right-12 w-16 h-16 ${aiIconStyle}`}
          aria-hidden="true"
        >
          <rect width="14" height="14" x="5" y="5" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M9 1v4" />
          <path d="M15 1v4" />
          <path d="M9 19v4" />
          <path d="M15 19v4" />
          <path d="M1 9h4" />
          <path d="M1 15h4" />
          <path d="M19 9h4" />
          <path d="M19 15h4" />
        </svg>

        {/* 5. AI Network / Nodes (Bottom Left) */}
        <svg
          {...aiIconProps}
          className={`ai-bg-float-2 hidden sm:block absolute bottom-14 left-16 w-14 h-14 ${aiIconStyle}`}
          aria-hidden="true"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>

        {/* 6. AI Sparkle Accent (Upper Center-Right) */}
        <svg
          {...aiIconProps}
          className={`ai-bg-float-3 hidden xl:block absolute top-24 right-1/3 w-14 h-14 ${aiIconStyle}`}
          aria-hidden="true"
        >
          <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-14 lg:gap-16">
          {/* Left Side: Hero Copy + Circular Tech Orbit */}
          <div className="text-center lg:text-left max-w-2xl min-w-0 w-full">
            {/* Status Badge */}
            <div
              className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-semibold mb-7 border backdrop-blur-md transition-colors duration-200 ${
                isDarkMode
                  ? 'bg-zinc-900/85 border-zinc-800 text-zinc-200'
                  : 'bg-white/90 border-zinc-200/90 text-zinc-700 shadow-2xs'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <svg {...buttonIconProps} className="w-3 h-3 text-white">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>{statusText}</span>
            </div>

            {/* Greeting & Typewriter Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 min-h-[1.2em]">
              <span
                className={`bg-clip-text text-transparent bg-gradient-to-r ${
                  isDarkMode
                    ? 'from-white via-zinc-100 to-zinc-400'
                    : 'from-zinc-950 via-zinc-800 to-zinc-600'
                }`}
              >
                {displayedName}
              </span>
              <span className="text-primary font-light ml-1">|</span>
            </h1>

            {/* Role Title + Accent Divider */}
            <div className="inline-block mb-5">
              <p className="text-lg sm:text-xl font-bold text-primary tracking-wide">
                {roleTitle}
              </p>
              <div className="h-1 w-20 bg-gradient-to-r from-primary via-primary/50 to-transparent rounded-full mt-2 mx-auto lg:mx-0" />
            </div>

            {/* Bio Subtitle */}
            <p
              className={`text-sm sm:text-base mb-9 leading-relaxed max-w-xl mx-auto lg:mx-0 ${
                isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {roleSubtitle}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3.5 mb-12">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-primary hover:opacity-95 shadow-md shadow-primary/25 transition-all duration-200 select-none"
              >
                <span className="w-6 h-6 rounded-lg bg-white/20 text-white flex items-center justify-center shrink-0">
                  <svg {...buttonIconProps} className="w-3.5 h-3.5 text-white">
                    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
                  </svg>
                </span>
                <span>{viewProjectsText}</span>
              </a>

              <a
                href="#contact"
                className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold border backdrop-blur-sm transition-colors duration-200 select-none ${
                  isDarkMode
                    ? 'border-zinc-800 bg-zinc-900/75 text-zinc-200 hover:bg-zinc-800 hover:border-zinc-700'
                    : 'border-zinc-300 bg-white/90 text-zinc-800 hover:bg-zinc-100 hover:border-zinc-400 shadow-2xs'
                }`}
              >
                <span className="w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <svg {...buttonIconProps} className="w-3.5 h-3.5 text-white">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span>{contactText}</span>
              </a>
            </div>

            {/* Core Technologies - Circular Orbit Rotation */}
            <div className="pt-6 border-t border-dashed border-zinc-200 dark:border-zinc-800/80">
              <p
                className={`text-xs font-bold uppercase tracking-wider mb-4 ${
                  isDarkMode ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                {coreTechLabel}
              </p>

              <style>{`
                @keyframes orbitSpinCW {
                  from {
                    transform: rotate(0deg);
                  }
                  to {
                    transform: rotate(360deg);
                  }
                }
                @keyframes orbitSpinCCW {
                  from {
                    transform: rotate(360deg);
                  }
                  to {
                    transform: rotate(0deg);
                  }
                }
                .tech-orbit-wheel {
                  animation: orbitSpinCW 24s linear infinite;
                  will-change: transform;
                }
                .tech-orbit-upright {
                  animation: orbitSpinCCW 24s linear infinite;
                  will-change: transform;
                }
                .tech-orbit-container:hover .tech-orbit-wheel,
                .tech-orbit-container:hover .tech-orbit-upright {
                  animation-play-state: paused;
                }
              `}</style>

              <div className="tech-orbit-container relative mx-auto lg:mx-0 w-[340px] h-[340px] sm:w-[364px] sm:h-[364px] flex items-center justify-center">
                {/* Outer Circular Track Ring */}
                <div
                  className={`pointer-events-none absolute rounded-full border border-dashed ${
                    isDarkMode
                      ? 'w-[276px] h-[276px] border-zinc-800'
                      : 'w-[276px] h-[276px] border-zinc-300/90'
                  }`}
                />

                {/* Inner Subtle Ring */}
                <div
                  className={`pointer-events-none absolute rounded-full border ${
                    isDarkMode
                      ? 'w-[154px] h-[154px] border-zinc-800/80 bg-zinc-900/50'
                      : 'w-[154px] h-[154px] border-zinc-200/90 bg-white/80'
                  }`}
                />

                {/* Center Hub Label */}
                <div className="pointer-events-none relative z-10 text-center px-3">
                  <span className="block text-[10px] uppercase tracking-widest text-primary font-bold">
                    Stack
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      isDarkMode ? 'text-zinc-200' : 'text-zinc-800'
                    }`}
                  >
                    {techStack.length} Tools
                  </span>
                </div>

                {/* Rotating Circular Wheel */}
                <div className="tech-orbit-wheel absolute inset-0 flex items-center justify-center">
                  {techStack.map((tech, index) => {
                    const angleDeg = (360 / techStack.length) * index;
                    return (
                      <div
                        key={tech.name}
                        style={{
                          position: 'absolute',
                          transform: `rotate(${angleDeg}deg) translateY(-${radius}px) rotate(-${angleDeg}deg)`,
                        }}
                      >
                        <div className="tech-orbit-upright">
                          <a
                            href={tech.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`View official ${tech.name} documentation`}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border backdrop-blur-md transition-colors duration-200 select-none whitespace-nowrap ${
                              isDarkMode
                                ? 'border-zinc-800 bg-zinc-900/95 text-zinc-200 hover:border-primary hover:text-white shadow-sm'
                                : 'border-zinc-200 bg-white/95 text-zinc-800 hover:border-primary hover:text-zinc-950 shadow-xs'
                            }`}
                          >
                            <TechIcon
                              name={tech.name}
                              className="w-3.5 h-3.5 flex-shrink-0"
                            />
                            <span>{tech.name}</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Animated Clean Frameless Profile Showcase */}
          <div className="flex-shrink-0 relative flex items-center justify-center">
            <div className="relative w-64 sm:w-72 lg:w-80">
              <img
                src={profileImage}
                alt="Mao Sokchea"
                className="profile-motion-img w-full h-auto object-cover select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;