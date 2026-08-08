import React from 'react';
import { X, Filter, RotateCcw, Check, Flame } from 'lucide-react';
import { CategoryId, FilterState, Language } from '../types';
import { CATEGORIES } from '../data/products';

interface FilterSidebarProps {
  filters: FilterState;
  onUpdateFilters: (updated: Partial<FilterState>) => void;
  onResetFilters: () => void;
  language: Language;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onUpdateFilters,
  onResetFilters,
  language,
  isOpenMobile,
  onCloseMobile,
}) => {
  const isAr = language === 'ar';

  const allColors = [
    { nameAr: 'أسود', nameEn: 'Black', hex: '#111111' },
    { nameAr: 'عنابي', nameEn: 'Burgundy', hex: '#800020' },
    { nameAr: 'كحلي', nameEn: 'Navy', hex: '#000080' },
    { nameAr: 'أبيض / لؤلؤي', nameEn: 'White', hex: '#fbfbfb' },
    { nameAr: 'وردي', nameEn: 'Pink', hex: '#ffc0cb' },
    { nameAr: 'ذهبي / بيج', nameEn: 'Gold/Beige', hex: '#d4af37' },
    { nameAr: 'أخضر زمردي', nameEn: 'Emerald', hex: '#046307' },
  ];

  const allSizes = ['S', 'M', 'L', 'XL', '2XL', '2-3Y', '4-5Y', '6-7Y', '0-3M', 'King', 'Queen', '3.5M'];

  const allFabrics = ['مخمل إيطالي', 'حرير طبيعي', 'كريب ياباني', 'قطن 100%', 'شيفون بليسيه'];

  const content = (
    <div className="space-y-6 text-xs text-gray-800">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2 font-bold text-sm text-gray-900">
          <Filter className="w-4 h-4 text-pink-600" />
          <span>{isAr ? 'تصفية وتقسيم المنتجات 🔍' : 'Filter & Refine 🔍'}</span>
        </div>
        <button
          onClick={onResetFilters}
          className="text-[11px] font-bold text-rose-600 hover:underline flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
        </button>
      </div>

      {/* Sort By Dropdown */}
      <div>
        <label className="font-bold text-gray-900 block mb-2">
          {isAr ? 'ترتيب حسب:' : 'Sort By:'}
        </label>
        <select
          value={filters.sortBy}
          onChange={(e) => onUpdateFilters({ sortBy: e.target.value as FilterState['sortBy'] })}
          className="w-full bg-gray-100 border border-gray-200 rounded-xl p-2.5 font-semibold focus:outline-none focus:border-pink-500"
        >
          <option value="popular">{isAr ? 'الأكثر شعبية ومبيعاً 🔥' : 'Most Popular'}</option>
          <option value="newest">{isAr ? 'أحدث المنتجات ✨' : 'Newest Arrivals'}</option>
          <option value="price_asc">{isAr ? 'السعر: من الأقل للأعلى ⬆️' : 'Price: Low to High'}</option>
          <option value="price_desc">{isAr ? 'السعر: من الأعلى للأقل ⬇️' : 'Price: High to Low'}</option>
          <option value="rating">{isAr ? 'أعلى تقييم ⭐' : 'Top Rated'}</option>
        </select>
      </div>

      {/* Category Pills */}
      <div>
        <label className="font-bold text-gray-900 block mb-2">
          {isAr ? 'القسم الرئيسي:' : 'Main Category:'}
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onUpdateFilters({ category: 'all', subcategory: 'all' })}
            className={`px-3 py-1.5 rounded-lg border font-bold transition-colors ${
              filters.category === 'all'
                ? 'bg-pink-600 border-pink-600 text-white'
                : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
          >
            {isAr ? 'الكل' : 'All'}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onUpdateFilters({ category: cat.id, subcategory: 'all' })}
              className={`px-3 py-1.5 rounded-lg border font-bold transition-colors ${
                filters.category === cat.id
                  ? 'bg-pink-600 border-pink-600 text-white'
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {isAr ? cat.nameAr : cat.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* Special Offer Badges Filter */}
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-3 rounded-2xl border border-rose-100 space-y-2">
        <label className="font-bold text-rose-900 block">
          {isAr ? 'عروض وتصنيفات خاصة:' : 'Special Deals & Tags:'}
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-rose-800">
          <input
            type="checkbox"
            checked={filters.isFlashSale}
            onChange={(e) => onUpdateFilters({ isFlashSale: e.target.checked })}
            className="rounded border-gray-300 text-pink-600 focus:ring-pink-500 w-4 h-4"
          />
          <Flame className="w-3.5 h-3.5 text-amber-500" />
          <span>{isAr ? 'عروض خاطفة خصومات كبيرة 🔥' : 'Flash Sale Items 🔥'}</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-800">
          <input
            type="checkbox"
            checked={filters.isBestSeller}
            onChange={(e) => onUpdateFilters({ isBestSeller: e.target.checked })}
            className="rounded border-gray-300 text-pink-600 focus:ring-pink-500 w-4 h-4"
          />
          <span>{isAr ? 'الأكثر مبيعا 🏆' : 'Best Sellers 🏆'}</span>
        </label>
      </div>

      {/* Color Circles Selector */}
      <div>
        <label className="font-bold text-gray-900 block mb-2">
          {isAr ? 'التصفية باللون:' : 'Filter by Color:'}
        </label>
        <div className="flex flex-wrap gap-2">
          {allColors.map((col) => {
            const isSelected = filters.selectedColors.includes(col.nameEn);
            return (
              <button
                key={col.nameEn}
                onClick={() => {
                  const updated = isSelected
                    ? filters.selectedColors.filter((c) => c !== col.nameEn)
                    : [...filters.selectedColors, col.nameEn];
                  onUpdateFilters({ selectedColors: updated });
                }}
                className={`relative w-7 h-7 rounded-full border border-gray-300 transition-all flex items-center justify-center ${
                  isSelected ? 'ring-2 ring-pink-600 scale-110 shadow' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
                title={isAr ? col.nameAr : col.nameEn}
              >
                {isSelected && (
                  <Check className={`w-3.5 h-3.5 ${col.hex === '#fbfbfb' ? 'text-black' : 'text-white'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Chips Filter */}
      <div>
        <label className="font-bold text-gray-900 block mb-2">
          {isAr ? 'التصفية بالمقاس:' : 'Filter by Size:'}
        </label>
        <div className="flex flex-wrap gap-1.5">
          {allSizes.map((sz) => {
            const isSelected = filters.selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                onClick={() => {
                  const updated = isSelected
                    ? filters.selectedSizes.filter((s) => s !== sz)
                    : [...filters.selectedSizes, sz];
                  onUpdateFilters({ selectedSizes: updated });
                }}
                className={`px-2.5 py-1 rounded-lg border font-bold transition-colors text-[11px] ${
                  isSelected
                    ? 'bg-pink-600 border-pink-600 text-white'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fabrics Filter */}
      <div>
        <label className="font-bold text-gray-900 block mb-2">
          {isAr ? 'نوع القماش والخامة:' : 'Fabric Type:'}
        </label>
        <div className="space-y-1.5">
          {allFabrics.map((fab) => {
            const isSelected = filters.selectedFabrics.includes(fab);
            return (
              <label key={fab} className="flex items-center gap-2 cursor-pointer text-gray-700">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => {
                    const updated = isSelected
                      ? filters.selectedFabrics.filter((f) => f !== fab)
                      : [...filters.selectedFabrics, fab];
                    onUpdateFilters({ selectedFabrics: updated });
                  }}
                  className="rounded border-gray-300 text-pink-600 focus:ring-pink-500 w-3.5 h-3.5"
                />
                <span>{fab}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* In Stock Only Checkbox */}
      <div className="pt-2 border-t border-gray-100">
        <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-800">
          <input
            type="checkbox"
            checked={filters.onlyInStock}
            onChange={(e) => onUpdateFilters({ onlyInStock: e.target.checked })}
            className="rounded border-gray-300 text-pink-600 focus:ring-pink-500 w-4 h-4"
          />
          <span>{isAr ? 'عرض المتوفر بالمخزن فقط ✓' : 'In Stock Only'}</span>
        </label>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Persistent Filter Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white p-5 rounded-3xl border border-gray-100 shadow-sm h-fit sticky top-28">
        {content}
      </aside>

      {/* Mobile Drawer Filter Modal */}
      {isOpenMobile && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in">
          <div className="bg-white w-80 max-w-full h-full p-6 overflow-y-auto shadow-2xl relative">
            <button
              onClick={onCloseMobile}
              className="absolute top-4 left-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="mt-4">{content}</div>
          </div>
        </div>
      )}
    </>
  );
};
