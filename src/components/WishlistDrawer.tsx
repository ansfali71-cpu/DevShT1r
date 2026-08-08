import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { formatPrice } from '../utils/currency';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  currency: Currency;
  language: Language;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onQuickView,
  currency,
  language,
}) => {
  const isAr = language === 'ar';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in">
      <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl relative border-l border-gray-100">
        
        {/* Wishlist Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-white z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 font-['Tajawal',sans-serif]">
                {isAr ? 'المنتجات المفضلة ❤️' : 'My Wishlist ❤️'}
              </h2>
              <span className="text-[11px] text-gray-500">
                {wishlistProducts.length} {isAr ? 'منتج محفوظ' : 'saved items'}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlistProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400">
              <div className="w-20 h-20 bg-rose-50 text-rose-300 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-10 h-10" />
              </div>
              <h3 className="text-sm font-bold text-gray-700 mb-1">
                {isAr ? 'قائمة المفضلة فارغة' : 'Your Wishlist is empty'}
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                {isAr ? 'اضغطي على علامة القلب على أي فستان أو مفرش لحفظه هنا للرجوع إليه لاحقاً.' : 'Click the heart icon on any item to save it here!'}
              </p>
              <button
                onClick={onClose}
                className="bg-black text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-pink-600 transition-colors"
              >
                {isAr ? 'استكشفي المنتجات' : 'Browse Products'}
              </button>
            </div>
          ) : (
            wishlistProducts.map((prod) => (
              <div
                key={prod.id}
                onClick={() => {
                  onClose();
                  onQuickView(prod);
                }}
                className="bg-gray-50/80 p-3 rounded-2xl border border-gray-100 flex gap-3 relative cursor-pointer hover:border-pink-300 transition-all"
              >
                <img
                  src={prod.images[0]}
                  alt={isAr ? prod.nameAr : prod.nameEn}
                  referrerPolicy="no-referrer"
                  className="w-16 h-20 object-cover rounded-xl border border-gray-200 shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 line-clamp-1 font-['Cairo',sans-serif]">
                      {isAr ? prod.nameAr : prod.nameEn}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-bold block mt-0.5">
                      {isAr ? prod.subcategoryAr : prod.subcategoryEn}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-black text-rose-600 font-sans">
                      {formatPrice(prod.priceYER, currency, language)}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveFromWishlist(prod.id);
                      }}
                      className="p-1.5 text-gray-400 hover:text-rose-600 transition-colors"
                      title={isAr ? 'إزالة' : 'Remove'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Wishlist Footer */}
        {wishlistProducts.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-white">
            <button
              onClick={onClose}
              className="w-full bg-black text-white font-bold text-xs py-3 rounded-2xl hover:bg-pink-600 transition-colors"
            >
              {isAr ? 'العودة للتسوق' : 'Continue Shopping'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
