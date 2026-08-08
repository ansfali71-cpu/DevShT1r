import React from 'react';
import { CategoryId, Language } from '../types';
import { CATEGORIES } from '../data/products';

interface CategoryPillsProps {
  currentCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  language: Language;
}

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  currentCategory,
  onSelectCategory,
  language,
}) => {
  const isAr = language === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 font-['Tajawal',sans-serif]">
          {isAr ? 'الأقسام الرئيسية 👑' : 'Main Categories 👑'}
        </h2>
        <button
          onClick={() => onSelectCategory('all')}
          className="text-xs font-bold text-pink-600 hover:text-rose-700 hover:underline"
        >
          {isAr ? 'عرض كافة المنتجات ←' : 'View All Products →'}
        </button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
        {CATEGORIES.map((cat) => {
          const isSelected = currentCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group flex flex-col items-center text-center p-3 rounded-2xl transition-all duration-300 border ${
                isSelected
                  ? 'bg-pink-50 border-pink-500 shadow-md scale-105'
                  : 'bg-white border-gray-100 hover:border-pink-200 hover:shadow-lg'
              }`}
            >
              {/* Image Circle */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-2.5 shadow-sm border-2 border-white group-hover:scale-105 transition-transform">
                <img
                  src={cat.bannerImage}
                  alt={isAr ? cat.nameAr : cat.nameEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title */}
              <span className={`text-xs sm:text-sm font-bold transition-colors ${
                isSelected ? 'text-pink-600 font-black' : 'text-gray-800 group-hover:text-pink-600'
              }`}>
                {isAr ? cat.nameAr : cat.nameEn}
              </span>

              {/* Count / Subtitle */}
              <span className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">
                {isAr ? cat.subcategories[0]?.nameAr : cat.subcategories[0]?.nameEn}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
