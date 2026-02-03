
import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  User, Star, CheckCircle, Loader2, ShoppingCart, Gem, ArrowLeft
} from 'lucide-react';
import { GAMES, TRANSLATIONS, ML_STANDARD } from '../constants';
import { Package } from '../types';

async function generateSHA1(message: string) {
  const msgUint8 = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-1', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

const UniversalShop: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const game = useMemo(() => GAMES.find(g => g.id === gameId), [gameId]);
  
  const [lang] = useState<'en' | 'kh'>((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');
  const t = TRANSLATIONS[lang];
  
  const [userId, setUserId] = useState('');
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const packages = useMemo(() => ML_STANDARD.slice(0, 15), []); // Generic package list
  const selectedPackage = useMemo(() => packages.find(p => p.id === selectedPackageId), [selectedPackageId, packages]);

  const handleVerify = () => {
    if (!userId) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
    }, 1000);
  };

  const handleBuyNow = async () => {
    if (!isVerified || !selectedPackage) return;
    setIsRedirecting(true);
    
    const profile_key = "DSUjvzSC856301smilksoBribUzMpO5J";
    const my_payment_url = "https://khqr.cc/api/payment/request/ROzdp7B6cpvEvDNjOizHGgLW9TpKsY6W";
    const transaction_id = Date.now().toString();
    const amount = selectedPackage.price.toFixed(2);
    const success_url = "https://yxngkaistore.netlify.app/success";
    const remark = `Topup for ${game?.name} ID: ${userId}`;
    
    const hashData = profile_key + transaction_id + amount + success_url + remark;
    const hash = await generateSHA1(hashData);
    
    const params = new URLSearchParams({
      transaction_id,
      amount,
      success_url,
      remark,
      hash
    });
    
    window.location.href = `${my_payment_url}?${params.toString()}`;
  };

  if (!game) return <div className="p-20 text-center">Game not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 pb-40 md:pb-20 pt-4 bg-[#FDFCFD]">
      <button onClick={() => navigate('/')} className="mb-6 flex items-center gap-2 text-gray-500 font-bold hover:text-pink-500 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </button>

      <div className="relative h-44 md:h-64 w-full rounded-3xl overflow-hidden mb-8 shadow-lg border-2 border-white">
        <img src={game.image} alt={game.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 flex items-end p-6">
          <h1 className="text-white text-3xl font-black uppercase italic tracking-tighter">{game.name}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-50">
            <h2 className="text-xl font-black text-gray-800 uppercase italic mb-6">1. Account Information</h2>
            <input 
              type="text" 
              placeholder="User ID / Player ID" 
              className={`w-full px-5 py-4 rounded-2xl border-2 outline-none font-black text-lg transition-all ${isVerified ? 'border-green-400 bg-green-50' : 'border-gray-50 focus:border-pink-500'}`} 
              value={userId} 
              onChange={(e) => { setUserId(e.target.value); setIsVerified(false); }} 
            />
            <button onClick={handleVerify} className="mt-6 flex items-center gap-3 px-8 py-4 rounded-xl font-black text-xs uppercase italic bg-[#FF4191] text-white shadow-lg">
              {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : (isVerified ? <CheckCircle className="w-4 h-4" /> : <User className="w-4 h-4" />)}
              {isVerified ? "Verified" : "Verify Account"}
            </button>
          </section>

          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-50">
            <h2 className="text-xl font-black text-gray-800 uppercase italic mb-6">2. Select Package</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {packages.map((pkg) => (
                <button 
                  key={pkg.id} 
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`p-5 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${selectedPackageId === pkg.id ? 'border-pink-400 bg-pink-50' : 'border-gray-50'}`}
                >
                  <Gem className="w-6 h-6 text-pink-500" />
                  <span className="font-bold text-gray-800 uppercase text-[10px]">{pkg.amount}</span>
                  <span className="text-pink-600 font-black italic text-lg">${pkg.price.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-pink-50">
              <h3 className="font-black text-gray-800 uppercase italic text-2xl flex items-center gap-3 mb-8">
                <ShoppingCart className="w-6 h-6 text-pink-500" /> Summary
              </h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center"><span className="text-gray-400 text-xs font-black uppercase">User ID</span><span className="text-gray-900 font-black italic">{userId || '-'}</span></div>
                <div className="pt-6 border-t border-gray-100 flex justify-between items-baseline">
                  <span className="text-gray-800 font-black text-xs uppercase italic">Total</span>
                  <span className="text-[#FF4191] text-4xl font-black italic">${selectedPackage?.price.toFixed(2) || '0.00'}</span>
                </div>
              </div>
              <button 
                onClick={handleBuyNow} 
                disabled={!isVerified || !selectedPackageId || isRedirecting} 
                className="w-full py-5 rounded-2xl font-black text-white uppercase italic shadow-xl bg-[#FF4191] hover:bg-pink-600 disabled:bg-gray-200 transition-all active:scale-95"
              >
                {isRedirecting ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : "Checkout Now"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversalShop;
