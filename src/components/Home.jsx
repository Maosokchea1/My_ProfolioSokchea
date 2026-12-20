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

  const radius = 122;

  return (
    <section
      id="home"
      className={`relative overflow-x-clip py-20 md:py-28 transition-colors duration-200 ${currentFontClass} ${
        isDarkMode
          ? 'bg-[#090d16] text-white'
          : 'bg-gradient-to-b from-slate-50 via-white to-slate-50/80 text-zinc-900'
      }`}
    >
      {/* Orbit Animations Only */}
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

      {/* Subtle Spotlight */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <div
          className={`absolute -top-32 right-0 h-[420px] w-[420px] rounded-full blur-[150px] ${
            isDarkMode ? 'bg-blue-600/12' : 'bg-blue-500/8'
          }`}
        />
        <div
          className={`absolute bottom-0 left-1/4 h-[280px] w-[380px] rounded-full blur-[150px] ${
            isDarkMode ? 'bg-sky-500/8' : 'bg-sky-400/6'
          }`}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-10">
          {/* Left Side: Hero Copy + Circular Tech Orbit */}
          <div className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left min-w-0 w-full">
            {/* Status Badge */}
            <div
              className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-semibold mb-7 border backdrop-blur-md transition-colors duration-200 ${
                isDarkMode
                  ? 'bg-slate-900/80 border-slate-800 text-slate-200'
                  : 'bg-white/90 border-slate-200/90 text-slate-700 shadow-2xs'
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
                    ? 'from-white via-slate-100 to-slate-400'
                    : 'from-slate-950 via-slate-800 to-slate-600'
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
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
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
                    ? 'border-slate-800 bg-slate-900/75 text-slate-200 hover:bg-slate-800 hover:border-slate-700'
                    : 'border-slate-300 bg-white/90 text-slate-800 hover:bg-slate-100 hover:border-slate-400 shadow-2xs'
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
            <div
              className={`pt-6 border-t border-dashed ${
                isDarkMode ? 'border-slate-800/80' : 'border-slate-200'
              }`}
            >
              <p
                className={`text-xs font-bold uppercase tracking-wider mb-6 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {coreTechLabel}
              </p>

              <div className="flex justify-center lg:justify-start py-2">
                <div className="tech-orbit-container relative w-[310px] h-[310px] sm:w-[330px] sm:h-[330px] flex items-center justify-center">
                  {/* Outer Circular Track Ring */}
                  <div
                    className={`pointer-events-none absolute rounded-full border border-dashed ${
                      isDarkMode
                        ? 'w-[244px] h-[244px] border-slate-800'
                        : 'w-[244px] h-[244px] border-slate-300/90'
                    }`}
                  />

                  {/* Inner Subtle Ring */}
                  <div
                    className={`pointer-events-none absolute rounded-full border ${
                      isDarkMode
                        ? 'w-[136px] h-[136px] border-slate-800/80 bg-slate-900/50'
                        : 'w-[136px] h-[136px] border-slate-200/90 bg-white/80'
                    }`}
                  />

                  {/* Center Hub Label */}
                  <div className="pointer-events-none relative z-10 text-center px-3">
                    <span className="block text-[10px] uppercase tracking-widest text-primary font-bold">
                      Stack
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        isDarkMode ? 'text-slate-200' : 'text-slate-800'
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
                                  ? 'border-slate-800 bg-slate-900/95 text-slate-200 hover:border-primary hover:text-white shadow-sm'
                                  : 'border-slate-200 bg-white/95 text-slate-800 hover:border-primary hover:text-slate-950 shadow-xs'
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
          </div>

          {/* Right Side: Static Clean Frameless Profile Showcase */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center lg:mt-4">
            <div className="relative w-64 sm:w-72 lg:w-80">
              <img
                src={profileImage}
                alt="Mao Sokchea"
                className="w-full h-auto object-cover select-none mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;