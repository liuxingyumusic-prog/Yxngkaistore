
import React, { useState, useEffect } from 'react';
import { Facebook } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

const Footer: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'kh'>((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');

  useEffect(() => {
    const handleLangChange = () => {
      setLang((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');
    };
    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, []);

  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-white px-6 py-12 mt-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-pink-200">
              <img 
                src="https://img.freepik.com/premium-psd/cute-anime-girl-with-pink-ears-pink-bow-her-head_1020495-350053.jpg" 
                alt="Logo" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-gray-600 font-medium">
              yxngkaistore, {t.fastestTopup} 🚀
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Developer By : <a href="https://t.me/ttm_1213" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-600 font-bold transition-colors">Sorn Pichsomadeth</a>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="font-bold text-gray-900 mb-4">{t.quickLinks}</h3>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li className="cursor-pointer hover:text-pink-500 transition-colors">{t.home}</li>
              <li className="cursor-pointer hover:text-pink-500 transition-colors">{t.trackOrder}</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4">{t.categories}</h3>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li className="cursor-pointer hover:text-pink-500 transition-colors">Mobile Legends</li>
              <li className="cursor-pointer hover:text-pink-500 transition-colors">Free Fire</li>
            </ul>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-4">{t.followUs}</h3>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-blue-600 font-medium bg-blue-50 px-4 py-2 rounded-xl inline-flex hover:bg-blue-100 transition-all active:scale-95">
            <Facebook className="w-5 h-5" />
            Facebook
          </a>
        </div>
      </div>
      
      <div className="mt-12 pt-8 border-t border-gray-50 text-center text-gray-400 text-[10px] md:text-xs">
        <p>© 2026 yxngkaistore. All rights reserved.</p>
        <p className="mt-1">
          Developer By : <a href="https://t.me/ttm_1213" target="_blank" rel="noopener noreferrer" className="text-blue-500 font-bold hover:underline transition-all">Sorn Pichsomadeth</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
