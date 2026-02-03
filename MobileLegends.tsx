
import React, { useState, useMemo, useEffect } from 'react';
import { 
  User, Star, Flame, CheckCircle, 
  Loader2, ShoppingCart, 
  Download, Gem
} from 'lucide-react';
import { ML_RECOMMENDED, ML_HOT, ML_STANDARD, TRANSLATIONS } from '../constants';
import { Package } from '../types';

const DIAMOND_ICON_URL = "https://kaleoz-media.seagmcdn.com/kaleoz-store/202501/oss-24fab2ea99b63acf9770a4bc3b70a563.png";
const SUPER_VALUE_ICON_URL = "https://kaleoz-media.seagmcdn.com/kaleoz-store/202503/oss-f2e65864a1bcb8ed7b2ded08be8e7d7a.png";
const WEEKLY_ELITE_ICON_URL = "https://www.crybabyst4re.com/_next/image?url=https%3A%2F%2Fcry-baby-dev.sgp1.cdn.digitaloceanspaces.com%2Fitem%2Faedc78a0-97c1-45cc-a846-d5e1f6dd00cb%2Flogo.jpeg%3Ft%3D1769716030243&w=96&q=75";
const MONTHLY_EPIC_ICON_URL = "https://www.crybabyst4re.com/_next/image?url=https%3A%2F%2Fcry-baby-dev.sgp1.cdn.digitaloceanspaces.com%2Fitem%2F9d8c5005-a512-4911-8177-77ca604bd2f7%2Flogo.jpeg%3Ft%3D1769715909052&w=96&q=75";
const WEEKLY_X5_ICON_URL = "https://kaleoz-media.seagmcdn.com/kaleoz-store/202507/oss-5688309140de008981f3f4ea00164752.png";
const TWILIGHT_ICON_URL = "https://emofly.b-cdn.net/hbd_exvhac6ayb3ZKT/width:1080/plain/https://storage.googleapis.com/takeapp/media/clvuqvjz100040cjz09zk9e7o.png";
const WEEKLY_PASS_ICON_URL = "https://kaleoz-media.seagmcdn.com/kaleoz-store/202502/oss-4d5cde2441bc0776b878d1eba42d7f74.png?x-oss-process=image/format,webp";
const ML_CAMBODIA_ICON = "https://i.postimg.cc/Qtx4w7K3/MLBB-ICON-CAMBODIA-FLAG.png";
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
  <div className="flex items-start gap-3 md:gap-4 mb-6 md:mb-8">
    <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-[#FF4191] text-white flex items-center justify-center font-black text-sm md:text-lg shrink-0 shadow-lg italic">
      {number}
    </div>
    <div className="flex flex-col">
       <h2 className="text-lg md:text-2xl font-black text-gray-800 uppercase italic tracking-tighter leading-none">{title}</h2>
       {subtitle && <p className="text-[8px] md:text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1 md:mt-1.5">{subtitle}</p>}
    </div>
  </div>
);

const PackageIcon: React.FC<{ pkg: Package; size?: string }> = ({ pkg, size = "w-10 h-10 md:w-12 md:h-12" }) => {
  const amountLower = pkg.amount.toLowerCase();
  const iconUrl = useMemo(() => {
    if (amountLower.includes('monthly epic')) return MONTHLY_EPIC_ICON_URL;
    if (amountLower.includes('weekly elite')) return WEEKLY_ELITE_ICON_URL;
    if (amountLower.includes('weekly x 5') || amountLower.includes('weekly x5')) return WEEKLY_X5_ICON_URL;
    if (amountLower.includes('twilight')) return TWILIGHT_ICON_URL;
    if (amountLower.includes('weekly') || amountLower.includes('weekly pass')) return WEEKLY_PASS_ICON_URL;
    if (amountLower.includes('super value') || amountLower.includes('ticket')) return SUPER_VALUE_ICON_URL;
    return DIAMOND_ICON_URL;
  }, [amountLower]);
  
  return (
    <div className={`${size} bg-white rounded-xl md:rounded-2xl p-1 border border-gray-50 flex items-center justify-center group-hover:scale-110 transition-transform`}>
      <img src={iconUrl} alt={pkg.amount} className="w-full h-full object-contain" />
    </div>
  );
};

