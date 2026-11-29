import React from 'react';
import TechIcon from '../components/TechIcon';

const EducationExperience = ({ t, isDarkMode, lang }) => {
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

  const experienceList = [
    {
      period: '2025 - Present',
      role: isKhmer ? 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ (Backend & Full-Stack)' : 'Backend & Full-Stack Developer',
      company: isKhmer ? 'Freelance & គម្រោងផ្ទាល់ខ្លួន' : 'Freelance / Personal Projects',
      description: isKhmer
        ? 'បង្កើតគេហទំព័រ Modern Web Applications, រៀបចំ UI ជាមួយ React & Tailwind CSS និងសរសេរ Backend REST APIs ដោយប្រើ Python FastAPI & Laravel។'
        : 'Developing modern web applications, implementing responsive user interfaces with React & Tailwind CSS, and building robust backend APIs with Python FastAPI & Laravel.',
      tags: ['React', 'FastAPI', 'Laravel', 'Tailwind CSS', 'Telegram Bot'],
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=240&auto=format&fit=crop&q=80',
    },
    {
      period: '2024 - 2025',
      role: isKhmer ? 'អ្នករៀន និងអនុវត្តការបង្កើតប្រព័ន្ធគេហទំព័រ' : 'Web Development Student & Practicant',
      company: isKhmer ? 'ការសិក្សាស្រាវជ្រាវ & គម្រោងសាលា' : 'Self-Study & Academic Projects',
      description: isKhmer
        ? 'បានកសាងប្រព័ន្ធគ្រប់គ្រងទិន្នន័យ (POS & Inventory systems), Telegram notification bots, និង Responsive layouts សម្រាប់ការប្រើប្រាស់ជាក់ស្តែង។'
        : 'Built various database-driven systems including POS & inventory architectures, Telegram notification bots, and responsive frontend layouts.',
      tags: ['PHP', 'MySQL', 'JavaScript'],
      // ប្តូររូប Matrix ចាស់ចេញ ទៅជារូបសរសេរកូដ Web Dev ថ្មី
      imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=240&auto=format&fit=crop&q=80',
    },
  ];

  const educationList = [
    {
      period: '2024 - 2028',
      degree: isKhmer
        ? 'បរិញ្ញាបត្រ ព័ត៌មានវិទ្យា (Bachelor of Information Technology)'
        : 'Bachelor of Information Technology (BIT)',
      institution: isKhmer
        ? 'សាកលវិទ្យាល័យ បៀលប្រាយ (Build Bright University)'
        : 'Build Bright University (BBU)',
      description: isKhmer
        ? 'ផ្តោតលើវិស្វកម្មផ្នែកទន់ (Software Engineering), ការសរសេរគេហទំព័រ, ក្បួនដោះស្រាយ (Algorithms) និងការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ (DBMS)។'
        : 'Focused on software engineering, web development, algorithms, network administration, and database management systems.',
      tags: ['Computer Science', 'Algorithms', 'Database'],
      imageUrl:
        'https://bbu-webiste-space.sgp1.cdn.digitaloceanspaces.com/campus/pp/logo/20250816071156_bd0691f6fd091331c1bd902546ed881652946d43cc827c9d0c408c4b96cd8ffe.webp',
    },
    {
      period: '2025 - 2026',
      degree: isKhmer ? 'វគ្គបណ្តុះបណ្តាល Full-Stack Web Development' : 'Full-Stack Web Development Bootcamp',
      institution: isKhmer ? 'កម្មវិធីបណ្តុះបណ្តាលជំនាញបច្ចេកវិទ្យាជាក់ស្តែង' : 'Intensive Tech Training & Bootcamp',
      description: isKhmer
        ? 'បានបញ្ចប់វគ្គអនុវត្តជាក់ស្តែងលើបច្ចេកវិទ្យាទំនើបៗដូចជា React, Python FastAPI, PHP Laravel និង Database structuring។'
        : 'Completed hands-on training on modern web technologies including React, Python FastAPI, PHP Laravel, and database structuring.',
      tags: ['React', 'PHP', 'Laravel'],
      imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=240&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <section
      id="experience"
      className={`py-20 border-t transition-colors duration-200 ${currentFontClass} ${
        isDarkMode ? 'border-zinc-800/80 bg-[#0c0c0e] text-white' : 'border-zinc-100 bg-white text-zinc-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            {isKhmer ? 'ប្រវត្តិការងារ & ការសិក្សា' : 'Career Path'}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            {t?.eduExp?.title || (isKhmer ? 'ការសិក្សា និងបទពិសោធន៍' : 'Education & Experience')}
          </h2>
          <p className={`mt-2 text-sm sm:text-base max-w-xl mx-auto ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {t?.eduExp?.subtitle ||
              (isKhmer ? 'ប្រវត្តិកាលសិក្សា និងដំណើរការអាជីពការងាររបស់ខ្ញុំ។' : 'My academic background and professional journey.')}
          </p>
        </div>

        {/* 2 Columns: Experience & Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {/* Experience Column */}
          <div>
            <h3
              className={`text-lg font-bold mb-6 pb-3 border-b flex items-center justify-between ${
                isDarkMode ? 'text-zinc-100 border-zinc-800' : 'text-zinc-900 border-zinc-200'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-cyan-600 text-white flex items-center justify-center shadow-xs shrink-0">
                  <svg {...iconProps} className="w-4 h-4 text-white">
                    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>
                </span>
                <span>{t?.eduExp?.experienceTitle || (isKhmer ? 'បទពិសោធន៍ការងារ' : 'Work Experience')}</span>
              </span>
              <span className="text-xs font-medium text-zinc-400">2024 - Present</span>
            </h3>

            <div className={`relative pl-6 border-l space-y-8 ${isDarkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
              {experienceList.map((item, index) => (
                <div key={index} className="relative">
                  <div
                    className={`absolute -left-[31px] top-3 w-3.5 h-3.5 rounded-full bg-cyan-600 ring-4 ${
                      isDarkMode ? 'ring-[#0c0c0e]' : 'ring-white'
                    }`}
                  />

                  <div
                    className={`p-4 sm:p-5 rounded-2xl border transition-colors duration-200 ${
                      isDarkMode
                        ? 'border-zinc-800/80 bg-zinc-900/40 hover:border-cyan-500/40'
                        : 'border-zinc-200 bg-white hover:border-cyan-500/40 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {item.imageUrl && (
                        <div
                          className={`flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden border shadow-2xs ${
                            isDarkMode ? 'border-zinc-700 bg-zinc-800' : 'border-zinc-200 bg-white'
                          }`}
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.company}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-md mb-1.5 ${
                            isDarkMode ? 'bg-cyan-500/15 text-cyan-400' : 'bg-cyan-50 text-cyan-700'
                          }`}
                        >
                          {item.period}
                        </span>
                        <h4 className={`text-base font-bold ${isDarkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>
                          {item.role}
                        </h4>
                        <p className="text-xs font-medium text-primary mt-0.5 mb-2">{item.company}</p>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed mb-3 ${
                            isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                          }`}
                        >
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-colors duration-150 ${
                                isDarkMode
                                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-primary hover:text-primary'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-primary hover:text-primary'
                              }`}
                            >
                              <TechIcon name={tag} className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>{tag}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <h3
              className={`text-lg font-bold mb-6 pb-3 border-b flex items-center justify-between ${
                isDarkMode ? 'text-zinc-100 border-zinc-800' : 'text-zinc-900 border-zinc-200'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-violet-600 text-white flex items-center justify-center shadow-xs shrink-0">
                  <svg {...iconProps} className="w-4 h-4 text-white">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                </span>
                <span>{t?.eduExp?.educationTitle || (isKhmer ? 'ការសិក្សា & សញ្ញាបត្រ' : 'Education')}</span>
              </span>
              <span className="text-xs font-medium text-zinc-400">2024 - 2028</span>
            </h3>

            <div className={`relative pl-6 border-l space-y-8 ${isDarkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
              {educationList.map((item, index) => (
                <div key={index} className="relative">
                  <div
                    className={`absolute -left-[31px] top-3 w-3.5 h-3.5 rounded-full bg-violet-600 ring-4 ${
                      isDarkMode ? 'ring-[#0c0c0e]' : 'ring-white'
                    }`}
                  />

                  <div
                    className={`p-4 sm:p-5 rounded-2xl border transition-colors duration-200 ${
                      isDarkMode
                        ? 'border-zinc-800/80 bg-zinc-900/40 hover:border-violet-500/40'
                        : 'border-zinc-200 bg-white hover:border-violet-500/40 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {item.imageUrl && (
                        <div
                          className={`flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden border shadow-2xs ${
                            isDarkMode ? 'border-zinc-700 bg-zinc-800' : 'border-zinc-200 bg-white'
                          }`}
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.institution}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-md mb-1.5 ${
                            isDarkMode ? 'bg-violet-500/15 text-violet-400' : 'bg-violet-50 text-violet-700'
                          }`}
                        >
                          {item.period}
                        </span>
                        <h4 className={`text-base font-bold ${isDarkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>
                          {item.degree}
                        </h4>
                        <p className="text-xs font-medium text-primary mt-0.5 mb-2">{item.institution}</p>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed mb-3 ${
                            isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                          }`}
                        >
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-colors duration-150 ${
                                isDarkMode
                                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-primary hover:text-primary'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-primary hover:text-primary'
                              }`}
                            >
                              <TechIcon name={tag} className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>{tag}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationExperience;