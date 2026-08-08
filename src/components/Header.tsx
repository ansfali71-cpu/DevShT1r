import React, { useState } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Globe, 
  ChevronDown, 
  X, 
  Sparkles, 
  Flame, 
  Crown,
  Menu,
  PhoneCall
} from 'lucide-react';
import { CategoryId, Currency, Language } from '../types';
import { CATEGORIES } from '../data/products';
import { CURRENCY_LABELS, formatPrice } from '../utils/currency';

interface HeaderProps {
  currentCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  currency: Currency;
  onChangeCurrency: (curr: Currency) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  cartCount: number;
  cartTotalYER: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenMobileMenu: () => void;
  isFlashSaleActive: boolean;
  onToggleFlashSale: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentCategory,
  onSelectCategory,
  currency,
  onChangeCurrency,
  language,
  onChangeLanguage,
  cartCount,
  cartTotalYER,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  isFlashSaleActive,
  onToggleFlashSale,
}) => {
  const isAr = language === 'ar';
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const popularSearches = isAr
    ? ['فساتين سهرة', 'عبايات كويتية', 'مفارش عرائس', 'حرير مطرز', 'أطقم ولادي']
    : ['Evening Dresses', 'Kuwaiti Abayas', 'Bridal Bedding', 'Silk Fabric', 'Boys Suits'];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm transition-all border-b border-gray-100">
      {/* Top Announcement Ticker Banner */}
      <div className="bg-gradient-to-r from-pink-600 via-rose-600 to-purple-700 text-white text-xs py-1.5 px-4 font-medium overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-center md:text-right">
          <div className="flex items-center gap-2 mx-auto md:mx-0">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-yellow-300" />
            <span>
              {isAr 
                ? 'توصيل سريع لكافة المحافظات | خصم 25% للعملاء الجدد | كود الخصم: TAJ2026' 
                : 'Fast Express Delivery | 25% Off New Customers | Code: TAJ2026'}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] text-pink-100">
            <span className="flex items-center gap-1">
              <PhoneCall className="w-3 h-3" />
              {isAr ? 'خدمة العملاء: 967770000000' : 'Support: +967 770000000'}
            </span>
            <span>|</span>
            <span>{isAr ? 'ضمان إرجاع خلال 7 أيام' : '7 Days Easy Returns'}</span>
          </div>
        </div>
      </div>

      {/* Main Top Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3 md:gap-6">
        
        {/* Mobile Hamburger + Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 text-gray-700 hover:text-black rounded-lg hover:bg-gray-100"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo with Crown Motif */}
          <button 
            onClick={() => onSelectCategory('all')} 
            className="flex items-center gap-2 group text-right cursor-pointer select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-600 via-rose-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-pink-200 group-hover:scale-105 transition-transform">
              <Crown className="w-5 h-5 text-amber-200" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-gray-900 via-rose-950 to-pink-700 bg-clip-text text-transparent font-['Tajawal',sans-serif]">
                تاج لاين
              </span>
              <span className="text-[10px] tracking-widest uppercase font-bold text-gray-400 -mt-1 font-sans">
                TAJ LINE
              </span>
            </div>
          </button>
        </div>

        {/* SHEIN-Style Center Search Input */}
        <div className="hidden md:flex flex-1 max-w-xl relative">
          <div className="relative w-full flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isAr ? 'ابحث عن فساتين، عبايات، مفارش، أقمشة...' : 'Search dresses, abayas, bedding, fabrics...'}
              className="w-full bg-gray-100 border border-transparent focus:border-rose-400 focus:bg-white text-gray-900 text-sm rounded-full py-2.5 pr-11 pl-10 focus:outline-none transition-all shadow-inner"
            />
            <Search className="w-5 h-5 text-gray-400 absolute right-4 pointer-events-none" />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="absolute left-3 text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Popular Tag Suggestions below search when typing or empty */}
          {searchQuery.length === 0 && (
            <div className="absolute top-full right-0 left-0 mt-1 bg-white border border-gray-100 rounded-2xl shadow-xl p-3 z-50 hidden group-focus-within:block">
              <p className="text-xs font-semibold text-gray-400 mb-2">
                {isAr ? 'الأكثر بحثاً الآن 🔥' : 'Popular Searches 🔥'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {popularSearches.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => onSearchChange(tag)}
                    className="text-xs bg-gray-100 hover:bg-rose-50 hover:text-rose-600 text-gray-700 px-3 py-1 rounded-full transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Tools: Language, Currency, Wishlist, Cart */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Multi-Currency Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowCurrencyDropdown(!showCurrencyDropdown);
                setShowLangDropdown(false);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-100 transition-colors border border-gray-200"
              title={isAr ? 'تغيير العملة' : 'Change Currency'}
            >
              <span className="text-pink-600">{CURRENCY_LABELS[currency][language]}</span>
              <span className="hidden sm:inline text-gray-500 font-sans">({currency})</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>

            {showCurrencyDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-xl py-1.5 w-36 z-50 animate-in fade-in slide-in-from-top-2">
                {(['YER', 'SAR', 'USD'] as Currency[]).map((curr) => (
                  <button
                    key={curr}
                    onClick={() => {
                      onChangeCurrency(curr);
                      setShowCurrencyDropdown(false);
                    }}
                    className={`w-full text-right px-3 py-2 text-xs flex items-center justify-between hover:bg-pink-50 transition-colors ${
                      currency === curr ? 'font-bold text-pink-600 bg-pink-50/50' : 'text-gray-700'
                    }`}
                  >
                    <span>{curr === 'YER' ? (isAr ? 'الريال اليمني' : 'Yemeni Rial') : curr === 'SAR' ? (isAr ? 'الريال السعودي' : 'Saudi Riyal') : (isAr ? 'الدولار الأمريكي' : 'US Dollar')}</span>
                    <span className="font-sans text-gray-400 text-[10px]">{CURRENCY_LABELS[curr].symbol}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language Switcher */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => {
                onChangeLanguage(language === 'ar' ? 'en' : 'ar');
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
              title={isAr ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="w-3.5 h-3.5 text-gray-500" />
              <span>{language === 'ar' ? 'EN' : 'العربية'}</span>
            </button>
          </div>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-full transition-colors"
            title={isAr ? 'المفضلة' : 'Wishlist'}
          >
            <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 bg-gradient-to-r from-gray-900 to-black text-white px-3.5 py-2 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all shadow-md hover:shadow-pink-200 active:scale-95"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden md:flex flex-col text-right text-xs leading-tight">
              <span className="text-[10px] text-gray-300">{isAr ? 'السلة' : 'Cart'}</span>
              <span className="font-bold text-yellow-300">
                {cartCount > 0 ? formatPrice(cartTotalYER, currency, language) : (isAr ? 'فارغة' : 'Empty')}
              </span>
            </div>
          </button>

        </div>
      </div>

      {/* Mobile Search Input Row */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={isAr ? 'ابحث عن منتجات تاج لاين...' : 'Search TAJ LINE products...'}
            className="w-full bg-gray-100 text-gray-900 text-xs rounded-full py-2 pr-9 pl-8 focus:outline-none focus:bg-white border focus:border-rose-400"
          />
          <Search className="w-4 h-4 text-gray-400 absolute right-3 top-2.5 pointer-events-none" />
          {searchQuery && (
            <button 
              onClick={() => onSearchChange('')}
              className="absolute left-3 top-2.5 text-gray-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Secondary Category Horizontal Menu (SHEIN Navigation) */}
      <nav className="bg-gray-50 border-t border-gray-100 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 sm:gap-2 text-xs font-semibold whitespace-nowrap py-1">
          
          <button
            onClick={() => onSelectCategory('all')}
            className={`px-3 py-2 rounded-lg transition-colors ${
              currentCategory === 'all' && !isFlashSaleActive
                ? 'bg-pink-600 text-white shadow-sm'
                : 'text-gray-700 hover:text-pink-600 hover:bg-gray-100'
            }`}
          >
            {isAr ? 'الكل' : 'All Products'}
          </button>

          {/* Main Categories */}
          {CATEGORIES.map((cat) => {
            const isActive = currentCategory === cat.id && !isFlashSaleActive;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1 ${
                  isActive
                    ? 'bg-pink-600 text-white shadow-sm'
                    : 'text-gray-700 hover:text-pink-600 hover:bg-gray-100'
                }`}
              >
                <span>{isAr ? cat.nameAr : cat.nameEn}</span>
              </button>
            );
          })}

          <div className="h-4 w-px bg-gray-300 mx-1 hidden sm:block" />

          {/* Flash Deals Tab */}
          <button
            onClick={onToggleFlashSale}
            className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1 ${
              isFlashSaleActive
                ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white font-bold shadow-md animate-pulse'
                : 'text-rose-600 hover:bg-rose-50 font-bold'
            }`}
          >
            <Flame className="w-4 h-4 text-amber-400" />
            <span>{isAr ? 'عروض خاطفة 🔥' : 'Flash Deals 🔥'}</span>
          </button>

        </div>
      </nav>
    </header>
  );
};
