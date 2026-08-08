import React from 'react';
import { Crown, Phone, Mail, MapPin, Heart, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { CategoryId, Language } from '../types';
import { STORE_WHATSAPP_NUMBER } from '../utils/whatsapp';

interface FooterProps {
  language: Language;
  onSelectCategory: (cat: CategoryId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onSelectCategory,
}) => {
  const isAr = language === 'ar';

  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800 font-['Cairo',sans-serif] mt-16 pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Guarantee Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-10 border-b border-gray-800/80 text-center text-xs">
          <div className="p-4 rounded-2xl bg-gray-900/60 border border-gray-800/80 flex flex-col items-center">
            <Truck className="w-6 h-6 text-pink-500 mb-2" />
            <span className="font-bold text-white mb-1">{isAr ? 'شحن وسريع وآمن' : 'Fast Regional Express'}</span>
            <span className="text-[11px] text-gray-400">{isAr ? 'توصيل مباشر لكافة المحافظات' : 'Direct delivery across regions'}</span>
          </div>

          <div className="p-4 rounded-2xl bg-gray-900/60 border border-gray-800/80 flex flex-col items-center">
            <RefreshCw className="w-6 h-6 text-rose-500 mb-2" />
            <span className="font-bold text-white mb-1">{isAr ? 'استبدال خلال 7 أيام' : 'Easy 7-Day Returns'}</span>
            <span className="text-[11px] text-gray-400">{isAr ? 'مرونة تامة واستبدال المقاسات' : 'Size swap guarantee'}</span>
          </div>

          <div className="p-4 rounded-2xl bg-gray-900/60 border border-gray-800/80 flex flex-col items-center">
            <ShieldCheck className="w-6 h-6 text-amber-400 mb-2" />
            <span className="font-bold text-white mb-1">{isAr ? 'أقمشة كواليتي ممتاز' : 'Premium Fabric Quality'}</span>
            <span className="text-[11px] text-gray-400">{isAr ? 'مخمل وحرير وكريب ياباني فاخر' : '100% fine textiles'}</span>
          </div>

          <div className="p-4 rounded-2xl bg-gray-900/60 border border-gray-800/80 flex flex-col items-center">
            <Crown className="w-6 h-6 text-yellow-300 mb-2" />
            <span className="font-bold text-white mb-1">{isAr ? 'تجربة أسلوب شين SHEIN' : 'SHEIN Style & Trend'}</span>
            <span className="text-[11px] text-gray-400">{isAr ? 'أحدث موديلات الأزياء أولاً بأول' : 'Latest trendy releases'}</span>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-10 border-b border-gray-800/80">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-600 via-rose-500 to-amber-500 flex items-center justify-center text-white shadow-md">
                <Crown className="w-5 h-5 text-amber-200" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-white font-['Tajawal',sans-serif]">تاج لاين</span>
                <span className="text-[10px] tracking-widest text-gray-400 font-sans">TAJ LINE</span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              {isAr 
                ? 'متجر تاج لاين للوجهة الأولى للتسوق الراقي للأزياء النسائية، ملابس الأطفال، المفروشات الفندقية، والأقمشة الحريرية الفاخرة.'
                : 'TAJ LINE is your premier destination for women fashion, kids wear, bridal bedding, and luxury silk fabrics.'}
            </p>

            <div className="flex items-center gap-3 pt-1 text-xs text-amber-300 font-bold">
              <span>{isAr ? 'العملات المدعومة:' : 'Supported Currencies:'}</span>
              <span className="bg-gray-900 border border-gray-800 px-2 py-1 rounded-md text-[10px]">الريال اليمني (YER)</span>
              <span className="bg-gray-900 border border-gray-800 px-2 py-1 rounded-md text-[10px]">الريال السعودي (SAR)</span>
              <span className="bg-gray-900 border border-gray-800 px-2 py-1 rounded-md text-[10px]">USD $</span>
            </div>
          </div>

          {/* Categories Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white font-['Tajawal',sans-serif] border-r-2 border-pink-500 pr-2">
              {isAr ? 'أقسام المتجر' : 'Store Categories'}
            </h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => onSelectCategory('women')} className="hover:text-pink-400 transition-colors">
                  {isAr ? 'نسائي - فساتين سهرة وعبايات' : 'Women - Dresses & Abayas'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('girls')} className="hover:text-pink-400 transition-colors">
                  {isAr ? 'بناتي - أطقم ونوم ومناسبات' : 'Girls Wear'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('boys')} className="hover:text-pink-400 transition-colors">
                  {isAr ? 'ولادي - أطقم رسمية وجينز' : 'Boys Formal & Casual'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('kids')} className="hover:text-pink-400 transition-colors">
                  {isAr ? 'أطفال - حديثي الولادة قطن 100%' : 'Newborn Cotton Wear'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('home')} className="hover:text-pink-400 transition-colors">
                  {isAr ? 'مفروشات - مفارش عرائسي ولحافات' : 'Bridal Bedding & Quilts'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('fabrics')} className="hover:text-pink-400 transition-colors">
                  {isAr ? 'أقمشة - حرير طبيعي ومخمل ملكي' : 'Fabrics - Pure Silk & Velvet'}
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Support & Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white font-['Tajawal',sans-serif] border-r-2 border-pink-500 pr-2">
              {isAr ? 'تواصل معنا' : 'Contact Support'}
            </h3>
            <div className="space-y-2.5 text-xs text-gray-400">
              <a 
                href={`https://wa.me/${STORE_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:underline font-bold bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-800/50"
              >
                <span>💬 {isAr ? 'طلب واتساب مباشر:' : 'WhatsApp:'} 967770000000</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{isAr ? 'المقر الرئيسي: اليمن / المحافظات والخليج' : 'Main Branch: Yemen & Gulf'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-pink-500 shrink-0" />
                <span>info@tajline-store.com</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white font-['Tajawal',sans-serif] border-r-2 border-pink-500 pr-2">
              {isAr ? 'النشرة البريدية والعروض' : 'Stay Updated'}
            </h3>
            <p className="text-xs text-gray-400">
              {isAr ? 'اشتركي للحصول على كود خصم 20% فوراً وعروض العيد الحصرية.' : 'Subscribe for instant 20% promo code!'}
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-gray-900 border border-gray-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-pink-500"
              />
              <button
                onClick={() => alert(isAr ? 'شكراً لاشتراكك في متجر تاج لاين! 👑' : 'Thank you for subscribing!')}
                className="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs py-2 rounded-xl transition-all"
              >
                {isAr ? 'اشتراك مجاني' : 'Subscribe'}
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Mandatory Copyright Section */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center sm:text-right">
          
          <div className="flex items-center gap-1 font-medium">
            <span>© 2026 TAJ LINE تاج لاين. جميع الحقوق محفوظة.</span>
          </div>

          {/* Mandatory Requirement Text */}
          <div className="bg-gray-900 text-amber-300 font-bold px-4 py-2 rounded-xl border border-gray-800 shadow-inner flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-yellow-400" />
            <span className="text-sm tracking-wide">تطوير وبرمجة عواد الوجيه</span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <span>الدفع عند الاستلام</span>
            <span>•</span>
            <span>الكريمي والنجم</span>
            <span>•</span>
            <span>تحويل بنكي</span>
          </div>

        </div>

      </div>
    </footer>
  );
};
