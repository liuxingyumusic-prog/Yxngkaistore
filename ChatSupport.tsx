
import React from 'react';
import { Send, MessageCircle } from 'lucide-react';

const ChatSupport: React.FC = () => {
  return (
    <div className="fixed bottom-24 md:bottom-8 right-6 z-[150] group">
      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-5 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none translate-y-4 group-hover:translate-y-0">
        <div className="bg-white/90 backdrop-blur-md border border-pink-100 shadow-[0_20px_40px_rgba(0,0,0,0.1)] px-5 py-3 rounded-[1.5rem] flex items-center gap-3 whitespace-nowrap">
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase italic tracking-widest text-gray-800">Support Online</span>
            <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Average reply: 2 mins</span>
          </div>
          <div className="absolute top-full right-8 w-4 h-4 bg-white/90 backdrop-blur-md border-r border-b border-pink-100 rotate-45 -mt-2" />
        </div>
      </div>

      {/* Main Button */}
      <a 
        href="https://t.me/yxngkaiservice" 
        target="_blank" 
        rel="noopener noreferrer"
        className="relative block w-14 h-14 md:w-16 md:h-16 active:scale-90 transition-transform"
      >
        {/* Pulsing Rings */}
        <div className="absolute inset-0 bg-pink-500 rounded-full animate-ping opacity-20" />
        <div className="absolute inset-0 bg-pink-500 rounded-full animate-pulse opacity-10" />
        
        {/* The Button Body */}
        <div className="relative w-full h-full bg-white rounded-full p-1 shadow-2xl border-2 border-pink-100 group-hover:border-pink-500 transition-all duration-700 overflow-hidden">
          <img 
            src="https://img.freepik.com/premium-psd/cute-anime-girl-with-pink-ears-pink-bow-her-head_1020495-350053.jpg" 
            alt="Support Logo" 
            className="w-full h-full object-cover rounded-full"
          />
          
          {/* Floating Telegram Icon Overlay */}
          <div className="absolute bottom-0 right-0 bg-[#26A5E4] p-1.5 rounded-full border-2 border-white shadow-lg transform translate-x-1 translate-y-1 group-hover:rotate-12 transition-transform">
            <Send className="w-3.5 h-3.5 text-white fill-white" />
          </div>
        </div>

        {/* Floating Bubble Indicator */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white rounded-full flex items-center justify-center text-[10px] font-black border-2 border-white shadow-lg animate-bounce">
          1
        </div>
      </a>
    </div>
  );
};

export default ChatSupport;
