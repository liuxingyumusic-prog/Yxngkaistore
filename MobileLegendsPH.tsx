
import React, { useState, useMemo, useEffect } from 'react';
import { 
  User, Star, Flame, CheckCircle, 
  Loader2, ShoppingCart, Gem
} from 'lucide-react';
import { ML_RECOMMENDED, ML_HOT, ML_STANDARD, TRANSLATIONS } from '../constants';
import { Package } from '../types';

const DIAMOND_ICON_URL = "https://kaleoz-media.seagmcdn.com/kaleoz-store/202501/oss-24fab2ea99b63acf9770a4bc3b70a563.png";
const ML_PHILIPPINES_ICON = "https://i.postimg.cc/Qt443McW/MLBB-ICON-PH-FLAG.png";
const BAKONG_ICON = "https://api.nuget.org/v3-flatcontainer/kh.org.nbc.bakongkhqr/1.0.0.9/icon";

// SHA-1 Helper for Security Hash
async function generateSHA1(message: string) {
  const msgUint8 = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-1', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

const StepHeader: React.FC<{ number: number; title: string; subtitle?: string }> = ({ number, title, subtitle }) => (
  <div className="flex items-start gap-4 mb-6">
    <div className="w-10 h-10 rounded-2xl bg-pink-500 text-white flex items-center justify-center font-black text-lg shrink-0 shadow-lg italic">
      {number}
    </div>
    <div className="flex flex-col">
       <h2 className="text-xl font-black text-gray-800 uppercase italic tracking-tighter leading-none">{title}</h2>
       {subtitle && <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1.5">{subtitle}</p>}
    </div>
  </div>
);

const PackageIcon: React.FC<{ pkg: Package; size?: string }> = ({ pkg, size = "w-8 h-8" }) => {
  return <img src={DIAMOND_ICON_URL} alt={pkg.amount} className={`${size} object-contain transition-transform duration-300 group-hover:scale-110`} />;
};

const MobileLegendsPH: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'kh'>((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');
  const [userId, setUserId] = useState('');
  const [zoneId, setZoneId] = useState('');
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    const handleLangChange = () => {
      setLang((localStorage.getItem('app_lang') as 'en' | 'kh') || 'en');
    };
    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, []);

  const t = TRANSLATIONS[lang];
  const allPackages = useMemo(() => [...ML_RECOMMENDED, ...ML_HOT, ...ML_STANDARD], []);
  const selectedPackage = useMemo(() => allPackages.find(p => p.id === selectedPackageId), [selectedPackageId, allPackages]);

  const handleVerify = () => {
    if (!userId || !zoneId) return;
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
    const remark = `Topup ${selectedPackage.amount} (PH) for User: ${userId}(${zoneId})`;
    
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

  const isBuyDisabled = !isVerified || !selectedPackageId || !userId || !zoneId || isRedirecting;

  return (
    <div className="max-w-7xl mx-auto px-4 pb-32 md:pb-20">
      <div className="relative h-48 md:h-72 w-full rounded-3xl overflow-hidden mt-6 mb-8 shadow-md border border-gray-100">
        <img src="https://yxngkaitopup.edgeone.app/assets/yxngkaistore2.png" alt="Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-white p-1 shadow-lg">
              <img src={ML_PHILIPPINES_ICON} alt="PH Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-white text-2xl md:text-3xl font-black uppercase italic leading-tight">MLBB Philippines</h1>
              <p className="text-white/80 text-[10px] uppercase font-bold tracking-widest mt-1">Region: PH-Direct</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50">
            <StepHeader number={1} title={t.accountId} subtitle="Philippines Server Account" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="text" placeholder={t.accountId} className={`w-full px-5 py-4 rounded-2xl border-2 outline-none font-black text-lg transition-all ${isVerified ? 'border-green-400 bg-green-50' : 'border-gray-50 focus:border-pink-500'}`} value={userId} onChange={(e) => { setUserId(e.target.value); setIsVerified(false); }} />
              <input type="text" placeholder={t.zoneId} className={`w-full px-5 py-4 rounded-2xl border-2 outline-none font-black text-lg transition-all ${isVerified ? 'border-green-400 bg-green-50' : 'border-gray-50 focus:border-pink-500'}`} value={zoneId} onChange={(e) => { setZoneId(e.target.value); setIsVerified(false); }} />
            </div>
            <button onClick={handleVerify} className={`mt-6 flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-xs uppercase italic transition-all ${isVerified ? 'bg-green-600 text-white' : 'bg-[#FF4191] text-white shadow-lg active:scale-95'}`}>
              {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : (isVerified ? <CheckCircle className="w-4 h-4" /> : <User className="w-4 h-4" />)}
              {isVerified ? t.verified : t.checkAccount}
            </button>
          </section>

          <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50">
            <StepHeader number={2} title={t.selectPack} subtitle="PH Exclusive Diamond Bundles" />
            <div className="space-y-8">
              <div>
                <h3 className="flex items-center gap-2 text-yellow-600 font-black text-[10px] uppercase mb-5 italic"><Star className="w-4 h-4 fill-yellow-600" /> {t.hotOffers}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ML_RECOMMENDED.map((pkg) => (
                    <button key={pkg.id} onClick={() => setSelectedPackageId(pkg.id)} className={`relative p-5 rounded-3xl border-2 flex items-center justify-between transition-all group ${selectedPackageId === pkg.id ? 'border-yellow-400 bg-yellow-50/30' : 'border-gray-50 hover:border-yellow-100'}`}>
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800 italic uppercase">{pkg.amount}</span>
                        <span className="text-yellow-600 font-black text-xl italic">${pkg.price.toFixed(2)}</span>
                      </div>
                      <PackageIcon pkg={pkg} size="w-12 h-12" />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-pink-500 font-black text-[10px] uppercase mb-5 italic"><Flame className="w-4 h-4 fill-pink-500" /> PH Region Specials</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {ML_HOT.map((pkg) => (
                    <button key={pkg.id} onClick={() => setSelectedPackageId(pkg.id)} className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 text-center ${selectedPackageId === pkg.id ? 'border-pink-400 bg-pink-50/50 ring-4 ring-pink-500/5' : 'border-gray-50 bg-gray-50/30'}`}>
                      <PackageIcon pkg={pkg} size="w-10 h-10" />
                      <span className="text-pink-600 text-sm font-black italic">${pkg.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50">
            <StepHeader number={3} title={t.paymentMethod} subtitle="Payment via KHQR" />
            <div className="flex items-center gap-4 p-5 rounded-2xl border-2 border-pink-500 bg-pink-50/30 ring-4 ring-pink-500/5">
              <img src={BAKONG_ICON} alt="Bakong" className="w-14 h-14 rounded-xl object-contain" />
              <div className="flex-1">
                <h4 className="font-black text-gray-900 text-base italic uppercase">Bakong KHQR</h4>
                <p className="text-[11px] text-gray-500 font-bold uppercase">ABA, ACLEDA, WING</p>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-pink-500 bg-pink-500 text-white flex items-center justify-center">
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>
          </section>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-pink-100/50">
              <h3 className="font-black text-gray-800 uppercase italic text-2xl flex items-center gap-3 mb-6">
                <ShoppingCart className="w-6 h-6 text-pink-500" /> {t.checkout}
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center"><span className="text-gray-400 text-xs font-black uppercase">{t.accountId}</span><span className="text-gray-900 font-black italic">{userId || '-'}</span></div>
                <div className="pt-6 border-t border-gray-100">
                  <span className="text-gray-800 font-black text-xs uppercase italic">{t.total}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[#FF4191] text-4xl font-black italic">${selectedPackage?.price.toFixed(2) || '0.00'}</span>
                    <span className="text-gray-400 text-xs font-bold uppercase ml-1">USD</span>
                  </div>
                </div>
              </div>
              <button onClick={handleBuyNow} disabled={isBuyDisabled} className={`w-full mt-8 py-5 rounded-2xl font-black text-white shadow-xl transition-all uppercase tracking-widest italic ${isBuyDisabled ? 'bg-gray-200' : 'bg-[#FF4191] hover:bg-pink-600 active:scale-95'}`}>
                {isRedirecting ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : (isVerified ? t.confirmOrder : t.checkAccount)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileLegendsPH;
