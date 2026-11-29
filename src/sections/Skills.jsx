import React, { useState } from 'react';
import TechIcon from '../components/TechIcon';

const Skills = ({ t, isDarkMode, lang }) => {
  const isKhmer = lang === 'ភាសាខ្មែរ' || lang === 'Khmer' || lang === 'km';
  const currentFontClass = isKhmer ? 'font-khmer' : 'font-sans';

  const [activeCategory, setActiveCategory] = useState('all');

  const iconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const skillsList = [
    // Frontend
    { name: 'HTML5 & CSS3', category: 'Frontend', url: 'https://developer.mozilla.org/en-US/docs/Web' },
    { name: 'JavaScript', category: 'Frontend', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference' },
    { name: 'React.jsx', category: 'Frontend', url: 'https://react.dev/reference/react' },
    { name: 'Tailwind CSS', category: 'Frontend', url: 'https://tailwindcss.com/docs' },
    { name: 'Bootstrap', category: 'Frontend', url: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/' },

    // Backend
    { name: 'Python', category: 'Backend', url: 'https://docs.python.org/3/' },
    { name: 'FastAPI', category: 'Backend', url: 'https://fastapi.tiangolo.com/tutorial/' },
    { name: 'PHP', category: 'Backend', url: 'https://www.php.net/manual/en/' },
    { name: 'Laravel', category: 'Backend', url: 'https://laravel.com/docs' },

    // Database
    { name: 'MySQL', category: 'Database', url: 'https://dev.mysql.com/doc/' },
    { name: 'SQL Server', category: 'Database', url: 'https://learn.microsoft.com/en-us/sql/sql-server/' },
    { name: 'PostgreSQL', category: 'Database', url: 'https://www.postgresql.org/docs/' },
    { name: 'Oracle DB', category: 'Database', url: 'https://docs.oracle.com/en/database/' },
    { name: 'MongoDB', category: 'Database', url: 'https://www.mongodb.com/docs/' },

    // Tools
    { name: 'Git & GitHub', category: 'Tools', url: 'https://docs.github.com/en' },
    { name: 'VS Code', category: 'Tools', url: 'https://code.visualstudio.com/docs' },
    { name: 'Docker', category: 'Tools', url: 'https://docs.docker.com/' },
    { name: 'Postman', category: 'Tools', url: 'https://learning.postman.com/docs/getting-started/overview/' },
    { name: 'Figma', category: 'Tools', url: 'https://help.figma.com/hc/en-us' },
    { name: 'Telegram Bot API', category: 'Tools', url: 'https://core.telegram.org/bots/api' },
  ];

  const getCategoryMeta = (catId) => {
    const map = {
      all: {
        badgeBg: 'bg-primary text-white',
        tagStyle: isDarkMode ? 'bg-primary/15 text-primary' : 'bg-primary/10 text-primary',
        icon: (
          <>
            <rect width="7" height="7" x="3" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="14" rx="1" />
          </>
        ),
      },
      Frontend: {
        badgeBg: 'bg-sky-600 text-white',
        tagStyle: isDarkMode ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-50 text-sky-700',
        icon: (
          <>
            <path d="m18 16 4-4-4-4" />
            <path d="m6 8-4 4 4 4" />
            <path d="m14.5 4-5 16" />
          </>
        ),
      },
      Backend: {
        badgeBg: 'bg-emerald-600 text-white',
        tagStyle: isDarkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-50 text-emerald-700',
        icon: (
          <>
            <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
            <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
            <line x1="6" x2="6.01" y1="6" y2="6" />
            <line x1="6" x2="6.01" y1="18" y2="18" />
          </>
        ),
      },
      Database: {
        badgeBg: 'bg-violet-600 text-white',
        tagStyle: isDarkMode ? 'bg-violet-500/15 text-violet-400' : 'bg-violet-50 text-violet-700',
        icon: (
          <>
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5V19A9 3 0 0 0 21 19V5" />
            <path d="M3 12A9 3 0 0 0 21 12" />
          </>
        ),
      },
      Tools: {
        badgeBg: 'bg-amber-600 text-white',
        tagStyle: isDarkMode ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-50 text-amber-700',
        icon: (
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        ),
      },
    };

    return map[catId] || map.all;
  };

  const categories = [
    { id: 'all', labelKh: 'ទាំងអស់', labelEn: 'All Skills' },
    { id: 'Frontend', labelKh: 'Frontend', labelEn: 'Frontend' },
    { id: 'Backend', labelKh: 'Backend & API', labelEn: 'Backend' },
    { id: 'Database', labelKh: 'Database', labelEn: 'Databases' },
    { id: 'Tools', labelKh: 'ឧបករណ៍ & Tools', labelEn: 'Tools' },
  ];

  const filteredSkills =
    activeCategory === 'all'
      ? skillsList
      : skillsList.filter((s) => s.category.toLowerCase() === activeCategory.toLowerCase());

  const halfLength = Math.ceil(filteredSkills.length / 2);
  const rowOneItems = filteredSkills.slice(0, halfLength);
  const rowTwoItems = filteredSkills.slice(halfLength);

  // Repeat items enough so wide screens never show empty gaps
  const buildTrackItems = (items) => {
    if (!items.length) return [];
    const base = items.length < 6 ? [...items, ...items, ...items] : items;
    return [...base, ...base];
  };

  const rowOne = buildTrackItems(rowOneItems);
  const rowTwo = buildTrackItems(rowTwoItems);

  const renderSkillCard = (skill, index, isStatic = false) => {
    const meta = getCategoryMeta(skill.category);

    return (
      <a
        key={`${skill.name}-${index}`}
        href={skill.url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Read official ${skill.name} documentation`}
        className={`${
          isStatic ? 'w-full' : 'w-40 sm:w-44 flex-shrink-0'
        } p-4 rounded-2xl border flex flex-col items-center text-center cursor-pointer select-none transition-colors duration-200 ${
          isDarkMode
            ? 'border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-primary/60 text-white'
            : 'border-zinc-200 bg-white hover:border-primary/60 shadow-2xs text-zinc-900'
        }`}
      >
        <div
          className={`w-11 h-11 mb-3 rounded-xl border flex items-center justify-center ${
            isDarkMode ? 'border-zinc-800 bg-zinc-950/70' : 'border-zinc-100 bg-zinc-50'
          }`}
        >
          <TechIcon name={skill.name} className="w-7 h-7 object-contain" />
        </div>

        <h3 className="text-xs sm:text-sm font-bold truncate w-full mb-1">
          {skill.name}
        </h3>

        <div
          className={`flex items-center justify-between w-full mt-2 pt-2 border-t ${
            isDarkMode ? 'border-zinc-800' : 'border-zinc-100'
          }`}
        >
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md ${meta.tagStyle}`}
          >
            <svg {...iconProps} className="w-2.5 h-2.5">
              {meta.icon}
            </svg>
            <span>{skill.category}</span>
          </span>
          <span className="text-[10px] text-zinc-400 font-medium">Docs ↗</span>
        </div>
      </a>
    );
  };

  return (
    <section
      id="skills"
      className={`py-16 sm:py-20 border-t transition-colors duration-200 ${currentFontClass} ${
        isDarkMode ? 'border-zinc-800/80 bg-[#0c0c0e] text-white' : 'border-zinc-100 bg-white text-zinc-900'
      }`}
    >
      <style>{`
        @keyframes scrollLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .track-left {
          display: flex;
          width: max-content;
          animation: scrollLeft 32s linear infinite;
        }
        .track-right {
          display: flex;
          width: max-content;
          animation: scrollRight 32s linear infinite;
        }
        .track-left:hover,
        .track-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            {isKhmer ? 'ជំនាញបច្ចេកវិទ្យា' : 'Technical Stack'}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            {t?.skills?.title || (isKhmer ? 'ជំនាញ & បច្ចេកវិទ្យាដែលប្រើប្រាស់' : 'Skills & Technologies')}
          </h2>
          <p className={`mt-2 text-sm sm:text-base ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {t?.skills?.subtitle ||
              (isKhmer
                ? 'បច្ចេកវិទ្យា និងឧបករណ៍ទំនើបៗដែលខ្ញុំបានសិក្សា និងប្រើប្រាស់ក្នុងការបង្កើតគម្រោង។'
                : 'Modern tools and technologies I use to build scalable web apps.')}
          </p>
        </div>

        {/* Filter Buttons with Solid Colored Icon Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const meta = getCategoryMeta(cat.id);

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer select-none transition-colors duration-150 ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : isDarkMode
                    ? 'text-zinc-300 hover:text-white bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800'
                    : 'text-zinc-700 hover:text-zinc-950 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-white/20 text-white' : meta.badgeBg
                  }`}
                >
                  <svg {...iconProps} className="w-3.5 h-3.5 text-white">
                    {meta.icon}
                  </svg>
                </span>
                <span>{isKhmer ? cat.labelKh : cat.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Cards Display */}
        {activeCategory === 'all' ? (
          <div className="relative overflow-hidden rounded-3xl py-2 flex flex-col gap-4">
            <div
              className={`pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-16 z-10 bg-gradient-to-r ${
                isDarkMode ? 'from-[#0c0c0e] to-transparent' : 'from-white to-transparent'
              }`}
            />
            <div
              className={`pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-16 z-10 bg-gradient-to-l ${
                isDarkMode ? 'from-[#0c0c0e] to-transparent' : 'from-white to-transparent'
              }`}
            />

            <div key={`row1-${activeCategory}`} className="track-left flex gap-3.5">
              {rowOne.map((skill, index) => renderSkillCard(skill, index, false))}
            </div>

            <div key={`row2-${activeCategory}`} className="track-right flex gap-3.5">
              {rowTwo.map((skill, index) => renderSkillCard(skill, index, false))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {filteredSkills.map((skill, index) => renderSkillCard(skill, index, true))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;