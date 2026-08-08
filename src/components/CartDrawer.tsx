import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  Plus, 
  Minus, 
  MessageCircle, 
  ArrowLeft, 
  Tag, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { CartItem, Currency, CustomerDetails, Language } from '../types';
import { formatPrice } from '../utils/currency';
import { generateWhatsAppOrderUrl } from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  currency: Currency;
  language: Language;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currency,
  language,
  onOpenCheckout,
}) => {
  const isAr = language === 'ar';
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscountRate, setAppliedDiscountRate] = useState(0); // e.g., 0.2 for 20%
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  const subtotalYER = cartItems.reduce(
    (sum, item) => sum + item.product.priceYER * item.quantity,
    0
  );

  const discountAmountYER = subtotalYER * appliedDiscountRate;
  const shippingFeeYER = subtotalYER > 100000 ? 0 : 3000; // Free shipping over 100k YER
  const grandTotalYER = subtotalYER - discountAmountYER + shippingFeeYER;

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const codeUpper = promoCode.trim().toUpperCase();

    if (codeUpper === 'TAJ20' || codeUpper === 'TAJ2026') {
      setAppliedDiscountRate(0.2); // 20% off
      setPromoSuccess(isAr ? 'تم تطبيق خصم 20% بنجاح! 🎉' : '20% Discount applied! 🎉');
    } else if (codeUpper === 'SHEIN10') {
      setAppliedDiscountRate(0.1); // 10% off
      setPromoSuccess(isAr ? 'تم تطبيق خصم 10% بنجاح! 🎉' : '10% Discount applied! 🎉');
    } else {
      setPromoError(isAr ? 'كود الخصم غير صحيح' : 'Invalid Promo Code');
    }
  };

  const handleQuickWhatsAppCheckout = () => {
    // Generate default customer details placeholder for fast order
    const quickCustomer: CustomerDetails = {
      name: isAr ? 'عميل تاج لاين' : 'TAJ LINE Customer',
      phone: 'واتساب مباشر',
      governorate: isAr ? 'صنعاء / عدن' : 'Sanaa / Aden',
      city: isAr ? 'المدينة' : 'City',
      address: isAr ? 'التوصيل للعنوان الحقيقي' : 'Express Delivery',
      paymentMethod: 'cod',
    };

    const waUrl = generateWhatsAppOrderUrl(
      cartItems,
      quickCustomer,
      currency,
      language,
      discountAmountYER,
      shippingFeeYER
    );

    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in">
      <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl relative border-l border-gray-100">
        
        {/* Cart Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-white z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-pink-50 text-pink-600 rounded-xl">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 font-['Tajawal',sans-serif]">
                {isAr ? 'حقيبة التسوق 🛍️' : 'Shopping Cart 🛍️'}
              </h2>
              <span className="text-[11px] text-gray-500">
                {cartItems.length} {isAr ? 'منتجات في السلة' : 'items'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-rose-600 hover:underline font-bold px-2 py-1"
              >
                {isAr ? 'تفريغ' : 'Clear'}
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400">
              <div className="w-20 h-20 bg-pink-50 text-pink-300 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h3 className="text-sm font-bold text-gray-700 mb-1">
                {isAr ? 'حقيبة التسوق فارغة حالياً' : 'Your Shopping Cart is empty'}
              </h3>
              <p className="text-xs text-gray-500 mb-6 max-w-xs">
                {isAr ? 'استكشفي تشكيلة الفساتين والمفارش والأقمشة واضيفي منتجاتك المفضلة!' : 'Explore dresses, abayas, and fabrics to add your items!'}
              </p>
              <button
                onClick={onClose}
                className="bg-black text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-pink-600 transition-colors"
              >
                {isAr ? 'تصفحي الأقسام الآن' : 'Start Shopping'}
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50/70 p-3 rounded-2xl border border-gray-100 flex gap-3 relative group"
              >
                {/* Thumbnail */}
                <img
                  src={item.product.images[0]}
                  alt={isAr ? item.product.nameAr : item.product.nameEn}
                  referrerPolicy="no-referrer"
                  className="w-20 h-24 object-cover rounded-xl border border-gray-200 shrink-0"
                />

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 line-clamp-1 mb-1 font-['Cairo',sans-serif]">
                      {isAr ? item.product.nameAr : item.product.nameEn}
                    </h4>

                    {/* Color & Size Specs */}
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-gray-500">
                      <span className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-md border border-gray-200 font-medium">
                        <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: item.selectedColor.hex }} />
                        <span>{isAr ? item.selectedColor.nameAr : item.selectedColor.nameEn}</span>
                      </span>

                      <span className="bg-white px-2 py-0.5 rounded-md border border-gray-200 font-bold">
                        {item.selectedSize}
                      </span>

                      {item.selectedFabric && (
                        <span className="bg-white px-2 py-0.5 rounded-md border border-gray-200 font-medium line-clamp-1">
                          {item.selectedFabric}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price & Quantity Controls */}
                  <div className="flex items-center justify-between mt-2 pt-1">
                    <span className="text-xs font-black text-rose-600 font-sans">
                      {formatPrice(item.product.priceYER * item.quantity, currency, language)}
                    </span>

                    <div className="flex items-center bg-white rounded-lg border border-gray-200 p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="p-1 hover:bg-gray-100 rounded text-gray-600"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center font-bold text-xs font-mono">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-gray-100 rounded text-gray-600"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Item Button */}
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="absolute top-2 left-2 p-1 text-gray-400 hover:text-rose-600 transition-colors"
                  title={isAr ? 'حذف' : 'Remove'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer & Order Summary */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-gray-100 bg-white space-y-3.5 shadow-lg">
            
            {/* Promo Code Input Box */}
            <div className="relative">
              <div className="flex items-center gap-1.5">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder={isAr ? 'كود الخصم (جرّبي TAJ20)' : 'Promo Code (try TAJ20)'}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pr-8 pl-3 text-xs uppercase font-mono focus:outline-none focus:border-pink-500"
                  />
                  <Tag className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-3 pointer-events-none" />
                </div>
                <button
                  onClick={handleApplyPromo}
                  className="bg-gray-900 hover:bg-black text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors"
                >
                  {isAr ? 'تطبيق' : 'Apply'}
                </button>
              </div>

              {promoSuccess && <p className="text-[10px] text-emerald-600 font-bold mt-1">{promoSuccess}</p>}
              {promoError && <p className="text-[10px] text-rose-600 font-bold mt-1">{promoError}</p>}
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>{isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                <span className="font-mono">{formatPrice(subtotalYER, currency, language)}</span>
              </div>

              {appliedDiscountRate > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>{isAr ? `خصم الكود (${appliedDiscountRate * 100}%):` : `Discount (${appliedDiscountRate * 100}%):`}</span>
                  <span className="font-mono">-{formatPrice(discountAmountYER, currency, language)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>{isAr ? 'رسوم التوصيل:' : 'Shipping:'}</span>
                <span className="font-mono font-bold text-gray-800">
                  {shippingFeeYER === 0 ? (isAr ? 'مجاني 🚚' : 'Free 🚚') : formatPrice(shippingFeeYER, currency, language)}
                </span>
              </div>

              <div className="flex justify-between items-baseline pt-2 border-t border-gray-100 font-black text-base text-gray-900">
                <span>{isAr ? 'المجموع الكلي:' : 'Grand Total:'}</span>
                <span className="text-rose-600 font-sans text-lg">
                  {formatPrice(grandTotalYER, currency, language)}
                </span>
              </div>
            </div>

            {/* Checkout Action Buttons */}
            <div className="space-y-2 pt-1">
              
              {/* WhatsApp Direct Order Button */}
              <button
                onClick={handleQuickWhatsAppCheckout}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm py-3.5 rounded-2xl shadow-lg hover:shadow-emerald-200 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{isAr ? 'طلب عبر واتساب مع كامل التفاصيل 💬' : 'Checkout via WhatsApp 💬'}</span>
              </button>

              {/* Standard Checkout Form Button */}
              <button
                onClick={() => {
                  onClose();
                  onOpenCheckout();
                }}
                className="w-full bg-black hover:bg-gray-800 text-white font-bold text-xs py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>{isAr ? 'إتمام الطلب والدفع الإلكتروني' : 'Standard Checkout'}</span>
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
