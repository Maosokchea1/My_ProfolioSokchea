import React, { useState, useRef, useEffect } from 'react';

const CloseIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const SendIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

const UserIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const LoaderIcon = ({ className = 'w-3.5 h-3.5 animate-spin' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const TrashIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"
    />
  </svg>
);

/**
 * Animated AI Avatar with floating head, blinking eyes & pulsing antenna
 */
const AiAvatar = ({ size = 'md', isDarkMode = false }) => {
  const sizeClasses = {
    sm: 'w-8 h-8 rounded-full',
    md: 'w-10 h-10 rounded-2xl',
    lg: 'w-12 h-12 rounded-2xl'
  };

  return (
    <div
      className={`relative shrink-0 flex items-center justify-center overflow-visible select-none ${
        sizeClasses[size] || sizeClasses.md
      }`}
    >
      <style>{`
        @keyframes aiFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-2.2px) rotate(1.5deg); }
        }
        @keyframes aiBlink {
          0%, 44%, 48%, 100% { transform: scaleY(1); }
          46% { transform: scaleY(0.12); }
        }
        @keyframes aiPulseBeacon {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.25); }
        }
        @keyframes aiEarWave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.82); }
        }
        .ai-head-anim {
          transform-origin: center;
          animation: aiFloat 2.6s ease-in-out infinite;
        }
        .ai-eye-anim {
          transform-box: fill-box;
          transform-origin: center;
          animation: aiBlink 3.6s ease-in-out infinite;
        }
        .ai-beacon-anim {
          transform-box: fill-box;
          transform-origin: center;
          animation: aiPulseBeacon 1.6s ease-in-out infinite;
        }
        .ai-ear-anim {
          transform-box: fill-box;
          transform-origin: center;
          animation: aiEarWave 2s ease-in-out infinite;
        }
      `}</style>

      {/* Outer subtle pulse ring */}
      <span
        className={`absolute inset-0 rounded-full opacity-35 animate-ping ${
          isDarkMode ? 'bg-cyan-400' : 'bg-sky-300'
        }`}
        style={{ animationDuration: '2.8s' }}
      />

      <div
        className={`relative w-full h-full overflow-hidden flex items-center justify-center ${
          sizeClasses[size] || sizeClasses.md
        } ${
          isDarkMode
            ? 'bg-gradient-to-br from-indigo-500 via-primary to-cyan-500 shadow-md shadow-primary/30'
            : 'bg-gradient-to-br from-blue-600 via-primary to-sky-400 shadow-md shadow-primary/25'
        }`}
      >
        <svg viewBox="0 0 64 64" className="w-full h-full ai-head-anim" fill="none">
          {/* Soft background glow */}
          <circle cx="32" cy="32" r="28" fill="white" fillOpacity="0.14" />

          {/* Antenna */}
          <line x1="32" y1="8" x2="32" y2="15" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="7" r="3.8" fill="#67e8f9" className="ai-beacon-anim" />

          {/* Bot Head */}
          <rect
            x="13"
            y="15"
            width="38"
            height="32"
            rx="12"
            fill="#0f172a"
            stroke="white"
            strokeOpacity="0.45"
            strokeWidth="2"
          />

          {/* Ear pods */}
          <rect
            x="8"
            y="25"
            width="4"
            height="12"
            rx="2"
            fill="white"
            fillOpacity="0.88"
            className="ai-ear-anim"
          />
          <rect
            x="52"
            y="25"
            width="4"
            height="12"
            rx="2"
            fill="white"
            fillOpacity="0.88"
            className="ai-ear-anim"
          />

          {/* Visor screen */}
          <rect x="18" y="21" width="28" height="18" rx="7" fill="#1e293b" />

          {/* Blinking eyes */}
          <g className="ai-eye-anim">
            <ellipse cx="26.5" cy="30" rx="3.2" ry="4.2" fill="#38bdf8" />
            <ellipse cx="37.5" cy="30" rx="3.2" ry="4.2" fill="#38bdf8" />
            <circle cx="27.6" cy="28.6" r="1.2" fill="white" />
            <circle cx="38.6" cy="28.6" r="1.2" fill="white" />
          </g>

          {/* Friendly smile */}
          <path
            d="M27 35.5C28.5 37.2 35.5 37.2 37 35.5"
            stroke="#67e8f9"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Collar accent */}
          <path
            d="M22 52C24.5 49.5 39.5 49.5 42 52"
            stroke="white"
            strokeOpacity="0.7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

const AiAssistant = ({ lang, isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const isKhmer = lang === 'ភាសាខ្មែរ';

  const content = {
    km: {
      title: 'ជំនួយការ AI ផ្ទាល់ខ្លួនរបស់ Sokchea',
      subtitle: 'ត្រៀមខ្លួនជួយឆ្លើយសំណួរអំពីជំនាញ គម្រោង និងបទពិសោធន៍',
      statusBadge: 'កំពុងដំណើរការ • AI Smart Guide',
      placeholder: 'សរសេរសំណួររបស់អ្នកអំពីជំនាញ គម្រោង ឬការទាក់ទង...',
      clearChat: 'សម្អាតសារ',
      welcome:
        'សួស្តី! ខ្ញុំជាជំនួយការ AI របស់ Mao Sokchea។ ខ្ញុំអាចជួយណែនាំអ្នកលម្អិតអំពីជំនាញសរសេរកូដ Backend API (Python FastAPI, Laravel), Frontend (React, Tailwind CSS), ប្រព័ន្ធមូលដ្ឋានទិន្នន័យ (PostgreSQL, MySQL, SQL Server, Oracle) ក៏ដូចជាគម្រោងជាក់ស្តែងដែលគាត់បានបង្កើត និងរបៀបទាក់ទងធ្វើការជាមួយគាត់។ តើអ្នកចង់ចាប់ផ្តើមសួរពីចំណុចណាដែរ?',
      suggestions: [
        'តើគាត់មានជំនាញ និងបច្ចេកវិទ្យាអ្វីខ្លះ?',
        'បង្ហាញគម្រោងលេចធ្លោ និងប្រព័ន្ធដែលគាត់បានសាងសង់',
        'តើគាត់ផ្តោតលើផ្នែកណាជាចម្បង និងទាក់ទងតាមណា?'
      ]
    },
    en: {
      title: "Mao Sokchea's AI Assistant",
      subtitle: 'Detailed guide to skills, full-stack projects & experience',
      statusBadge: 'Online • Smart Portfolio Guide',
      placeholder: 'Ask about skills, backend/frontend stack, projects, or contact...',
      clearChat: 'Clear chat',
      welcome:
        "Hello and welcome! I'm Mao Sokchea's AI Assistant. I can give you a thorough overview of his Backend API development (Python FastAPI, Laravel), Frontend engineering (React, Tailwind CSS), relational & NoSQL databases (PostgreSQL, MySQL, SQL Server, Oracle), real-world projects he has built, and how to connect with him. What would you like to explore first?",
      suggestions: [
        'What are his core skills and tech stack?',
        'Tell me about his major projects & systems',
        'What is his focus & how can I contact him?'
      ]
    }
  };

  const t = isKhmer ? content.km : content.en;

  const [messages, setMessages] = useState([
    { role: 'assistant', text: t.welcome }
  ]);

  useEffect(() => {
    setMessages([{ role: 'assistant', text: t.welcome }]);
  }, [lang, t.welcome]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const getLocalReply = (query) => {
    const q = query.toLowerCase();

    if (
      q.includes('skill') ||
      q.includes('stack') ||
      q.includes('tech') ||
      q.includes('ជំនាញ') ||
      q.includes('បច្ចេកវិទ្យា')
    ) {
      return isKhmer
        ? 'Mao Sokchea មានជំនាញរឹងមាំលើការរចនា និងអភិវឌ្ឍន៍ប្រព័ន្ធ Web Application ពេញលេញ (Full-Stack) ដោយផ្តោតខ្លាំងលើ Backend APIs ជាមួយ Python (FastAPI) និង PHP (Laravel)។ នៅផ្នែក Frontend គាត់ប្រើ React, Tailwind CSS, Angular និង Vue 3 រួមផ្សំជាមួយមូលដ្ឋានទិន្នន័យ PostgreSQL, MySQL, SQL Server និង Oracle ព្រមទាំង Docker, Linux Server និងការភ្ជាប់ API ដូចជា Telegram Bot និង KHQR។'
        : 'Mao Sokchea brings strong hands-on experience building full-stack web applications with a primary focus on Backend APIs using Python (FastAPI) and PHP (Laravel). On the frontend and UI side, he works with React, Tailwind CSS, Angular, and Vue 3, paired with PostgreSQL, MySQL, SQL Server, and Oracle databases, as well as Docker, Linux server workflows, Telegram bots, and KHQR payment integrations.';
    }

    if (
      q.includes('project') ||
      q.includes('គម្រោង') ||
      q.includes('ប្រព័ន្ធ') ||
      q.includes('system')
    ) {
      return isKhmer
        ? 'ក្នុងចំណោមគម្រោងសំខាន់ៗដែល Mao Sokchea បានបង្កើត មានដូចជា៖ (១) ប្រព័ន្ធគ្រប់គ្រងស្តុក (Inventory Management System) ដែលមានមុខងារគ្រប់គ្រងទំនិញ ផ្ទេរស្តុក កំណត់សិទ្ធិអ្នកប្រើប្រាស់ និងជូនដំណឹងតាម Telegram (២) ប្រព័ន្ធគ្រប់គ្រងសាលារៀន និងគេហទំព័រសាលា (៣) ប្រព័ន្ធលក់ភេសជ្ជៈ/កាហ្វេ និង POS និង (៤) កម្មវិធីលក់សៀវភៅ (BookStore Platform)។ អ្នកអាចចុចមើលព័ត៌មានលម្អិតនៅផ្នែក "គម្រោង" (Projects) នៅលើគេហទំព័រនេះបាន។'
        : 'Key projects built by Mao Sokchea include: (1) an Inventory Management System with stock adjustments/transfers, role-based access control, and Telegram alerts, (2) a School Management platform and bilingual school web presence, (3) a Coffee Shop & POS application, and (4) a BookStore e-commerce ecosystem. You can explore full project cards and details in the Projects section above.';
    }

    if (
      q.includes('contact') ||
      q.includes('ទាក់ទង') ||
      q.includes('telegram') ||
      q.includes('focus') ||
      q.includes('ផ្តោត')
    ) {
      return isKhmer
        ? 'Mao Sokchea កំពុងសិក្សាផ្នែកព័ត៌មានវិទ្យា (BIT) នៅសាកលវិទ្យាល័យ Build Bright University (BBU) និងផ្តោតលើការអភិវឌ្ឍ Backend APIs ប្រព័ន្ធទិន្នន័យ និងស្ថាបត្យកម្មកម្មវិធីដែលមានស្ថិរភាព។ ប្រសិនបើអ្នកចង់សាកសួរព័ត៌មានបន្ថែម ពិភាក្សាគម្រោង ឬឱកាសការងារ អ្នកអាចផ្ញើសារតាមផ្នែក "ទំនាក់ទំនង" (Contact) នៅខាងក្រោម ឬទាក់ទងតាម Telegram (@sokcheamoa) បានដោយផ្ទាល់។'
        : 'Mao Sokchea is pursuing a BIT degree at Build Bright University (BBU) while focusing on backend APIs, reliable database design, and clean modular architecture. To discuss collaboration, freelance work, or junior backend opportunities, use the Contact section on this page or reach out directly on Telegram (@sokcheamoa).';
    }

    return isKhmer
      ? 'អរគុណសម្រាប់សំណួរដ៏ល្អនេះ! ប្រសិនបើអ្នកចង់ដឹងកាន់តែជ្រៅ អ្នកអាចសួរអំពី៖ ជំនាញ និងបច្ចេកវិទ្យា (Backend / Frontend / Database), គម្រោងជាក់ស្តែងដែលគាត់បានធ្វើ, ឬ វិធីទាក់ទងផ្ទាល់ទៅកាន់ Mao Sokchea។'
      : 'Thanks for your question! If you would like more details, feel free to ask about his technical stack (Backend, Frontend, Databases), real-world projects he has built, or ways to contact Mao Sokchea directly.';
  };

  const handleSend = async (customText = null) => {
    const textToSend = customText || input.trim();
    if (!textToSend || isLoading) return;

    const userMsg = { role: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput('');
    setIsLoading(true);

    try {
      await new Promise((r) => setTimeout(r, 500));
      const reply = getLocalReply(textToSend);
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([{ role: 'assistant', text: t.welcome }]);
  };

  return (
    <div
      className={`fixed bottom-24 lg:bottom-8 right-6 z-50 ${
        isKhmer ? 'font-khmer' : 'font-sans'
      }`}
    >
      {isOpen && (
        <div
          className={`mb-3 w-[21rem] sm:w-[25rem] rounded-2xl border shadow-2xl overflow-hidden flex flex-col transition-all duration-200 ${
            isDarkMode
              ? 'bg-[#121215] border-zinc-800 text-zinc-100'
              : 'bg-white border-zinc-200 text-zinc-900'
          }`}
        >
          {/* Header with Animated AI Avatar */}
          <div className="bg-gradient-to-r from-primary via-primary to-blue-600 px-4 py-3.5 text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <AiAvatar size="md" isDarkMode={isDarkMode} />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold leading-snug truncate">
                  {t.title}
                </h3>
                <p className="text-[11px] text-white/85 leading-snug line-clamp-1 mt-0.5">
                  {t.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-200 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                  {t.statusBadge}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleClearChat}
                title={t.clearChat}
                aria-label={t.clearChat}
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
              >
                <TrashIcon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Close AI Assistant"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            className={`h-80 overflow-y-auto p-4 space-y-3.5 ${
              isDarkMode ? 'bg-[#0c0c0e]' : 'bg-zinc-50'
            }`}
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2.5 ${
                  msg.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                {msg.role === 'user' ? (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 bg-primary text-white mt-0.5">
                    <UserIcon className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="mt-0.5">
                    <AiAvatar size="sm" isDarkMode={isDarkMode} />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-tr-sm'
                      : isDarkMode
                      ? 'bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-tl-sm'
                      : 'bg-white text-zinc-700 border border-zinc-200 rounded-tl-sm shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-zinc-400 text-xs pl-10">
                <LoaderIcon className="w-3.5 h-3.5 animate-spin text-primary" />
                <span>
                  {isKhmer
                    ? 'ជំនួយការ AI កំពុងរៀបចំចម្លើយលម្អិត...'
                    : 'AI Assistant is preparing a detailed answer...'}
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div
            className={`px-3 py-2 border-t flex gap-1.5 overflow-x-auto no-scrollbar ${
              isDarkMode
                ? 'bg-[#121215] border-zinc-800'
                : 'bg-white border-zinc-100'
            }`}
          >
            {t.suggestions.map((suggestion, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(suggestion)}
                className={`text-[11px] whitespace-nowrap px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'bg-zinc-800 text-zinc-300 hover:bg-primary/20 hover:text-primary'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className={`p-3 border-t flex items-center gap-2 ${
              isDarkMode
                ? 'bg-[#121215] border-zinc-800'
                : 'bg-white border-zinc-200'
            }`}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              className={`flex-1 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary ${
                isDarkMode
                  ? 'bg-zinc-900 text-zinc-100 placeholder:text-zinc-500 border border-zinc-800'
                  : 'bg-zinc-100 text-zinc-800 placeholder:text-zinc-400'
              }`}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 rounded-xl bg-primary hover:opacity-90 disabled:opacity-40 text-white transition-opacity cursor-pointer"
              aria-label="Send message"
            >
              <SendIcon className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button with Animated AI Avatar */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-primary hover:opacity-95 text-white shadow-lg shadow-primary/30 transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer select-none"
      >
        {isOpen ? (
          <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
            <CloseIcon className="w-4 h-4" />
          </span>
        ) : (
          <AiAvatar size="sm" isDarkMode={isDarkMode} />
        )}
        <span className="text-xs sm:text-sm font-medium">
          {isOpen ? (isKhmer ? 'បិទជំនួយការ' : 'Close Assistant') : 'AI Assistant'}
        </span>
      </button>
    </div>
  );
};

export default AiAssistant;