const MobileLegends: React.FC = () => {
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
    }, 1200);
  };

  const handleBuyNow = async () => {
    if (!isVerified || !selectedPackage) return;
    
    setIsRedirecting(true);
    
    const profile_key = "DSUjvzSC856301smilksoBribUzMpO5J";
    const my_payment_url = "https://khqr.cc/api/payment/request/ROzdp7B6cpvEvDNjOizHGgLW9TpKsY6W";
    const transaction_id = Date.now().toString();
    const amount = selectedPackage.price.toFixed(2);
    const success_url = "https://yxngkaistore.netlify.app/success";
    const remark = `Topup ${selectedPackage.amount} for MLBB ID: ${userId}(${zoneId})`;
    
    // Generate Security Hash: sha1(profile_key + transaction_id + amount + success_url + remark)
    const hashData = profile_key + transaction_id + amount + success_url + remark;
    const hash = await generateSHA1(hashData);
    
    const params = new URLSearchParams({
      transaction_id,
      amount,
      success_url,
      remark,
      hash
    });
    
    const payment_link = `${my_payment_url}?${params.toString()}`;
    
    // Redirect to khqr.cc payment gateway
    window.location.href = payment_link;
  };

  const isBuyDisabled = !isVerified || !selectedPackageId || !userId || !zoneId || isRedirecting;

  return (
    <div className="max-w-7xl mx-auto px-4 pb-40 md:pb-20 pt-4 bg-[#FDFCFD]">
      <div className="relative h-44 md:h-80 w-full rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden mb-6 md:mb-10 shadow-lg border-2 md:border-4 border-white">
        <img src="https://yxngkaitopup.edgeone.app/assets/yxngkaistore2.png" alt="Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5 md:p-8">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="w-16 h-16 md:w-28 md:h-28 rounded-2xl bg-white p-1 border border-pink-100 shadow-xl rotate-[-2deg]">
              <img src={ML_CAMBODIA_ICON} alt="MLBB Logo" className="w-full h-full object-contain rounded-xl" />
            </div>
            <div className="flex flex-col">
              <span className="bg-pink-500 text-white px-2 py-0.5 rounded-full text-[7px] md:text-[8px] font-black uppercase tracking-widest italic self-start mb-1">Official</span>
              <h1 className="text-white text-xl md:text-5xl font-black uppercase italic leading-none tracking-tighter">Mobile Legends</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
        <div className="lg:col-span-2 space-y-6 md:space-y-10">
          <section className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-50">
            <StepHeader number={1} title={t.accountId} subtitle="Input details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder={t.accountId} 
                className={`w-full px-5 py-4 rounded-xl border-2 outline-none font-black text-lg transition-all ${isVerified ? 'border-green-400 bg-green-50/30' : 'border-gray-50 focus:border-pink-400'}`} 
                value={userId} 
                onChange={(e) => { setUserId(e.target.value); setIsVerified(false); }} 
              />
              <input 
                type="text" 
                placeholder={t.zoneId} 
                className={`w-full px-5 py-4 rounded-xl border-2 outline-none font-black text-lg transition-all ${isVerified ? 'border-green-400 bg-green-50/30' : 'border-gray-50 focus:border-pink-400'}`} 
                value={zoneId} 
                onChange={(e) => { setZoneId(e.target.value); setIsVerified(false); }} 
              />
            </div>
            <button 
              onClick={handleVerify} 
              className={`mt-6 flex items-center gap-3 px-8 py-4 rounded-xl font-black text-xs uppercase italic transition-all ${isVerified ? 'bg-green-600 text-white' : 'bg-[#FF4191] text-white shadow-lg active:scale-95'}`}
            >
              {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : (isVerified ? <CheckCircle className="w-4 h-4" /> : <User className="w-4 h-4" />)}
              {isVerified ? t.verified : t.checkAccount}
            </button>
          </section>

          <section className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-50">
            <StepHeader number={2} title={t.selectPack} subtitle="Diamonds & Passes" />
            <div className="space-y-10">
              <div>
                <h3 className="flex items-center gap-2 text-yellow-600 font-black text-[10px] uppercase mb-5 italic"><Star className="w-4 h-4 fill-yellow-600" /> {t.hotOffers}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ML_RECOMMENDED.map((pkg) => (
                    <button key={pkg.id} onClick={() => setSelectedPackageId(pkg.id)} className={`relative p-5 rounded-3xl border-2 flex items-center justify-between transition-all group ${selectedPackageId === pkg.id ? 'border-yellow-400 bg-yellow-50/30 ring-4 ring-yellow-400/5' : 'border-gray-50 hover:border-yellow-200'}`}>
                      <div className="flex flex-col">
                        <span className="font-black text-gray-800 italic uppercase text-sm md:text-lg">{pkg.amount}</span>
                        <span className="text-yellow-600 font-black text-xl italic">${pkg.price.toFixed(2)}</span>
                      </div>
                      <PackageIcon pkg={pkg} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-gray-400 font-black text-[10px] uppercase mb-5 italic"><Gem className="w-4 h-4" /> {t.standardPack}</h3>
                <div className="grid grid-cols-3 xs:grid-cols-4 md:grid-cols-5 gap-2">
                  {ML_STANDARD.map((pkg) => (
                    <button key={pkg.id} onClick={() => setSelectedPackageId(pkg.id)} className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-2 text-center transition-all ${selectedPackageId === pkg.id ? 'border-pink-400 bg-pink-50/30 ring-2 ring-pink-500/5' : 'border-gray-50 bg-white hover:border-pink-100'}`}>
                      <PackageIcon pkg={pkg} size="w-7 h-7" />
                      <span className="text-pink-500 text-[10px] font-black">${pkg.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-50">
            <StepHeader number={3} title={t.paymentMethod} subtitle="Secure gateway" />
            <div className="flex items-center gap-4 p-5 rounded-2xl border-2 border-pink-500 bg-pink-50/30 ring-4 ring-pink-500/5 transition-all">
              <img src={BAKONG_ICON} alt="Bakong" className="w-12 h-12 rounded-lg object-contain" />
              <div className="flex-1">
                <h4 className="font-black text-gray-900 text-base italic uppercase">Bakong KHQR</h4>
                <p className="text-[10px] text-gray-500 font-bold uppercase">ABA, ACLEDA, WING</p>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-pink-500 flex items-center justify-center bg-pink-500 text-white">
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>
          </section>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-pink-100/50">
              <h3 className="font-black text-gray-800 uppercase italic text-2xl flex items-center gap-3">
                <ShoppingCart className="w-6 h-6 text-pink-500" /> {t.checkout}
              </h3>
              <div className="space-y-4 mt-8">
                <div className="flex justify-between items-center"><span className="text-gray-400 text-xs font-black uppercase">{t.accountId}</span><span className="text-gray-900 font-black italic">{userId || '-'}</span></div>
                <div className="pt-6 border-t border-gray-100">
                  <span className="text-gray-800 font-black text-xs uppercase italic">{t.total}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[#FF4191] text-4xl font-black italic">${selectedPackage?.price.toFixed(2) || '0.00'}</span>
                    <span className="text-gray-400 text-xs font-bold uppercase ml-1">USD</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={handleBuyNow} 
                disabled={isBuyDisabled} 
                className={`w-full mt-8 py-5 rounded-2xl font-black text-white uppercase italic shadow-xl transition-all active:scale-95 ${isBuyDisabled ? 'bg-gray-200' : 'bg-[#FF4191] hover:bg-pink-600'}`}
              >
                {isRedirecting ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : (isVerified ? t.confirmOrder : t.checkAccount)}
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedPackage && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-2xl border-t border-gray-100 p-5 z-[100] rounded-t-[2rem] shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
          <div className="max-w-md mx-auto flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[#FF4191] text-2xl font-black italic">${selectedPackage.price.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleBuyNow} 
              disabled={isBuyDisabled} 
              className={`flex-1 py-4 rounded-xl font-black text-white uppercase italic shadow-lg active:scale-95 transition-all ${isBuyDisabled ? 'bg-gray-200' : 'bg-[#FF4191]'}`}
            >
              {isRedirecting ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : (isVerified ? t.buyNow : t.checkAccount)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileLegends;
