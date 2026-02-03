
import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, Home, ShoppingBag, Send } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

const Success: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [lang] = useState<'en' | 'kh'>((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');
  const t = TRANSLATIONS[lang];
  
  const transactionId = searchParams.get('transaction_id') || '---';

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-[#FDFCFD]">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-gray-50 text-center relative overflow-hidden animate-pop-in">
        {/* Anime background element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500" />
        
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>

        <h1 className="text-3xl font-black text-gray-900 uppercase italic tracking-tighter mb-4">
          {lang === 'kh' ? 'បង់ប្រាក់ជោគជ័យ!' : 'Payment Successful!'}
        </h1>
        
        <p className="text-gray-500 text-sm font-medium mb-8 leading-relaxed">
          {lang === 'kh' 
            ? 'អរគុណសម្រាប់ការបញ្ជាទិញ។ ការបញ្ចូលពេជ្ររបស់អ្នកនឹងត្រូវបានដំណើរការក្នុងរយៈពេល ៦០ វិនាទី។' 
            : 'Thank you for your order. Your top-up is being processed and will be delivered within 60 seconds.'}
        </p>

        <div className="bg-gray-50 rounded-2xl p-4 mb-8 border border-gray-100">
          <div className="flex justify-between items-center text-[10px] font-black uppercase italic tracking-widest text-gray-400 mb-1">
            <span>Transaction ID</span>
            <span className="text-pink-500">Confirmed</span>
          </div>
          <p className="text-gray-900 font-black text-lg break-all italic">{transactionId}</p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <Link 
            to="/" 
            className="flex items-center justify-center gap-2 bg-[#FF4191] text-white py-4 rounded-xl font-black uppercase italic tracking-widest hover:bg-pink-600 transition-all shadow-lg shadow-pink-100 active:scale-95"
          >
            <Home className="w-4 h-4" />
            {t.home}
          </Link>
          <a 
            href="https://t.me/yxngkaiservice" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-blue-50 text-blue-600 py-4 rounded-xl font-black uppercase italic tracking-widest hover:bg-blue-100 transition-all active:scale-95"
          >
            <Send className="w-4 h-4" />
            Contact Support
          </a>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-pink-100">
            <img 
              src="https://img.freepik.com/premium-psd/cute-anime-girl-with-pink-ears-pink-bow-her-head_1020495-350053.jpg" 
              alt="Avatar" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black uppercase italic text-gray-900">YxngKai Store</p>
            <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">24/7 Fastest Topup</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
