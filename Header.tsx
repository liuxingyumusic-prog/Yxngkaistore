
import React, { useState, useEffect } from 'react';
import { Menu, LogIn, Bell, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TRANSLATIONS } from '../constants';

const Header: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'kh'>((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');

  const toggleLang = () => {
    const newLang = lang === 'en' ? 'kh' : 'en';
    setLang(newLang);
    localStorage.setItem('app_lang', newLang);
    window.dispatchEvent(new Event('languageChange'));
  };

  const t = TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-[100] bg-white/80 backdrop-blur-xl border-b border-gray-100/50 px-4 md:px-8 py-2.5 md:py-3.5 flex items-center justify-between shadow-sm transition-all">
      <div className="flex items-center gap-3 md:gap-4">
        <button className="p-2 text-gray-800 hover:bg-gray-100/80 rounded-xl transition-all active:scale-90 md:hidden">
          <Menu className="w-5 h-5" />
        </button>
        <Link to="/" className="flex items-center group">
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-full overflow-hidden border-2 border-pink-100 group-hover:border-pink-500 transition-all duration-500 shadow-lg group-active:scale-90">
            <img 
              src="https://img.freepik.com/premium-psd/cute-anime-girl-with-pink-ears-pink-bow-her-head_1020495-350053.jpg" 
              alt="yxngkaistore Logo" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="flex flex-col ml-3 md:ml-4">
            <span className="font-black text-gray-900 tracking-tighter italic text-lg md:text-2xl uppercase leading-none">
              YXNGKAI<span className="text-pink-500">STORE</span>
            </span>
            <span className="text-[7px] md:text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em] md:tracking-[0.3em] mt-0.5 md:mt-1">
              {t.fastestTopup}
            </span>
          </div>
        </Link>
      </div>
      
      <div className="flex items-center gap-2 md:gap-5">
        {/* Language Switcher */}
        <button 
          onClick={toggleLang}
          className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-pink-50 rounded-2xl transition-all border border-gray-100 group active:scale-95"
        >
          {lang === 'en' ? (
            <img src="https://flagcdn.com/w40/us.png" alt="English" className="w-5 h-4 object-cover rounded-sm shadow-sm" />
          ) : (
            <img src="https://flagcdn.com/w40/kh.png" alt="Khmer" className="w-5 h-4 object-cover rounded-sm shadow-sm" />
          )}
          <span className="text-[10px] font-black uppercase italic text-gray-600 group-hover:text-pink-500 hidden sm:inline">
            {lang === 'en' ? 'EN' : 'KH'}
          </span>
        </button>

        <button className="hidden sm:flex p-2.5 text-gray-400 hover:text-pink-500 hover:bg-pink-50 rounded-2xl transition-all relative">
          <Bell className="w-5 h-5" />
          <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-pink-500 rounded-full border-2 border-white" />
        </button>
        
        <div className="h-6 w-px bg-gray-100 hidden sm:block" />

        <button className="flex items-center gap-2 bg-[#FF4191] text-white px-4 md:px-6 py-2 md:py-2.5 rounded-xl md:rounded-2xl text-[10px] md:text-xs font-black uppercase italic tracking-widest hover:bg-pink-600 transition-all shadow-lg shadow-pink-100 active:scale-95">
          <LogIn className="w-3.5 h-3.5 md:w-4 h-4" />
          <span>{t.login}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
