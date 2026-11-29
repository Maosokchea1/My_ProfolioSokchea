import React, { useEffect, useState } from 'react';

const iconPaths = {
  '#home': (
    <>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  '#about': (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  '#skills': (
    <>
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </>
  ),
  '#experience': (
    <>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </>
  ),
  '#projects': (
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  ),
  '#contact': (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
};

const badgeColors = {
  '#home': 'bg-sky-600 text-white',
  '#about': 'bg-violet-600 text-white',
  '#skills': 'bg-emerald-600 text-white',
  '#experience': 'bg-cyan-600 text-white',
  '#projects': 'bg-amber-600 text-white',
  '#contact': 'bg-rose-600 text-white',
};

const activeTabStyles = {
  '#home': 'border-sky-500/40 bg-sky-500/10 text-sky-500',
  '#about': 'border-violet-500/40 bg-violet-500/10 text-violet-500',
  '#skills': 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500',
  '#experience': 'border-cyan-500/40 bg-cyan-500/10 text-cyan-500',
  '#projects': 'border-amber-500/40 bg-amber-500/10 text-amber-500',
  '#contact': 'border-rose-500/40 bg-rose-500/10 text-rose-500',
};

const fallbackLabels = {
  '#home': 'Home',
  '#about': 'About',
  '#skills': 'Skills',
  '#experience': 'Experience',
  '#projects': 'Projects',
  '#contact': 'Contact',
};

const shortKhmerLabels = {
  '#home': 'ទំព័រដើម',
  '#about': 'អំពីខ្ញុំ',
  '#skills': 'ជំនាញ',
  '#experience': 'ប្រវត្តិ',
  '#projects': 'គម្រោង',
  '#contact': 'ទំនាក់ទំនង',
};

const BottomNav = ({ t, isDarkMode, lang }) => {
  const [active, setActive] = useState('#home');

  const navHrefs = {
    home: '#home',
    about: '#about',
    skills: '#skills',
    education: '#experience',
    projects: '#projects',
    contact: '#contact',
  };

  const links = Array.isArray(t?.nav)
    ? t.nav
    : Object.entries(t?.nav || {}).map(([key, name]) => ({
        name,
        href: navHrefs[key] || `#${key}`,
      }));

  const safeLinks = links.length
    ? links
    : Object.entries(fallbackLabels).map(([href, name]) => ({ href, name }));

  const isKhmer = lang === 'ភាសាខ្មែរ' || lang === 'Khmer' || lang === 'km';
  const fontClass = isKhmer ? 'font-khmer' : 'font-sans';

  useEffect(() => {
    const sections = safeLinks
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) {
          setActive(`#${visible[visible.length - 1].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [safeLinks]);

  return (
    <nav
      aria-label="Mobile navigation"
      className={`fixed bottom-0 left-0 right-0 z-50 grid grid-cols-6 gap-1 border-t px-2 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md transition-colors duration-200 lg:hidden ${fontClass} ${
        isDarkMode ? 'border-zinc-800 bg-[#0c0c0e]/95' : 'border-zinc-200 bg-white/95 shadow-xs'
      }`}
    >
      {safeLinks.map(({ href, name }) => {
        const isActive = active === href;
        const badgeBg = badgeColors[href] || 'bg-primary text-white';
        const activeStyle = activeTabStyles[href] || 'border-primary/40 bg-primary/10 text-primary';

        return (
          <a
            key={href}
            href={href}
            onClick={() => setActive(href)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border px-1 py-1.5 text-[10px] font-semibold cursor-pointer select-none transition-colors duration-150 ${
              isActive
                ? `${activeStyle} font-bold`
                : isDarkMode
                ? 'border-transparent text-zinc-400 hover:text-zinc-200'
                : 'border-transparent text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-xs ${badgeBg}`}
            >
              <svg
                className="h-4 w-4 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {iconPaths[href]}
              </svg>
            </span>

            <span className="w-full truncate text-center">
              {isKhmer ? shortKhmerLabels[href] : fallbackLabels[href] || name}
            </span>
          </a>
        );
      })}
    </nav>
  );
};

export default BottomNav;