import React, { useState, useEffect, useRef } from 'react';

const Header = ({ lang, toggleLanguage, isDarkMode, toggleTheme, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const scrollStopTimer = useRef(null);

  const isKhmer = lang === 'ភាសាខ្មែរ' || lang === 'Khmer' || lang === 'km';
  const currentFontClass = isKhmer ? 'font-khmer' : 'font-sans';

  const navHrefs = {
    home: '#home',
    about: '#about',
    skills: '#skills',
    services: '#services',
    projects: '#projects',
    education: '#experience',
    contact: '#contact',
  };

  const rawNavLinks = Array.isArray(t?.nav)
    ? t.nav
    : Object.entries(t?.nav || {}).map(([key, name]) => ({
        name,
        href: navHrefs[key] || `#${key}`,
      }));

  const hasServices = rawNavLinks.some(
    (link) => link.href === '#services' || link.href === '#service'
  );

  const navLinks = hasServices
    ? rawNavLinks
    : (() => {
        const list = [...rawNavLinks];
        const serviceItem = {
          name: isKhmer ? 'សេវាកម្ម' : 'Services',
          href: '#services',
        };
        const skillsIndex = list.findIndex((item) => item.href === '#skills');
        if (skillsIndex !== -1) {
          list.splice(skillsIndex + 1, 0, serviceItem);
        } else {
          list.push(serviceItem);
        }
        return list;
      })();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Active section detection
      const scrollPosition = currentScrollY + 130;
      for (const link of navLinks) {
        const targetId = link.href.replace('#', '');
        const section = document.getElementById(targetId);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href);
            break;
          }
        }
      }

      // ពេលកំពុងអូសចុះក្រោម -> បាត់; ពេលអូសឡើងលើ ឬឈប់អូស -> ចេញវិញ
      if (isOpen) {
        setIsVisible(true);
      } else if (currentScrollY <= 60) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 6) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current - 6) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;

      // ពេលឈប់អូស (ប្រហែល 250ms) ឱ្យចេញមកវិញ
      if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
      scrollStopTimer.current = setTimeout(() => {
        setIsVisible(true);
      }, 250);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    };
  }, [navLinks, isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const iconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const ThemeIcon = ({ dark }) =>
    dark ? (
      <span className="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center shadow-2xs">
        <svg {...iconProps} className="w-[16px] h-[16px]">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      </span>
    ) : (
      <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-2xs">
        <svg {...iconProps} className="w-[16px] h-[16px]">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </span>
    );

  const getNavColorStyles = (href) => {
    const palette = {
      '#home': {
        badgeBg: 'bg-sky-600 text-white',
        activeNav: isDarkMode
          ? 'border-sky-500/40 bg-sky-500/15 text-sky-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#about': {
        badgeBg: 'bg-violet-600 text-white',
        activeNav: isDarkMode
          ? 'border-violet-500/40 bg-violet-500/15 text-violet-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#skills': {
        badgeBg: 'bg-emerald-600 text-white',
        activeNav: isDarkMode
          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#services': {
        badgeBg: 'bg-indigo-600 text-white',
        activeNav: isDarkMode
          ? 'border-indigo-500/40 bg-indigo-500/15 text-indigo-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#service': {
        badgeBg: 'bg-indigo-600 text-white',
        activeNav: isDarkMode
          ? 'border-indigo-500/40 bg-indigo-500/15 text-indigo-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#projects': {
        badgeBg: 'bg-amber-600 text-white',
        activeNav: isDarkMode
          ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#experience': {
        badgeBg: 'bg-cyan-600 text-white',
        activeNav: isDarkMode
          ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#education': {
        badgeBg: 'bg-cyan-600 text-white',
        activeNav: isDarkMode
          ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#education-experience': {
        badgeBg: 'bg-cyan-600 text-white',
        activeNav: isDarkMode
          ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
      '#contact': {
        badgeBg: 'bg-rose-600 text-white',
        activeNav: isDarkMode
          ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      },
    };

    return (
      palette[href] || {
        badgeBg: 'bg-sky-600 text-white',
        activeNav: isDarkMode
          ? 'border-sky-500/40 bg-sky-500/15 text-sky-300'
          : 'border-amber-300/90 bg-[#fdf3e3] text-[#9a4e00]',
      }
    );
  };

  const getNavLinkIcon = (href) => {
    let icon = null;
    const style = getNavColorStyles(href);

    switch (href) {
      case '#home':
        icon = (
          <>
            <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
            <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </>
        );
        break;
      case '#about':
        icon = (
          <>
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </>
        );
        break;
      case '#skills':
        icon = (
          <>
            <path d="m18 16 4-4-4-4" />
            <path d="m6 8-4 4 4 4" />
            <path d="m14.5 4-5 16" />
          </>
        );
        break;
      case '#services':
      case '#service':
        icon = (
          <>
            <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
            <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
            <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
          </>
        );
        break;
      case '#projects':
        icon = (
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        );
        break;
      case '#experience':
      case '#education':
      case '#education-experience':
        icon = (
          <>
            <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            <rect width="20" height="14" x="2" y="6" rx="2" />
          </>
        );
        break;
      case '#contact':
        icon = (
          <>
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </>
        );
        break;
      default:
        icon = (
          <>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </>
        );
    }

    return (
      <span
        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-transform duration-200 group-hover:scale-105 ${style.badgeBg}`}
      >
        <svg {...iconProps} className="w-[15px] h-[15px] text-white">
          {icon}
        </svg>
      </span>
    );
  };

  const getFlagUrl = (currentLang) =>
    currentLang === 'English'
      ? 'https://flagcdn.com/w40/gb.png'
      : 'https://flagcdn.com/w40/kh.png';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${currentFontClass} ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      } ${isDarkMode ? 'text-zinc-100' : 'text-zinc-900'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2">
        {/* Desktop Unified Bar */}
        <div
          className={`hidden lg:flex w-full min-w-0 items-center justify-between gap-1.5 p-1.5 rounded-2xl border backdrop-blur-xl transition-colors duration-200 ${
            isDarkMode
              ? 'bg-zinc-900/85 border-zinc-800/85 shadow-lg shadow-black/25'
              : 'bg-[#f8f9fa]/95 border-zinc-200/90 shadow-xs'
          }`}
        >
          <nav
            aria-label="Main Navigation"
            className="flex flex-1 min-w-0 items-center justify-between gap-1"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              const style = getNavColorStyles(link.href);

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveSection(link.href)}
                  className={`group flex-1 min-w-0 flex items-center justify-center gap-1.5 text-[13px] xl:text-[13.5px] font-semibold px-2 py-1.5 rounded-xl border whitespace-nowrap cursor-pointer select-none transition-all duration-200 ${
                    isActive
                      ? `${style.activeNav} shadow-2xs`
                      : isDarkMode
                      ? 'border-transparent text-zinc-300 hover:text-white hover:bg-zinc-800/60'
                      : 'border-transparent text-zinc-700 hover:text-zinc-950 hover:bg-white/80'
                  }`}
                >
                  {getNavLinkIcon(link.href)}
                  <span className="truncate">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Divider */}
          <div
            className={`h-6 w-px mx-1 shrink-0 ${
              isDarkMode ? 'bg-zinc-800' : 'bg-zinc-300/80'
            }`}
          />

          {/* Theme Button */}
          <button
            onClick={toggleTheme}
            type="button"
            aria-label="Toggle theme"
            className={`flex items-center justify-center p-1 rounded-xl border shrink-0 cursor-pointer select-none transition-all duration-200 active:scale-95 ${
              isDarkMode
                ? 'bg-[#18181b] border-zinc-700/80 hover:border-zinc-600'
                : 'bg-white border-zinc-200/90 hover:border-zinc-300 shadow-2xs'
            }`}
          >
            <ThemeIcon dark={isDarkMode} />
          </button>

          {/* Language Button */}
          <button
            onClick={toggleLanguage}
            type="button"
            aria-label="Toggle language"
            className={`flex items-center gap-2 text-xs xl:text-sm font-semibold px-3 py-1.5 rounded-xl border shrink-0 whitespace-nowrap cursor-pointer select-none transition-all duration-200 active:scale-95 ${
              isDarkMode
                ? 'bg-[#18181b] border-zinc-700/80 text-zinc-100 hover:border-zinc-600'
                : 'bg-white border-zinc-200/90 text-zinc-800 hover:border-zinc-300 shadow-2xs'
            }`}
          >
            <img
              src={getFlagUrl(lang)}
              alt={`${lang} flag`}
              className="w-5 h-3.5 object-cover rounded-[3px] ring-1 ring-black/15"
            />
            <span>{lang}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div
          className={`flex lg:hidden items-center justify-between w-full gap-2 px-3 py-2 rounded-2xl border backdrop-blur-xl ${
            isDarkMode
              ? 'bg-zinc-900/90 border-zinc-800'
              : 'bg-white/95 border-zinc-200 shadow-2xs'
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-wider opacity-70 px-1">
            {isKhmer ? 'ម៉ឺនុយ' : 'Menu'}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle theme"
              className={`flex items-center justify-center p-1.5 rounded-xl border cursor-pointer select-none transition-colors duration-200 ${
                isDarkMode
                  ? 'bg-zinc-900 border-zinc-800'
                  : 'bg-white border-zinc-200'
              }`}
            >
              <ThemeIcon dark={isDarkMode} />
            </button>

            <button
              onClick={toggleLanguage}
              type="button"
              aria-label="Toggle language"
              className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 h-9 rounded-xl border cursor-pointer select-none transition-colors duration-200 ${
                isDarkMode
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-200'
                  : 'bg-white border-zinc-200 text-zinc-700'
              }`}
            >
              <img
                src={getFlagUrl(lang)}
                alt={`${lang} flag`}
                className="w-4 h-3 object-cover rounded-[2px] ring-1 ring-black/15"
              />
              <span>{lang === 'English' ? 'EN' : 'ខ្មែរ'}</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className={`p-1.5 rounded-xl border cursor-pointer select-none transition-all duration-200 ${
                isDarkMode
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-200'
                  : 'bg-white border-zinc-200 text-zinc-800'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-white shadow-2xs ${
                  isOpen ? 'bg-rose-600' : 'bg-sky-600'
                }`}
              >
                <svg {...iconProps} className="w-[16px] h-[16px] text-white">
                  {isOpen ? (
                    <>
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </>
                  ) : (
                    <>
                      <line x1="4" x2="20" y1="7" y2="7" />
                      <line x1="4" x2="20" y1="12" y2="12" />
                      <line x1="4" x2="20" y1="17" y2="17" />
                    </>
                  )}
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div
            className={`lg:hidden mt-2 rounded-2xl border px-3 py-3 space-y-1 backdrop-blur-xl ${
              isDarkMode
                ? 'bg-[#09090b]/95 border-zinc-800/90 shadow-xl'
                : 'bg-white/95 border-zinc-200/90 shadow-lg'
            }`}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              const style = getNavColorStyles(link.href);

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveSection(link.href);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 text-[15px] font-semibold py-2.5 px-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                    isActive
                      ? `${style.activeNav} font-bold`
                      : isDarkMode
                      ? 'border-transparent text-zinc-300 hover:text-white hover:bg-zinc-800/60'
                      : 'border-transparent text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100/80'
                  }`}
                >
                  {getNavLinkIcon(link.href)}
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;