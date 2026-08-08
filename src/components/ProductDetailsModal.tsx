import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Heart, 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Ruler, 
  Sparkles, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  Minus,
  MessageCircle
} from 'lucide-react';
import { Currency, Language, Product, ColorOption } from '../types';
import { formatPrice } from '../utils/currency';
import { SizeChartModal } from './SizeChartModal';
import { STORE_WHATSAPP_NUMBER } from '../utils/whatsapp';

interface ProductDetailsModalProps {
  product: Product;
  currency: Currency;
  language: Language;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: ColorOption, size: string, fabric?: string, quantity?: number) => void;
  onBuyNow: (product: Product, color: ColorOption, size: string, fabric?: string, quantity?: number) => void;
  onClose: () => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  currency,
  language,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onClose,
}) => {
  const isAr = language === 'ar';

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedFabric, setSelectedFabric] = useState(product.fabricTypes?.[0]);
  const [quantity, setQuantity] = useState(1);

  const [showSizeChart, setShowSizeChart] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'features' | 'reviews'>('desc');
  const [addedToast, setAddedToast] = useState(false);

  const selectedColor = product.colors[selectedColorIdx] || product.colors[0];

  const handleAddToCart = () => {
    onAddToCart(product, selectedColor, selectedSize, selectedFabric, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleBuyNow = () => {
    onBuyNow(product, selectedColor, selectedSize, selectedFabric, quantity);
  };

  const handleWhatsAppOrder = () => {
    const prodName = isAr ? product.nameAr : product.nameEn;
    const colorName = isAr ? selectedColor.nameAr : selectedColor.nameEn;
    const priceFormatted = formatPrice(product.priceYER * quantity, currency, language);

    const msg = isAr
      ? `*👑 طلب جديد عبر واتساب - تاج لاين TAJ LINE*\n\n` +
        `• *المنتج:* ${prodName}\n` +
        `• *اللون المفضل:* ${colorName}\n` +
        `• *المقاس:* ${selectedSize}\n` +
        (selectedFabric ? `• *القماش:* ${selectedFabric}\n` : '') +
        `• *الكمية:* ${quantity}\n` +
        `• *المجموع:* ${priceFormatted}\n\n` +
        `يرجى تأكيد إتاحة المنتج وإفادتي بطريقة الدفع والشحن!`
      : `*👑 New WhatsApp Order - TAJ LINE*\n\n` +
        `• *Product:* ${prodName}\n` +
        `• *Color:* ${colorName}\n` +
        `• *Size:* ${selectedSize}\n` +
        (selectedFabric ? `• *Fabric:* ${selectedFabric}\n` : '') +
        `• *Quantity:* ${quantity}\n` +
        `• *Total Price:* ${priceFormatted}\n\n` +
        `Please confirm availability and shipping details!`;

    window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto animate-in fade-in">
      
      <div className="bg-white rounded-3xl max-w-4xl w-full my-auto overflow-hidden shadow-2xl relative border border-gray-100 max-h-[92vh] flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-30 p-2 bg-white/80 hover:bg-white text-gray-700 hover:text-black rounded-full shadow-md backdrop-blur-sm transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Gallery Slider */}
        <div className="w-full md:w-1/2 bg-gray-100 p-4 flex flex-col justify-between relative overflow-hidden">
          
          {/* Main Large Display Image */}
          <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-white shadow-sm mb-3">
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={isAr ? product.nameAr : product.nameEn}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-all duration-300"
            />

            {/* Badges */}
            <div className="absolute top-3 right-3 flex flex-col gap-1 z-10">
              {product.discountPercentage && (
                <span className="bg-rose-600 text-white font-black text-xs px-2.5 py-1 rounded-full shadow-md">
                  -{product.discountPercentage}%
                </span>
              )}
              {product.isFlashSale && (
                <span className="bg-amber-500 text-black font-bold text-xs px-2.5 py-1 rounded-full shadow-md">
                  {isAr ? 'عرض خاطف 🔥' : 'Flash Sale 🔥'}
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => onToggleWishlist(product.id)}
              className={`absolute top-3 left-3 p-2.5 rounded-full backdrop-blur-md transition-all z-10 ${
                isWishlisted
                  ? 'bg-rose-500 text-white shadow-lg scale-110'
                  : 'bg-white/80 text-gray-700 hover:bg-white hover:text-rose-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    idx === selectedImageIdx ? 'border-pink-600 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Right Column: Product Specs & Ordering Controls */}
        <div className="w-full md:w-1/2 p-5 sm:p-6 overflow-y-auto flex flex-col justify-between max-h-[92vh] md:max-h-none">
          
          <div>
            {/* Category & Rating */}
            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
              <span className="font-bold text-pink-600 uppercase bg-pink-50 px-2.5 py-1 rounded-lg">
                {isAr ? product.subcategoryAr : product.subcategoryEn}
              </span>

              <div className="flex items-center gap-1.5 bg-amber-50 text-amber-900 px-2.5 py-1 rounded-lg font-bold">
                <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                <span>{product.rating}</span>
                <span className="text-gray-400">({product.reviewsCount} {isAr ? 'تقييم' : 'reviews'})</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 font-['Tajawal',sans-serif] leading-snug">
              {isAr ? product.nameAr : product.nameEn}
            </h1>

            {/* Price Box */}
            <div className="bg-rose-50/60 border border-rose-100 p-3.5 rounded-2xl mb-5 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl sm:text-2xl font-black text-rose-600 font-sans">
                    {formatPrice(product.priceYER * quantity, currency, language)}
                  </span>
                  {product.originalPriceYER && (
                    <span className="text-xs text-gray-400 line-through font-sans">
                      {formatPrice(product.originalPriceYER * quantity, currency, language)}
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-rose-700 font-bold block mt-0.5">
                  {isAr ? 'شامل كافة الضرائب ورسوم التغليف الفاخر' : 'Includes all taxes & luxury packaging'}
                </span>
              </div>

              {product.discountPercentage && (
                <div className="bg-rose-600 text-white font-black text-xs px-3 py-1.5 rounded-xl shadow-sm">
                  {isAr ? `وفرت ${product.discountPercentage}%` : `Save ${product.discountPercentage}%`}
                </div>
              )}
            </div>

            {/* Color Circle Options */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-gray-800">
                    {isAr ? 'اللون المحدد:' : 'Selected Color:'}
                  </label>
                  <span className="text-xs font-bold text-pink-600">
                    {isAr ? selectedColor.nameAr : selectedColor.nameEn}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {product.colors.map((col, idx) => (
                    <button
                      key={col.nameEn}
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        if (col.imageIndex !== undefined && product.images[col.imageIndex]) {
                          setSelectedImageIdx(col.imageIndex);
                        }
                      }}
                      className={`relative w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                        idx === selectedColorIdx
                          ? 'border-pink-600 scale-110 shadow-md ring-2 ring-pink-300'
                          : 'border-gray-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: col.hex }}
                      title={isAr ? col.nameAr : col.nameEn}
                    >
                      {idx === selectedColorIdx && (
                        <Check className={`w-4 h-4 ${col.hex === '#ffffff' || col.hex === '#f5f5dc' ? 'text-black' : 'text-white'}`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector + Size Chart Modal Button */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-gray-800">
                  {isAr ? 'المقاس المطلوب:' : 'Select Size:'}
                </label>

                {/* Size Chart Modal Button */}
                <button
                  onClick={() => setShowSizeChart(true)}
                  className="text-xs font-bold text-pink-600 hover:underline flex items-center gap-1"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>{isAr ? 'دليل المقاسات 📏' : 'Size Guide'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                        isSelected
                          ? 'bg-pink-600 border-pink-600 text-white shadow-md scale-105'
                          : 'bg-gray-50 border-gray-200 text-gray-800 hover:border-pink-300'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fabric Option Selector (where available) */}
            {product.fabricTypes && product.fabricTypes.length > 0 && (
              <div className="mb-5">
                <label className="text-xs font-bold text-gray-800 block mb-2">
                  {isAr ? 'نوع القماش والتأثير:' : 'Fabric Type Option:'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.fabricTypes.map((fab) => (
                    <button
                      key={fab}
                      onClick={() => setSelectedFabric(fab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        selectedFabric === fab
                          ? 'bg-gray-900 border-black text-white font-bold'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {fab}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-6 flex items-center justify-between border-t border-b border-gray-100 py-3">
              <span className="text-xs font-bold text-gray-800">
                {isAr ? 'الكمية المطلوبة:' : 'Quantity:'}
              </span>
              <div className="flex items-center bg-gray-100 rounded-xl p-1 border border-gray-200">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-1.5 hover:bg-white text-gray-700 rounded-lg transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center font-bold text-xs text-gray-900 font-mono">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-1.5 hover:bg-white text-gray-700 rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 mb-6">
              
              {/* Direct WhatsApp Order Button */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm py-3.5 rounded-2xl shadow-lg hover:shadow-emerald-200 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{isAr ? 'طلب سريع وتأكيد مباشر عبر واتساب 💬' : 'Direct WhatsApp Order 💬'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-black hover:bg-gray-800 text-white font-bold text-xs py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  {addedToast ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      <span>{isAr ? 'تمت الإضافة!' : 'Added!'}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>{isAr ? 'إضافة إلى السلة' : 'Add to Cart'}</span>
                    </>
                  )}
                </button>

                {/* Buy Now Button */}
                <button
                  onClick={handleBuyNow}
                  className="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs py-3 rounded-2xl shadow-md hover:shadow-pink-200 transition-all active:scale-95"
                >
                  {isAr ? 'شراء الآن 🚀' : 'Buy Now 🚀'}
                </button>
              </div>

            </div>

            {/* Guarantees Box */}
            <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-3.5 text-xs text-gray-700 space-y-2 mb-6">
              <div className="flex items-center gap-2 font-bold text-gray-900">
                <ShieldCheck className="w-4 h-4 text-pink-600" />
                <span>{isAr ? 'ضمان تاج لاين للخدمة الفاخرة:' : 'TAJ LINE Quality Guarantee:'}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-600">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isAr ? 'توصيل سريع لجميع المحافظات' : 'Fast Regional Express'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-rose-600" />
                  <span>{isAr ? 'استبدال مجاني خلال 7 أيام' : 'Free 7-Day Returns'}</span>
                </div>
              </div>
            </div>

            {/* Accordion Tabs for Specs, Care & Reviews */}
            <div className="border-t border-gray-100 pt-4">
              <div className="flex border-b border-gray-200 text-xs font-bold">
                <button
                  onClick={() => setActiveTab('desc')}
                  className={`pb-2.5 px-3 border-b-2 transition-colors ${
                    activeTab === 'desc' ? 'border-pink-600 text-pink-600' : 'border-transparent text-gray-500'
                  }`}
                >
                  {isAr ? 'الوصف والتفاصيل' : 'Description'}
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`pb-2.5 px-3 border-b-2 transition-colors ${
                    activeTab === 'features' ? 'border-pink-600 text-pink-600' : 'border-transparent text-gray-500'
                  }`}
                >
                  {isAr ? 'المميزات والعناية' : 'Features & Care'}
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-2.5 px-3 border-b-2 transition-colors ${
                    activeTab === 'reviews' ? 'border-pink-600 text-pink-600' : 'border-transparent text-gray-500'
                  }`}
                >
                  {isAr ? `تقييمات المشتريات (${product.reviews?.length || 0})` : 'Buyer Reviews'}
                </button>
              </div>

              <div className="py-3 text-xs text-gray-600 leading-relaxed">
                {activeTab === 'desc' && (
                  <p>{isAr ? product.descriptionAr : product.descriptionEn}</p>
                )}

                {activeTab === 'features' && (
                  <ul className="list-disc list-inside space-y-1">
                    {(isAr ? product.featuresAr : product.featuresEn).map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-3">
                    {product.reviews && product.reviews.length > 0 ? (
                      product.reviews.map((rev) => (
                        <div key={rev.id} className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-gray-900">{rev.user}</span>
                            <span className="text-[10px] text-gray-400">{rev.date}</span>
                          </div>
                          <div className="flex items-center gap-1 text-amber-400 mb-1">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-current" />
                            ))}
                          </div>
                          <p className="text-gray-700">{isAr ? rev.commentAr : rev.commentEn}</p>
                          <div className="mt-1 text-[10px] text-emerald-600 font-bold">
                            ✓ {isAr ? 'يناسب المقاس بالضبط (True to Size)' : 'Fits true to size'}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-400 italic">
                        {isAr ? 'لا توجد تقييمات لهذا المنتج بعد.' : 'No reviews yet for this product.'}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Size Chart Modal Portal */}
      {showSizeChart && (
        <SizeChartModal
          product={product}
          language={language}
          onClose={() => setShowSizeChart(false)}
        />
      )}

    </div>
  );
};
