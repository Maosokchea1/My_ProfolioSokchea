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
  '#services': (
    <>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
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

const navTheme = {
  '#home': {
    badge: 'bg-sky-600 text-white',
    ring: 'ring-sky-500/35',
    text: 'text-sky-600 dark:text-sky-400',
    pill: 'bg-sky-600 dark:bg-sky-400',
  },
  '#about': {
    badge: 'bg-violet-600 text-white',
    ring: 'ring-violet-500/35',
    text: 'text-violet-600 dark:text-violet-400',
    pill: 'bg-violet-600 dark:bg-violet-400',
  },
  '#skills': {
    badge: 'bg-emerald-600 text-white',
    ring: 'ring-emerald-500/35',
    text: 'text-emerald-600 dark:text-emerald-400',
    pill: 'bg-emerald-600 dark:bg-emerald-400',
  },
  '#services': {
    badge: 'bg-indigo-600 text-white',
    ring: 'ring-indigo-500/35',
    text: 'text-indigo-600 dark:text-indigo-400',
    pill: 'bg-indigo-600 dark:bg-indigo-400',
  },
  '#experience': {
    badge: 'bg-cyan-600 text-white',
    ring: 'ring-cyan-500/35',
    text: 'text-cyan-600 dark:text-cyan-400',
    pill: 'bg-cyan-600 dark:bg-cyan-400',
  },
  '#projects': {
    badge: 'bg-amber-600 text-white',
    ring: 'ring-amber-500/35',
    text: 'text-amber-600 dark:text-amber-400',
    pill: 'bg-amber-600 dark:bg-amber-400',
  },
  '#contact': {
    badge: 'bg-rose-600 text-white',
    ring: 'ring-rose-500/35',
    text: 'text-rose-600 dark:text-rose-400',
    pill: 'bg-rose-600 dark:bg-rose-400',
  },
};

const fallbackLabels = {
  '#home': 'Home',
  '#about': 'About',
  '#skills': 'Skills',
  '#services': 'Services',
  '#experience': 'Experience',
  '#projects': 'Projects',
  '#contact': 'Contact',
};

const shortKhmerLabels = {
  '#home': 'ទំព័រដើម',
  '#about': 'អំពីខ្ញុំ',
  '#skills': 'ជំនាញ',
  '#services': 'សេវាកម្ម',
  '#experience': 'ប្រវត្តិ',
  '#projects': 'គម្រោង',
  '#contact': 'ទំនាក់ទំនង',
};

const BottomNav = ({ t, isDarkMode, lang }) => {
  const [active, setActive] = useState('#home');

  const isKhmer = lang === 'ភាសាខ្មែរ' || lang === 'Khmer' || lang === 'km';
  const fontClass = isKhmer ? 'font-khmer' : 'font-sans';

  const navHrefs = {
    home: '#home',
    about: '#about',
    skills: '#skills',
    services: '#services',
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

  const rawSafeLinks = links.length
    ? links
    : Object.entries(fallbackLabels).map(([href, name]) => ({ href, name }));

  const hasServices = rawSafeLinks.some(
    (item) => item.href === '#services' || item.href === '#service'
  );

  const safeLinks = hasServices
    ? rawSafeLinks
    : (() => {
        const list = [...rawSafeLinks];
        const serviceItem = {
          href: '#services',
          name: isKhmer ? 'សេវាកម្ម' : 'Services',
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
      className={`fixed bottom-0 left-0 right-0 z-50 grid grid-cols-7 gap-1 border-t px-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md transition-colors duration-200 lg:hidden ${fontClass} ${
        isDarkMode ? 'border-zinc-800 bg-[#0c0c0e]/95' : 'border-zinc-200 bg-white/95 shadow-xs'
      }`}
    >
      {safeLinks.map(({ href, name }) => {
        const isActive = active === href;
        const theme = navTheme[href] || {
          badge: 'bg-primary text-white',
          ring: 'ring-primary/35',
          text: 'text-primary',
          pill: 'bg-primary',
        };

        return (
          <a
            key={href}
            href={href}
            onClick={() => setActive(href)}
            aria-current={isActive ? 'page' : undefined}
            className="group relative flex min-w-0 flex-col items-center justify-center gap-1 px-0.5 py-1 text-[9.5px] cursor-pointer select-none"
          >
            <span
              className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                theme.badge
              } ${
                isActive
                  ? `scale-105 ring-2 ${theme.ring} shadow-sm`
                  : 'opacity-85 group-hover:opacity-100'
              }`}
            >
              <svg
                className="h-3.5 w-3.5 text-white"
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

            <span
              className={`w-full truncate text-center transition-colors duration-200 ${
                isActive
                  ? `font-bold ${theme.text}`
                  : isDarkMode
                  ? 'font-medium text-zinc-400 group-hover:text-zinc-200'
                  : 'font-medium text-zinc-600 group-hover:text-zinc-900'
              }`}
            >
              {isKhmer ? shortKhmerLabels[href] || name : fallbackLabels[href] || name}
            </span>

            {/* Active Indicator Pill */}
            <span
              className={`h-1 rounded-full transition-all duration-200 ${theme.pill} ${
                isActive ? 'w-4 opacity-100' : 'w-0 opacity-0'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
};

export default BottomNav;