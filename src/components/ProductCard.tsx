import React, { useState } from 'react';
import { Heart, Star, ShoppingBag, Eye, Flame, Check } from 'lucide-react';
import { Currency, Language, Product } from '../types';
import { formatPrice } from '../utils/currency';
import { STORE_WHATSAPP_NUMBER } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  language: Language;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: Product['colors'][0], size: string, fabric?: string) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  language,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) => {
  const isAr = language === 'ar';
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [isAddedToast, setIsAddedToast] = useState(false);

  const selectedColor = product.colors[selectedColorIdx] || product.colors[0];
  const defaultSize = product.sizes[0] || 'M';
  const defaultFabric = product.fabricTypes?.[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedColor, defaultSize, defaultFabric);
    setIsAddedToast(true);
    setTimeout(() => setIsAddedToast(false), 2000);
  };

  const handleWhatsAppQuickOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prodName = isAr ? product.nameAr : product.nameEn;
    const colorName = isAr ? selectedColor.nameAr : selectedColor.nameEn;
    const priceText = formatPrice(product.priceYER, currency, language);

    const msg = isAr
      ? `*طلب استفسار/شراء من متجر تاج لاين 👑*\n• المنتج: ${prodName}\n• اللون: ${colorName}\n• المقاس: ${defaultSize}\n• السعر: ${priceText}\nأود تأكيد طلب هذا المنتج ومتابعة الشراء!`
      : `*Direct Order Query from TAJ LINE 👑*\n• Product: ${prodName}\n• Color: ${colorName}\n• Size: ${defaultSize}\n• Price: ${priceText}\nI would like to order this item!`;

    window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div 
      onClick={() => onQuickView(product)}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-pink-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative"
    >
      
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
        <img
          src={product.images[activeImageIdx] || product.images[0]}
          alt={isAr ? product.nameAr : product.nameEn}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges Overlay */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 z-10 items-start">
          {product.discountPercentage && (
            <span className="bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">
              -{product.discountPercentage}%
            </span>
          )}
          {product.isFlashSale && (
            <span className="bg-amber-500 text-black text-[9px] font-black px-2 py-0.5 rounded-full shadow-md flex items-center gap-0.5">
              <Flame className="w-2.5 h-2.5" />
              <span>{isAr ? 'عرض خاطف' : 'Flash'}</span>
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-gray-900 text-yellow-300 text-[9px] font-bold px-2 py-0.5 rounded-full shadow-md">
              {isAr ? 'الأكثر مبيعا 🏆' : 'Best Seller'}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-2.5 left-2.5 p-2 rounded-full backdrop-blur-md transition-all z-10 ${
            isWishlisted
              ? 'bg-rose-500 text-white shadow-md scale-110'
              : 'bg-white/80 text-gray-700 hover:bg-white hover:text-rose-500'
          }`}
          title={isAr ? 'إضافة للمفضلة' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick Action Buttons Bar */}
        <div className="absolute bottom-2 inset-x-2 hidden sm:flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={handleQuickAdd}
            className="flex-1 bg-black/85 hover:bg-black text-white text-xs font-bold py-2 rounded-xl backdrop-blur-md flex items-center justify-center gap-1 shadow-lg transition-all active:scale-95"
          >
            {isAddedToast ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-400" />
                <span>{isAr ? 'تمت الإضافة!' : 'Added!'}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{isAr ? 'سلة سريعة' : 'Quick Add'}</span>
              </>
            )}
          </button>

          <button
            onClick={handleWhatsAppQuickOrder}
            className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-lg transition-colors"
            title={isAr ? 'طلب عبر واتساب' : 'WhatsApp Order'}
          >
            <span className="text-xs font-bold">💬</span>
          </button>
        </div>

        {/* Multiple Image Dots Indicator on Hover */}
        {product.images.length > 1 && (
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex items-center gap-1 sm:hidden">
            {product.images.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === activeImageIdx ? 'bg-pink-600 w-3' : 'bg-white/70'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-3.5 flex flex-col justify-between flex-1">
        
        <div>
          {/* Subcategory Label */}
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
            {isAr ? product.subcategoryAr : product.subcategoryEn}
          </span>

          {/* Title */}
          <h3 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-pink-600 transition-colors line-clamp-2 leading-snug mb-1.5 font-['Cairo',sans-serif]">
            {isAr ? product.nameAr : product.nameEn}
          </h3>

          {/* Color Swatch Circles */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1 my-1.5">
              {product.colors.slice(0, 4).map((col, idx) => (
                <button
                  key={col.nameEn}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColorIdx(idx);
                    if (col.imageIndex !== undefined && product.images[col.imageIndex]) {
                      setActiveImageIdx(col.imageIndex);
                    }
                  }}
                  className={`w-3.5 h-3.5 rounded-full border border-gray-300 transition-transform ${
                    idx === selectedColorIdx ? 'ring-2 ring-pink-500 scale-125' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: col.hex }}
                  title={isAr ? col.nameAr : col.nameEn}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-[9px] text-gray-400 font-bold">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Rating Stars & Sales Count */}
          <div className="flex items-center gap-1 text-[11px] text-gray-500 mb-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold ml-1 text-gray-800">{product.rating}</span>
            </div>
            <span>({product.reviewsCount})</span>
            <span className="text-gray-300">•</span>
            <span className="text-[10px] text-emerald-600 font-medium">
              {product.salesCount}+ {isAr ? 'مبيعاً' : 'sold'}
            </span>
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-black text-rose-600 font-sans">
              {formatPrice(product.priceYER, currency, language)}
            </span>
            {product.originalPriceYER && (
              <span className="text-[11px] text-gray-400 line-through font-sans -mt-0.5">
                {formatPrice(product.originalPriceYER, currency, language)}
              </span>
            )}
          </div>

          {/* Mobile Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            className="sm:hidden p-2 bg-pink-50 hover:bg-pink-600 text-pink-600 hover:text-white rounded-xl transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
