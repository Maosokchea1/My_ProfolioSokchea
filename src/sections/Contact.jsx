import React, { useState } from 'react';

const Contact = ({ t, isDarkMode, lang }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: null, message: '' }); // 'success' | 'error' | null
  const [loading, setLoading] = useState(false);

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status.type) setStatus({ type: null, message: '' });
  };

  const escapeHtml = (str) =>
    str
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setStatus({ type: null, message: '' });

    const BOT_TOKEN = process.env.REACT_APP_TELEGRAM_BOT_TOKEN || '8238427766:AAHosmOVxtdASC0l9AOdJT25upMzPa7GLKA';
    const CHAT_ID = process.env.REACT_APP_TELEGRAM_CHAT_ID || '1302983925';

    const sentAt = new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const text = [
      '📬 <b>New Portfolio Message</b>',
      '',
      `👤 <b>Name:</b> ${escapeHtml(formData.name.trim())}`,
      `📧 <b>Email:</b> ${escapeHtml(formData.email.trim())}`,
      `🕒 <b>Time:</b> ${sentAt}`,
      '',
      `💬 <b>Message:</b>\n${escapeHtml(formData.message.trim())}`,
    ].join('\n');

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
          parse_mode: 'HTML',
        }),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message:
            t?.contact?.successMessage ||
            (isKhmer
              ? 'សាររបស់អ្នកត្រូវបានបញ្ជូនដោយជោគជ័យ! ខ្ញុំនឹងឆ្លើយតបទៅកាន់អ្នកវិញក្នុងពេលឆាប់ៗ។'
              : 'Your message has been sent successfully! I will get back to you soon.'),
        });
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => {
          setStatus({ type: null, message: '' });
        }, 6000);
      } else {
        setStatus({
          type: 'error',
          message: isKhmer
            ? 'បរាជ័យក្នុងការផ្ញើសារទៅកាន់ Telegram។ សូមព្យាយាមម្តងទៀត!'
            : 'Failed to send message to Telegram. Please try again.',
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus({
        type: 'error',
        message: isKhmer
          ? 'មានបញ្ហាការតភ្ជាប់អ៊ីនធឺណិត (Network Error)!'
          : 'Network error! Please check your connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className={`py-20 border-t transition-colors duration-200 ${currentFontClass} ${
        isDarkMode ? 'border-zinc-800/80 bg-[#0c0c0e] text-white' : 'border-zinc-100 bg-white text-zinc-900'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            {isKhmer ? 'ទំនាក់ទំនង' : 'Get In Touch'}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            {t?.contact?.title || (isKhmer ? 'ទំនាក់ទំនងមកខ្ញុំ' : 'Contact Me')}
          </h2>
          <p className={`mt-2 text-sm sm:text-base max-w-xl mx-auto ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {t?.contact?.subtitle ||
              (isKhmer
                ? 'មានសំណួរ ឬចង់ពិភាក្សាអំពីគម្រោង? សូមផ្ញើសារមកខ្ញុំបានគ្រប់ពេល។'
                : 'Have a question or looking to build something together? Send a message below.')}
          </p>
        </div>

        {/* Contact Info Cards — Matching Solid Badge + White Icon Style */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-center">
          {/* Telegram Card */}
          <a
            href="https://t.me/sokcheamoa"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-5 rounded-2xl border flex flex-col items-center justify-center cursor-pointer select-none transition-colors duration-200 hover:border-sky-500/60 ${
              isDarkMode
                ? 'border-zinc-800 bg-zinc-900/40 text-zinc-300'
                : 'border-zinc-200 bg-zinc-50/80 text-zinc-700'
            }`}
          >
            <div className="w-11 h-11 mb-3 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-xs">
              <svg {...iconProps} className="w-5 h-5 text-white">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </div>
            <p className="text-xs text-zinc-400 mb-0.5">Telegram</p>
            <p className="text-sm font-semibold text-sky-500 flex items-center gap-1">
              <span>@sokcheamoa</span>
              <span aria-hidden="true">↗</span>
            </p>
          </a>

          {/* Location Card */}
          <div
            className={`p-5 rounded-2xl border flex flex-col items-center justify-center select-none transition-colors duration-200 ${
              isDarkMode
                ? 'border-zinc-800 bg-zinc-900/40 text-zinc-300'
                : 'border-zinc-200 bg-zinc-50/80 text-zinc-700'
            }`}
          >
            <div className="w-11 h-11 mb-3 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-xs">
              <svg {...iconProps} className="w-5 h-5 text-white">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <p className="text-xs text-zinc-400 mb-0.5">{isKhmer ? 'ទីតាំង' : 'Location'}</p>
            <p className="text-sm font-semibold">
              {isKhmer ? 'ភ្នំពេញ, កម្ពុជា' : 'Phnom Penh, Cambodia'}
            </p>
          </div>

          {/* Status Card */}
          <div
            className={`p-5 rounded-2xl border flex flex-col items-center justify-center select-none transition-colors duration-200 ${
              isDarkMode
                ? 'border-zinc-800 bg-zinc-900/40 text-zinc-300'
                : 'border-zinc-200 bg-zinc-50/80 text-zinc-700'
            }`}
          >
            <div className="w-11 h-11 mb-3 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <svg {...iconProps} className="w-5 h-5 text-white">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <p className="text-xs text-zinc-400 mb-0.5">{isKhmer ? 'ស្ថានភាព' : 'Status'}</p>
            <p className="text-sm font-semibold text-emerald-500 flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              <span>{isKhmer ? 'រួចរាល់សម្រាប់ការងារ' : 'Available for Work'}</span>
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className={`p-6 sm:p-8 rounded-3xl border ${
            isDarkMode ? 'border-zinc-800 bg-zinc-900/30' : 'border-zinc-200 bg-white shadow-xs'
          }`}
        >
          {/* Status Alert Banner */}
          {status.type && (
            <div
              role="alert"
              className={`mb-6 p-4 rounded-xl border text-sm text-center font-medium flex items-center justify-center gap-2.5 ${
                status.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-white ${
                  status.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'
                }`}
              >
                <svg {...iconProps} className="w-3.5 h-3.5 text-white">
                  {status.type === 'success' ? (
                    <path d="M20 6 9 17l-5-5" />
                  ) : (
                    <>
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </>
                  )}
                </svg>
              </span>
              <span>{status.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {/* Name Input */}
            <div>
              <label
                className={`flex items-center gap-2 text-xs font-semibold mb-2 ${
                  isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                <span className="w-6 h-6 rounded-md bg-violet-600 text-white flex items-center justify-center">
                  <svg {...iconProps} className="w-3.5 h-3.5 text-white">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <span>{t?.contact?.nameLabel || (isKhmer ? 'ឈ្មោះរបស់អ្នក' : 'Name')}</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={t?.contact?.namePlaceholder || (isKhmer ? 'បញ្ចូលឈ្មោះរបស់អ្នក...' : 'John Doe')}
                className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                  isDarkMode
                    ? 'bg-zinc-900/80 border-zinc-800 text-white focus:border-primary focus:ring-2 focus:ring-primary/20'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20'
                }`}
              />
            </div>

            {/* Email Input */}
            <div>
              <label
                className={`flex items-center gap-2 text-xs font-semibold mb-2 ${
                  isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                <span className="w-6 h-6 rounded-md bg-sky-600 text-white flex items-center justify-center">
                  <svg {...iconProps} className="w-3.5 h-3.5 text-white">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span>{t?.contact?.emailLabel || (isKhmer ? 'អ៊ីមែល' : 'Email')}</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={t?.contact?.emailPlaceholder || 'example@gmail.com'}
                className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                  isDarkMode
                    ? 'bg-zinc-900/80 border-zinc-800 text-white focus:border-primary focus:ring-2 focus:ring-primary/20'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20'
                }`}
              />
            </div>
          </div>

          {/* Message Area */}
          <div className="mb-6">
            <label
              className={`flex items-center gap-2 text-xs font-semibold mb-2 ${
                isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
              }`}
            >
              <span className="w-6 h-6 rounded-md bg-emerald-600 text-white flex items-center justify-center">
                <svg {...iconProps} className="w-3.5 h-3.5 text-white">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <span>{t?.contact?.messageLabel || (isKhmer ? 'សារ' : 'Message')}</span>
            </label>
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder={
                t?.contact?.messagePlaceholder ||
                (isKhmer ? 'សរសេរសាររបស់អ្នកនៅទីនេះ...' : 'Write your message here...')
              }
              className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors resize-none ${
                isDarkMode
                  ? 'bg-zinc-900/80 border-zinc-800 text-white focus:border-primary focus:ring-2 focus:ring-primary/20'
                  : 'bg-zinc-50 border-zinc-200 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20'
              }`}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm text-white bg-primary hover:opacity-95 transition-opacity cursor-pointer flex items-center justify-center gap-2.5 disabled:opacity-50 select-none shadow-md shadow-primary/25"
          >
            <svg {...iconProps} className="w-4 h-4 text-white">
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
            <span>
              {loading
                ? isKhmer
                  ? 'កំពុងផ្ញើ...'
                  : 'Sending...'
                : t?.contact?.submitBtn || (isKhmer ? 'ផ្ញើសារ' : 'Send Message')}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;