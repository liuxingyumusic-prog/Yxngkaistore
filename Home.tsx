
import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, GAMES, TRANSLATIONS } from '../constants';
import { Flame, Star, Trophy, Clock, Search, ChevronRight } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [lang, setLang] = useState<'en' | 'kh'>((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');
  const [activeCategory, setActiveCategory] = useState('hot');

  useEffect(() => {
    const handleLangChange = () => {
      setLang((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');
    };
    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, []);

  const t = TRANSLATIONS[lang];

  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      if (activeCategory === 'hot') return true;
      if (activeCategory === 'ml') return game.name === 'Mobile Legends';
      if (activeCategory === 'ff') return game.name === 'Free Fire';
      if (activeCategory === 'pubg') return game.name === 'PUBG Mobile';
      return true;
    });
  }, [activeCategory]);

  const handleGameClick = (gameId: string) => {
    if (gameId === 'ml-cambodia') {
      navigate('/mobile-legends');
    } else if (gameId === 'ml-philippines') {
      navigate('/mobile-legends-ph');
    } else {
      navigate(`/shop/${gameId}`);
    }
  };

  return (
    <div className="pb-24 md:pb-12 bg-[#FDFCFD] min-h-screen">
      {/* Dynamic Promo Ticker */}
      <div className="bg-[#1A1A1A] text-white text-[8px] md:text-xs py-1.5 md:py-2 px-4 overflow-hidden relative">
        <div className="flex items-center gap-12 whitespace-nowrap animate-marquee">
          {[1, 2, 3].map((_, i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-2 font-bold uppercase tracking-[0.2em]">
                <Clock className="w-3 h-3 text-pink-500" />
                {t.eventStart}
              </span>
              <span className="flex items-center gap-2 font-bold uppercase tracking-[0.2em]">
                <Trophy className="w-3 h-3 text-yellow-500" />
                {t.bundleAvailable}
              </span>
              <span className="flex items-center gap-2 font-bold uppercase tracking-[0.2em]">
                <Star className="w-3 h-3 text-blue-400" />
                {t.instantDiamond}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Hero Banner Section */}
        <div className="mt-4 md:mt-8 relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-xl border-2 md:border-4 border-white aspect-[16/9] md:aspect-[3/1] group animate-fade-in">
          <img 
            src="https://yxngkaitopup.edgeone.app/assets/yxngkaistore2.png" 
            alt="Promotion Banner" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent p-6 md:p-12 flex flex-col justify-center">
            <div className="max-w-xl space-y-2 md:space-y-4">
              <h2 className={`text-white text-2xl md:text-6xl font-black uppercase italic leading-none tracking-tighter ${lang === 'kh' ? 'font-khmer leading-tight' : ''}`}>
                {t.elevatePlay}
              </h2>
              <p className="text-white/80 text-[10px] md:text-sm font-medium max-w-[200px] md:max-w-sm line-clamp-2 md:line-clamp-none">
                {t.trustedPlatform}
              </p>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-6 md:mt-12 relative">
          <div className="flex gap-2.5 overflow-x-auto pb-4 pt-2 no-scrollbar scroll-smooth snap-x">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap snap-start flex items-center gap-2 px-5 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest border-2 transition-all duration-300 ${
                  activeCategory === cat.id 
                  ? 'bg-[#FF4191] text-white border-pink-500 shadow-lg shadow-pink-100/50' 
                  : 'bg-white text-gray-400 border-gray-100 active:scale-95'
                }`}
              >
                {cat.emoji && <span className="text-sm md:text-base">{cat.emoji}</span>}
                {cat.name}
              </button>
            ))}
          </div>
          <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-[#FDFCFD] to-transparent pointer-events-none md:hidden" />
        </div>

        {/* Game Grid Container */}
        <div className="mt-4 md:mt-8 bg-white/60 backdrop-blur-xl rounded-[2rem] md:rounded-[3rem] p-5 md:p-8 shadow-sm border border-gray-100 min-h-[400px] animate-slide-up">
          <div className="flex items-center justify-between mb-6 md:mb-10 px-2">
             <div className="flex flex-col">
                <h3 className="text-lg md:text-2xl font-black text-gray-900 uppercase italic tracking-tighter">{t.topupGames}</h3>
                <div className="w-8 md:w-12 h-1 bg-pink-500 rounded-full mt-1" />
             </div>
             <div className="hidden sm:flex items-center gap-4">
               <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input 
                    type="text" 
                    placeholder={t.searchGame} 
                    className="pl-11 pr-6 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all w-64"
                  />
               </div>
             </div>
          </div>

          <div className="grid grid-cols-2 xs:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-8">
            {filteredGames.length > 0 ? (
              filteredGames.map((game, index) => (
                <div 
                  key={game.id} 
                  className="group flex flex-col gap-2 md:gap-4 cursor-pointer animate-reveal"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => handleGameClick(game.id)}
                >
                  <div className="relative w-full aspect-square rounded-[1.25rem] md:rounded-[2rem] overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-500 border-2 border-transparent group-hover:border-white">
                    <img src={game.image} alt={game.name} className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" />
                    
                    {game.isHot && (
                      <div className="absolute top-2 md:top-4 right-2 md:right-4 bg-pink-500 text-white p-1 md:p-2 rounded-lg md:rounded-2xl shadow-lg">
                        <Flame className="w-3 h-3 md:w-4 h-4 fill-white" />
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-3 md:p-5 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end h-1/2">
                       <span className="text-white text-[10px] md:text-xs font-black uppercase italic tracking-tighter leading-none">
                         {game.name}
                       </span>
                       <span className="text-pink-400 text-[7px] md:text-[8px] font-bold uppercase tracking-[0.2em] mt-1 flex items-center gap-1">
                          <div className="w-0.5 md:w-1 h-0.5 md:h-1 bg-pink-500 rounded-full" />
                          {game.region || 'Global'}
                       </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 md:py-32 flex flex-col items-center gap-4 text-center">
                <Search className="w-12 h-12 text-gray-100" />
                <h4 className="text-sm font-black italic uppercase text-gray-400 tracking-tighter">{t.noGames}</h4>
              </div>
            )}
          </div>
        </div>

        {/* Value Props */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
           {[
             { icon: <Clock className="w-5 h-5" />, label: t.delivery60s, sub: "Fastest processing", color: "bg-pink-50 text-pink-500" },
             { icon: <Star className="w-5 h-5" />, label: t.officialPartner, sub: "Verified & Secure", color: "bg-blue-50 text-blue-500" },
             { icon: <Trophy className="w-5 h-5" />, label: t.support247, sub: "We are here to help", color: "bg-yellow-50 text-yellow-600" }
           ].map((prop, i) => (
             <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${prop.color} flex items-center justify-center shrink-0`}>
                   {prop.icon}
                </div>
                <div>
                   <h4 className="font-black text-gray-900 text-[10px] uppercase italic tracking-wider">{prop.label}</h4>
                   <p className="text-[9px] text-gray-400 font-medium">{prop.sub}</p>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
