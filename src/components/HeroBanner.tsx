import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Flame, Sparkles, Clock, Crown, ShoppingBag } from 'lucide-react';
import { CategoryId, Language } from '../types';

interface HeroBannerProps {
  language: Language;
  onSelectCategory: (cat: CategoryId) => void;
  onOpenFlashSale: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  language,
  onSelectCategory,
  onOpenFlashSale,
}) => {
  const isAr = language === 'ar';
  const [currentSlide, setCurrentSlide] = useState(0);

  // Flash sale countdown state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 35, seconds: 20 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const slides = [
    {
      id: 1,
      badgeAr: 'تشكيلة العرائس والمناسبات 2026',
      badgeEn: 'Bridal & Occasions Collection 2026',
      titleAr: 'أرقى الفساتين والمفارش الفاخرة',
      titleEn: 'Exquisite Gowns & Luxury Bedding',
      descAr: 'خصومات حصرية تصل إلى 40% على أرقى فساتين المخمل والعبايات الكويتية والأقمشة الحريرية المطرزة',
      descEn: 'Exclusive discounts up to 40% on velvet gowns, Kuwaiti abayas and embroidered silk fabrics',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop',
      category: 'women' as CategoryId,
      code: 'TAJ2026',
      bgGradient: 'from-purple-950/90 via-pink-900/80 to-transparent',
    },
    {
      id: 2,
      badgeAr: 'أناقة الصغار والأطفال',
      badgeEn: 'Chic Kids & Toddlers Collection',
      titleAr: 'أطقم بناتي وولادي لأبهى إطلالة',
      titleEn: 'Girls & Boys Stylish Outfits',
      descAr: 'فساتين أميرات بناتي، أطقم رسمية ولادي، وأفرولات قطنية لحديثي الولادة 100% قطن عضوي',
      descEn: 'Girls princess dresses, boys formal suits, and 100% organic cotton newborn onesies',
      image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=1200&auto=format&fit=crop',
      category: 'girls' as CategoryId,
      code: 'KIDS15',
      bgGradient: 'from-pink-950/90 via-rose-900/80 to-transparent',
    },
    {
      id: 3,
      badgeAr: 'عروض الأقمشة والمفروشات',
      badgeEn: 'Fabrics & Home Textile Sale',
      titleAr: 'حرير ياباني ومخمل ملكي بالطاقة',
      titleEn: 'Japanese Silk & Royal Velvet Rolls',
      descAr: 'أفخم خامات الأقمشة لتفصيل الفساتين والجلابيات مع مفارش أسرة فندقية ملكية',
      descEn: 'Premium tailoring fabric rolls and 5-star hotel luxury bridal bedding sets',
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1200&auto=format&fit=crop',
      category: 'fabrics' as CategoryId,
      code: 'HOME30',
      bgGradient: 'from-amber-950/90 via-amber-900/80 to-transparent',
    },
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, [slides.length]);

  return (
    <div className="relative bg-gray-900 text-white overflow-hidden rounded-2xl mx-4 sm:mx-6 lg:mx-8 my-4 shadow-xl border border-gray-800">
      
      {/* Background Image Carousel with Overlay */}
      <div className="relative h-[380px] sm:h-[440px] md:h-[480px] w-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.titleAr}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-10000"
            />
            {/* Dark Linear Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient}`} />

            {/* Slide Content */}
            <div className="absolute inset-0 max-w-7xl mx-auto px-6 sm:px-10 flex flex-col justify-center items-start text-right z-20 max-w-2xl">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-pink-600/90 text-white px-3 py-1 rounded-full text-xs font-bold mb-3 backdrop-blur-md shadow-lg border border-pink-400/30">
                <Crown className="w-3.5 h-3.5 text-yellow-300" />
                <span>{isAr ? slide.badgeAr : slide.badgeEn}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-black leading-tight font-['Tajawal',sans-serif] mb-3 text-white drop-shadow-md">
                {isAr ? slide.titleAr : slide.titleEn}
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-sm md:text-base text-gray-200 mb-6 line-clamp-2 sm:line-clamp-3 leading-relaxed max-w-lg">
                {isAr ? slide.descAr : slide.descEn}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onSelectCategory(slide.category)}
                  className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg hover:shadow-pink-500/50 transition-all flex items-center gap-2 active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAr ? 'تسوقي المجموعة الآن' : 'Shop Collection'}</span>
                </button>

                <div className="bg-white/15 backdrop-blur-md border border-white/20 px-3.5 py-2 rounded-full text-xs flex items-center gap-2 text-yellow-300 font-mono">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAr ? `كود الخصم: ${slide.code}` : `Promo: ${slide.code}`}</span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* SHEIN Flash Deals Floating Timer Box (Top Left / Right) */}
      <div className="absolute top-4 left-4 z-30 bg-black/80 backdrop-blur-md border border-rose-500/40 text-white p-3 rounded-2xl shadow-2xl flex items-center gap-3">
        <div className="p-2 bg-rose-600 rounded-xl text-amber-300 animate-pulse">
          <Flame className="w-5 h-5" />
        </div>
        <div>
          <div className="text-[11px] text-gray-300 font-bold flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-400" />
            <span>{isAr ? 'عروض خاطفة تنتهي خلال:' : 'Flash Sale Ends In:'}</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-xs font-black text-amber-300 mt-0.5">
            <span className="bg-gray-800 px-1.5 py-0.5 rounded">{String(timeLeft.hours).padStart(2, '0')}</span>:
            <span className="bg-gray-800 px-1.5 py-0.5 rounded">{String(timeLeft.minutes).padStart(2, '0')}</span>:
            <span className="bg-gray-800 px-1.5 py-0.5 rounded">{String(timeLeft.seconds).padStart(2, '0')}</span>
          </div>
        </div>
        <button
          onClick={onOpenFlashSale}
          className="bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-colors ml-1"
        >
          {isAr ? 'عرض الكل' : 'View All'}
        </button>
      </div>

      {/* Slide Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm transition-colors"
        aria-label="Previous Slide"
      >
        <ArrowRight className="w-5 h-5" />
      </button>

      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm transition-colors"
        aria-label="Next Slide"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      {/* Slide Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2 rounded-full transition-all ${
              i === currentSlide ? 'w-8 bg-pink-500' : 'w-2 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>

    </div>
  );
};
