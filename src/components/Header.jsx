import React, { useState, useEffect } from 'react';

const Header = ({ lang, toggleLanguage, isDarkMode, toggleTheme, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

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

  // រៀបចំបញ្ជី Navigation និងធានាថាមាន Services បើក្នុង t.nav មិនទាន់បានដាក់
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
      const scrollPosition = window.scrollY + 120;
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
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  /* =========================================================
     ⭐ Static Clean Icons with Solid Color Badges & White Icon
     ========================================================= */

  const iconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  // --- Theme Icon (Solid Badge + White Icon) ---
  const ThemeIcon = ({ dark }) =>
    dark ? (
      <span className="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center shadow-xs">
        <svg {...iconProps} className="w-[17px] h-[17px]">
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
      <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs">
        <svg {...iconProps} className="w-[17px] h-[17px]">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </span>
    );

  // --- Solid Badge Color Palette per Section ---
  const getNavColorStyles = (href) => {
    const palette = {
      '#home': {
        badgeBg: 'bg-sky-600 text-white',
        activeNav: isDarkMode
          ? 'border-sky-500/40 bg-sky-500/10 text-sky-400'
          : 'border-sky-500/35 bg-sky-500/10 text-sky-700',
      },
      '#about': {
        badgeBg: 'bg-violet-600 text-white',
        activeNav: isDarkMode
          ? 'border-violet-500/40 bg-violet-500/10 text-violet-400'
          : 'border-violet-500/35 bg-violet-500/10 text-violet-700',
      },
      '#skills': {
        badgeBg: 'bg-emerald-600 text-white',
        activeNav: isDarkMode
          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
          : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700',
      },
      '#services': {
        badgeBg: 'bg-indigo-600 text-white',
        activeNav: isDarkMode
          ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-400'
          : 'border-indigo-500/35 bg-indigo-500/10 text-indigo-700',
      },
      '#service': {
        badgeBg: 'bg-indigo-600 text-white',
        activeNav: isDarkMode
          ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-400'
          : 'border-indigo-500/35 bg-indigo-500/10 text-indigo-700',
      },
      '#projects': {
        badgeBg: 'bg-amber-600 text-white',
        activeNav: isDarkMode
          ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
          : 'border-amber-500/35 bg-amber-500/10 text-amber-700',
      },
      '#experience': {
        badgeBg: 'bg-cyan-600 text-white',
        activeNav: isDarkMode
          ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400'
          : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-700',
      },
      '#education': {
        badgeBg: 'bg-cyan-600 text-white',
        activeNav: isDarkMode
          ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400'
          : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-700',
      },
      '#education-experience': {
        badgeBg: 'bg-cyan-600 text-white',
        activeNav: isDarkMode
          ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400'
          : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-700',
      },
      '#contact': {
        badgeBg: 'bg-rose-600 text-white',
        activeNav: isDarkMode
          ? 'border-rose-500/40 bg-rose-500/10 text-rose-400'
          : 'border-rose-500/35 bg-rose-500/10 text-rose-700',
      },
    };

    return (
      palette[href] || {
        badgeBg: 'bg-primary text-white',
        activeNav: 'border-primary/40 bg-primary/10 text-primary',
      }
    );
  };

  // --- Static Navigation Icon (White Icon on Colored Badge) ---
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
        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-xs ${style.badgeBg}`}
      >
        <svg {...iconProps} className="w-[16px] h-[16px] text-white">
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
      className={`fixed top-0 left-0 w-full backdrop-blur-md z-50 transition-colors duration-200 border-b ${currentFontClass} ${
        isDarkMode
          ? 'bg-[#0c0c0e]/95 border-zinc-800/80 text-white'
          : 'bg-white/95 border-zinc-200 text-zinc-900 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="#home"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight inline-block cursor-pointer select-none"
            >
              PORTFOLIO<span className="text-primary">.</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              const style = getNavColorStyles(link.href);

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveSection(link.href)}
                  className={`flex items-center gap-2 text-[14.5px] font-semibold px-3 py-2 rounded-xl border cursor-pointer select-none transition-colors duration-200 ${
                    isActive
                      ? `${style.activeNav} shadow-xs`
                      : isDarkMode
                      ? 'border-transparent text-zinc-300 hover:text-white hover:bg-zinc-800/70'
                      : 'border-transparent text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  {getNavLinkIcon(link.href)}
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Controls: Theme & Language */}
          <div className="hidden lg:flex items-center space-x-2.5">
            <button
              onClick={toggleTheme}
              type="button"
              className={`flex items-center justify-center p-1.5 rounded-xl border cursor-pointer select-none transition-colors duration-200 ${
                isDarkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300'
              }`}
              aria-label="Toggle theme"
            >
              <ThemeIcon dark={isDarkMode} />
            </button>

            <button
              onClick={toggleLanguage}
              type="button"
              className={`flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-xl border cursor-pointer select-none transition-colors duration-200 ${
                isDarkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300'
              }`}
              aria-label="Toggle language"
            >
              <img
                src={getFlagUrl(lang)}
                alt={`${lang} flag`}
                className="w-5 h-3.5 object-cover rounded-xs ring-1 ring-black/10"
              />
              <span>{lang}</span>
            </button>
          </div>

          {/* Mobile Quick Controls */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleTheme}
              type="button"
              className={`p-1.5 rounded-xl border cursor-pointer select-none transition-colors duration-200 ${
                isDarkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-700'
              }`}
              aria-label="Toggle theme"
            >
              <ThemeIcon dark={isDarkMode} />
            </button>

            <button
              onClick={toggleLanguage}
              type="button"
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border cursor-pointer select-none transition-colors duration-200 ${
                isDarkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-700'
              }`}
              aria-label="Toggle language"
            >
              <img
                src={getFlagUrl(lang)}
                alt={`${lang} flag`}
                className="w-4.5 h-3 object-cover rounded-xs ring-1 ring-black/10"
              />
              <span>{lang === 'English' ? 'EN' : 'ខ្មែរ'}</span>
            </button>

            {/* Mobile Hamburger / Close */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              aria-expanded={isOpen}
              className={`p-1.5 rounded-xl border cursor-pointer select-none transition-colors duration-200 ${
                isDarkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-700'
              }`}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-white shadow-xs ${
                  isOpen ? 'bg-rose-600' : 'bg-sky-600'
                }`}
              >
                <svg {...iconProps} className="w-[17px] h-[17px] text-white">
                  {isOpen ? (
                    <>
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </>
                  ) : (
                    <>
                      <line x1="4" x2="20" y1="6" y2="6" />
                      <line x1="4" x2="20" y1="12" y2="12" />
                      <line x1="4" x2="20" y1="18" y2="18" />
                    </>
                  )}
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          className={`lg:hidden border-b px-4 py-4 space-y-1.5 ${
            isDarkMode ? 'bg-[#0c0c0e] border-zinc-800' : 'bg-white border-zinc-200'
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
                className={`flex items-center gap-3 font-semibold text-[15.5px] py-3 px-4 rounded-xl border cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? `${style.activeNav} font-bold`
                    : isDarkMode
                    ? 'border-transparent text-zinc-300 hover:text-white hover:bg-zinc-800'
                    : 'border-transparent text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                {getNavLinkIcon(link.href)}
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Header;