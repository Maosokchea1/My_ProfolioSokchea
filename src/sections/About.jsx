import React from 'react';
import aboutImage from '../assets/images/imageabout.png';

const About = ({ t, isDarkMode, lang }) => {
  const currentFontClass =
    lang === 'ភាសាខ្មែរ' || lang === 'Khmer'
      ? 'font-khmer'
      : 'font-sans';

  const isKhmer = lang === 'ភាសាខ្មែរ' || lang === 'Khmer';

  const iconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const aboutHeading = isKhmer
    ? 'តើខ្ញុំជានរណា?'
    : t?.about?.heading || 'Who am I?';

  const aboutDescription = isKhmer
    ? 'ខ្ញុំគឺជា Junior Backend & Full-Stack Developer ដែលមានចំណង់ចំណូលចិត្តក្នុងការបង្កើតគេហទំព័រ និង Web Applications ស្អាតៗ ល្បឿនលឿន និងមានស្ថិរភាពខ្ពស់។ ខ្ញុំផ្តោតខ្លាំងលើ Backend APIs ជាមួយ Python FastAPI និង Laravel រួមផ្សំជាមួយ Frontend React, Tailwind CSS និងមូលដ្ឋានទិន្នន័យ PostgreSQL & MySQL។'
    : t?.about?.description ||
      'I am a junior backend and full-stack developer passionate about building clean, fast, and reliable web applications. I focus on backend APIs with Python FastAPI and Laravel, paired with React, Tailwind CSS, and PostgreSQL & MySQL databases.';

  const keyStrengths = [
    {
      titleKh: 'Frontend Development',
      titleEn: 'Frontend Development',
      descKh: 'React.js, Tailwind CSS, Responsive UI',
      descEn: 'React.js, Tailwind CSS, Responsive UI',
      badgeBg: 'bg-sky-600 text-white',
      icon: (
        <>
          <path d="m18 16 4-4-4-4" />
          <path d="m6 8-4 4 4 4" />
          <path d="m14.5 4-5 16" />
        </>
      ),
    },
    {
      titleKh: 'Backend & REST APIs',
      titleEn: 'Backend & REST APIs',
      descKh: 'Python FastAPI, Laravel, Telegram & KHQR',
      descEn: 'Python FastAPI, Laravel, Telegram & KHQR',
      badgeBg: 'bg-emerald-600 text-white',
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
      titleKh: 'Database Architecture',
      titleEn: 'Database Architecture',
      descKh: 'PostgreSQL, MySQL, SQL Server, Oracle',
      descEn: 'PostgreSQL, MySQL, SQL Server, Oracle',
      badgeBg: 'bg-violet-600 text-white',
      icon: (
        <>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5V19A9 3 0 0 0 21 19V5" />
          <path d="M3 12A9 3 0 0 0 21 12" />
        </>
      ),
    },
    {
      titleKh: 'Software & Tools',
      titleEn: 'Software & Tools',
      descKh: 'Git, GitHub, Docker, Linux, Postman',
      descEn: 'Git, GitHub, Docker, Linux, Postman',
      badgeBg: 'bg-amber-600 text-white',
      icon: (
        <>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </>
      ),
    },
  ];

  return (
    <section
      id="about"
      className={`py-20 border-t transition-colors duration-200 ${currentFontClass} ${
        isDarkMode ? 'border-zinc-800/80 bg-[#0c0c0e] text-white' : 'border-zinc-100 bg-white text-zinc-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            {isKhmer ? 'សេចក្តីផ្តើម' : 'Introduction'}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            {t?.about?.title || (isKhmer ? 'អំពីខ្ញុំ' : 'About Me')}
          </h2>
          <p className={`mt-2 text-sm sm:text-base max-w-xl mx-auto ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {t?.about?.subtitle ||
              (isKhmer
                ? 'ស្វែងយល់បន្ថែមអំពីប្រវត្តិរូប ជំនាញ និងដំណើរការសរសេរកូដរបស់ខ្ញុំ។'
                : 'Get to know more about my background, skills, and coding journey.')}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Left Side: Clean Profile Image */}
          <div className="md:col-span-5">
            <div
              className={`rounded-2xl border overflow-hidden p-1.5 transition-colors duration-200 ${
                isDarkMode ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50 shadow-2xs'
              }`}
            >
              <img
                src={aboutImage}
                alt="Mao Sokchea"
                className="w-full h-80 sm:h-96 object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Right Side: Bio, Strengths, Quick Info & Stats */}
          <div className="md:col-span-7 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{aboutHeading}</h3>

            <p className={`text-sm sm:text-base leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {aboutDescription}
            </p>

            {/* Quick Info Strip */}
            <div className="flex flex-wrap gap-2.5">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium ${
                  isDarkMode
                    ? 'border-zinc-800 bg-zinc-900/50 text-zinc-300'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                }`}
              >
                <span className="w-5 h-5 rounded-md bg-rose-600 text-white flex items-center justify-center">
                  <svg {...iconProps} className="w-3 h-3 text-white">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>{isKhmer ? 'ភ្នំពេញ, កម្ពុជា' : 'Phnom Penh, Cambodia'}</span>
              </div>

              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium ${
                  isDarkMode
                    ? 'border-zinc-800 bg-zinc-900/50 text-zinc-300'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                }`}
              >
                <span className="w-5 h-5 rounded-md bg-indigo-600 text-white flex items-center justify-center">
                  <svg {...iconProps} className="w-3 h-3 text-white">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                </span>
                <span>{isKhmer ? 'BIT • Build Bright University' : 'BIT • Build Bright University'}</span>
              </div>
            </div>

            {/* Strengths Grid with Solid Colored Icon Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {keyStrengths.map((item, index) => (
                <div
                  key={index}
                  className={`p-3.5 rounded-xl border flex items-start gap-3 transition-colors duration-150 ${
                    isDarkMode
                      ? 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
                      : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-xs mt-0.5 ${item.badgeBg}`}
                  >
                    <svg {...iconProps} className="w-4 h-4 text-white">
                      {item.icon}
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h4 className={`text-xs sm:text-sm font-bold ${isDarkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>
                      {isKhmer ? item.titleKh : item.titleEn}
                    </h4>
                    <p className={`text-[11px] sm:text-xs mt-0.5 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      {isKhmer ? item.descKh : item.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div
                className={`p-4 rounded-xl border flex items-center gap-3.5 transition-colors duration-150 ${
                  isDarkMode ? 'border-zinc-800 bg-zinc-900/30' : 'border-zinc-200 bg-zinc-50/70'
                }`}
              >
                <span className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <svg {...iconProps} className="w-5 h-5 text-white">
                    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>
                </span>
                <div>
                  <h4 className="text-2xl font-bold text-primary leading-tight">1+</h4>
                  <p className={`text-xs font-medium ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {isKhmer ? 'ឆ្នាំបទពិសោធន៍' : t?.about?.experience || 'Years of Experience'}
                  </p>
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border flex items-center gap-3.5 transition-colors duration-150 ${
                  isDarkMode ? 'border-zinc-800 bg-zinc-900/30' : 'border-zinc-200 bg-zinc-50/70'
                }`}
              >
                <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <svg {...iconProps} className="w-5 h-5 text-white">
                    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
                  </svg>
                </span>
                <div>
                  <h4 className="text-2xl font-bold text-primary leading-tight">5+</h4>
                  <p className={`text-xs font-medium ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {isKhmer ? 'គម្រោងបានបញ្ចប់ និងកំពុងធ្វើ' : 'Projects Completed & Active'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;