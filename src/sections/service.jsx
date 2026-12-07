import React from 'react';

const Service = ({ t, isDarkMode = false, lang = 'ភាសាខ្មែរ' }) => {
  const isKhmer = lang === 'ភាសាខ្មែរ' || lang === 'Khmer' || lang === 'km';
  const currentFontClass = isKhmer ? 'font-khmer' : 'font-sans';

  const iconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const defaultServices = [
    {
      id: 'backend-api',
      badgeBg: 'bg-indigo-600 text-white',
      accentText: isDarkMode ? 'text-indigo-400' : 'text-indigo-700',
      accentBorder: isDarkMode
        ? 'border-indigo-500/30 bg-indigo-500/10'
        : 'border-indigo-500/25 bg-indigo-500/10',
      title: isKhmer ? 'ការបង្កើត Backend APIs' : 'Backend API Development',
      description: isKhmer
        ? 'រចនា និងបង្កើត RESTful APIs ដោយប្រើ Python (FastAPI) និង PHP (Laravel) ជាមួយប្រព័ន្ធផ្ទៀងផ្ទាត់សុវត្ថិភាព (JWT / Sanctum) និងរចនាសម្ព័ន្ធស្អាត។'
        : 'Design and build clean, structured RESTful APIs with Python (FastAPI) and PHP (Laravel), complete with authentication (JWT / Sanctum) and modular architecture.',
      tags: ['Python', 'FastAPI', 'Laravel', 'REST API'],
      icon: (
        <>
          <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
          <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
          <line x1="6" x2="6.01" y1="6" y2="6" />
          <line x1="6" x2="6.01" y1="18" y2="18" />
        </>
      ),
    },
    {
      id: 'fullstack-web',
      badgeBg: 'bg-sky-600 text-white',
      accentText: isDarkMode ? 'text-sky-400' : 'text-sky-700',
      accentBorder: isDarkMode
        ? 'border-sky-500/30 bg-sky-500/10'
        : 'border-sky-500/25 bg-sky-500/10',
      title: isKhmer ? 'ប្រព័ន្ធ Web Full-Stack' : 'Full-Stack Web Systems',
      description: isKhmer
        ? 'ភ្ជាប់ Backend ជាមួយ Frontend ទំនើប (React, Tailwind CSS, Angular) សម្រាប់ប្រព័ន្ធគ្រប់គ្រង សាលារៀន ហាងទំនិញ និង Dashboard ដែលឆ្លើយតបគ្រប់អេក្រង់។'
        : 'Connect reliable backends with responsive frontends (React, Tailwind CSS, Angular) for management systems, storefronts, and dashboards across desktop and mobile.',
      tags: ['React', 'Tailwind CSS', 'Angular', 'Full-Stack'],
      icon: (
        <>
          <path d="m18 16 4-4-4-4" />
          <path d="m6 8-4 4 4 4" />
          <path d="m14.5 4-5 16" />
        </>
      ),
    },
    {
      id: 'database-design',
      badgeBg: 'bg-emerald-600 text-white',
      accentText: isDarkMode ? 'text-emerald-400' : 'text-emerald-700',
      accentBorder: isDarkMode
        ? 'border-emerald-500/30 bg-emerald-500/10'
        : 'border-emerald-500/25 bg-emerald-500/10',
      title: isKhmer ? 'រចនា និងគ្រប់គ្រង Database' : 'Database Architecture',
      description: isKhmer
        ? 'រៀបចំ Schema ទិន្នន័យ Query និង Transaction លើ PostgreSQL, MySQL, SQL Server និង Oracle ដើម្បីធានាភាពត្រឹមត្រូវ និងល្បឿនដំណើរការ។'
        : 'Model schemas, queries, and transactions across PostgreSQL, MySQL, SQL Server, and Oracle for data integrity and consistent performance.',
      tags: ['PostgreSQL', 'MySQL', 'SQL Server', 'Oracle'],
      icon: (
        <>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5V19A9 3 0 0 0 21 19V5" />
          <path d="M3 12A9 3 0 0 0 21 12" />
        </>
      ),
    },
    {
      id: 'integrations-bot',
      badgeBg: 'bg-amber-600 text-white',
      accentText: isDarkMode ? 'text-amber-400' : 'text-amber-700',
      accentBorder: isDarkMode
        ? 'border-amber-500/30 bg-amber-500/10'
        : 'border-amber-500/25 bg-amber-500/10',
      title: isKhmer ? 'ភ្ជាប់ API, KHQR និង Telegram Bot' : 'Payment, Webhook & Bot Integrations',
      description: isKhmer
        ? 'ធ្វើសមាហរណកម្មការទូទាត់ KHQR/ABA PayWay, Telegram Bot webhooks សម្រាប់ការជូនដំណឹង និង OTP ក៏ដូចជាការបញ្ចេញរបាយការណ៍។'
        : 'Integrate KHQR/ABA PayWay payment flows, Telegram Bot webhooks for notifications and OTP codes, plus automated reporting workflows.',
      tags: ['KHQR', 'Telegram Bot', 'Webhooks', 'API'],
      icon: (
        <>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          <path d="m9 12 2 2 4-4" />
        </>
      ),
    },
    {
      id: 'deployment-server',
      badgeBg: 'bg-cyan-600 text-white',
      accentText: isDarkMode ? 'text-cyan-400' : 'text-cyan-700',
      accentBorder: isDarkMode
        ? 'border-cyan-500/30 bg-cyan-500/10'
        : 'border-cyan-500/25 bg-cyan-500/10',
      title: isKhmer ? 'ដាក់ឱ្យដំណើរការ និង Server' : 'Deployment & Server Setup',
      description: isKhmer
        ? 'រៀបចំ Docker, Nginx, GitHub workflow និង deploy ទៅកាន់ Cloud ឬ Linux/Ubuntu Server ដោយមានការកំណត់ environment ច្បាស់លាស់។'
        : 'Package and deploy applications with Docker, Nginx, GitHub workflows, and cloud/Linux server environments ready for production.',
      tags: ['Docker', 'Nginx', 'Linux', 'Cloud Deploy'],
      icon: (
        <>
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </>
      ),
    },
    {
      id: 'maintenance-support',
      badgeBg: 'bg-rose-600 text-white',
      accentText: isDarkMode ? 'text-rose-400' : 'text-rose-700',
      accentBorder: isDarkMode
        ? 'border-rose-500/30 bg-rose-500/10'
        : 'border-rose-500/25 bg-rose-500/10',
      title: isKhmer ? 'កែលម្អ និងថែទាំប្រព័ន្ធ' : 'System Maintenance & Refactoring',
      description: isKhmer
        ? 'ពិនិត្យកំហុស (Debugging) បន្ថែមមុខងារថ្មី និងកែលម្អកូដឱ្យងាយស្រួលថែទាំ និងពង្រីកបន្តនៅពេលអនាគត។'
        : 'Debug issues, add new endpoints or UI features, and refactor existing codebases for cleaner maintainability and future growth.',
      tags: ['Debugging', 'Refactoring', 'Support', 'QA'],
      icon: (
        <>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </>
      ),
    },
  ];

  const items = Array.isArray(t?.services?.items) && t.services.items.length > 0
    ? t.services.items.map((item, idx) => ({
        ...defaultServices[idx % defaultServices.length],
        ...item,
        id: item.id || defaultServices[idx % defaultServices.length].id,
      }))
    : defaultServices;

  const headingBadge =
    t?.services?.badge || (isKhmer ? 'សេវាកម្មរបស់ខ្ញុំ' : 'WHAT I OFFER');
  const headingTitle =
    t?.services?.title || (isKhmer ? 'សេវាកម្មអភិវឌ្ឍន៍ប្រព័ន្ធ' : 'Development Services');
  const headingSubtitle =
    t?.services?.subtitle ||
    (isKhmer
      ? 'ផ្តោតលើការបង្កើត Backend APIs មូលដ្ឋានទិន្នន័យ និងប្រព័ន្ធ Web Full-Stack ដែលមានស្ថេរភាព និងងាយស្រួលប្រើប្រាស់។'
      : 'Focused on building dependable Backend APIs, structured databases, and full-stack web systems tailored to real workflows.');

  return (
    <div
      className={`py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-200 ${currentFontClass}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header Centered */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span
            className={`inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border ${
              isDarkMode
                ? 'border-indigo-500/35 bg-indigo-500/10 text-indigo-400'
                : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700'
            }`}
          >
            <span className="w-5 h-5 rounded-md bg-indigo-600 text-white flex items-center justify-center">
              <svg {...iconProps} className="w-3.5 h-3.5 text-white">
                <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
              </svg>
            </span>
            <span>{headingBadge}</span>
          </span>

          <h2
            className={`mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-zinc-900'
            }`}
          >
            {headingTitle}
          </h2>

          <p
            className={`mt-3 text-[15px] leading-relaxed ${
              isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            {headingSubtitle}
          </p>
        </div>

        {/* Service Cards Grid Centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service) => (
            <div
              key={service.id}
              className={`group rounded-2xl border p-6 transition-colors duration-200 flex flex-col items-center text-center justify-between ${
                isDarkMode
                  ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-zinc-700'
                  : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-xs'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className="flex flex-col items-center gap-2.5 mb-4">
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${service.badgeBg}`}
                  >
                    <svg {...iconProps} className="w-5 h-5 text-white">
                      {service.icon}
                    </svg>
                  </span>

                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${service.accentBorder} ${service.accentText}`}
                  >
                    {service.tags?.[0] || 'Service'}
                  </span>
                </div>

                <h3
                  className={`text-lg font-bold tracking-tight ${
                    isDarkMode ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  {service.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {service.description}
                </p>
              </div>

              {Array.isArray(service.tags) && service.tags.length > 0 && (
                <div className="mt-5 pt-4 w-full border-t border-zinc-200/70 dark:border-zinc-800/80 flex flex-wrap items-center justify-center gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-2.5 py-1 rounded-lg border ${
                        isDarkMode
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Service;