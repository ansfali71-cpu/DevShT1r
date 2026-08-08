import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  MessageCircle, 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  Building2, 
  Phone, 
  User, 
  MapPin,
  Sparkles
} from 'lucide-react';
import { CartItem, Currency, CustomerDetails, Language } from '../types';
import { formatPrice } from '../utils/currency';
import { generateWhatsAppOrderUrl } from '../utils/whatsapp';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currency: Currency;
  language: Language;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currency,
  language,
  onOrderComplete,
}) => {
  const isAr = language === 'ar';

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    governorate: 'صنعاء',
    city: 'صنعاء القديمة / حداء',
    address: '',
    paymentMethod: 'cod',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotalYER = cartItems.reduce(
    (sum, item) => sum + item.product.priceYER * item.quantity,
    0
  );
  const shippingFeeYER = subtotalYER > 100000 ? 0 : 3000;
  const grandTotalYER = subtotalYER + shippingFeeYER;

  const handleSubmitOrder = (isWhatsAppLaunch: boolean) => {
    if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim()) {
      setFormError(isAr ? 'يرجى ملء جميع الحقول المطلوبة (الاسم، الهاتف، والعنوان)' : 'Please fill all required fields');
      return;
    }

    setFormError('');
    const newOrderId = `TAJ-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(newOrderId);

    if (isWhatsAppLaunch) {
      const waUrl = generateWhatsAppOrderUrl(
        cartItems,
        customer,
        currency,
        language,
        0,
        shippingFeeYER
      );
      window.open(waUrl, '_blank');
    }

    setIsSubmitted(true);
    onOrderComplete();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl relative border border-gray-100 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Modal Title */}
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-gray-100">
              <div className="p-3 bg-pink-50 text-pink-600 rounded-2xl">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 font-['Tajawal',sans-serif]">
                  {isAr ? 'تأكيد الشحن والتوصيل 👑' : 'Shipping & Payment Checkout 👑'}
                </h2>
                <p className="text-xs text-gray-500">
                  {isAr ? 'متجر تاج لاين - أزياء ومستلزمات منزلية فاخرة' : 'TAJ LINE Store - High Fashion & Home'}
                </p>
              </div>
            </div>

            {formError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl mb-4 font-bold">
                {formError}
              </div>
            )}

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4 text-xs text-gray-800">
              
              {/* Name & Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-900 block mb-1">
                    {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                      placeholder={isAr ? 'مثال: سارة محمد العبسي' : 'e.g. Sarah Abdo'}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 pr-8 text-xs focus:outline-none focus:border-pink-500"
                    />
                    <User className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-3" />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-gray-900 block mb-1">
                    {isAr ? 'رقم الهاتف / الواتساب *' : 'Phone / WhatsApp Number *'}
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      placeholder="770000000"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 pr-8 text-xs font-mono focus:outline-none focus:border-pink-500"
                    />
                    <Phone className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-3" />
                  </div>
                </div>
              </div>

              {/* Governorate & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-900 block mb-1">
                    {isAr ? 'المحافظة *' : 'Governorate *'}
                  </label>
                  <select
                    value={customer.governorate}
                    onChange={(e) => setCustomer({ ...customer, governorate: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs font-bold focus:outline-none focus:border-pink-500"
                  >
                    <option value="صنعاء">صنعاء (Sanaa)</option>
                    <option value="عدن">عدن (Aden)</option>
                    <option value="تعز">تعز (Taiz)</option>
                    <option value="المكلا / حضرموت">المكلا / حضرموت (Mukalla)</option>
                    <option value="إب">إب (Ibb)</option>
                    <option value="الرياض / المملكة العربية السعودية">الرياض - السعودية</option>
                    <option value="جدة / المملكة العربية السعودية">جدة - السعودية</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-900 block mb-1">
                    {isAr ? 'المدينة / المديرية *' : 'City / District *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder={isAr ? 'السبعين / حدة / المعلا' : 'District area'}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-pink-500"
                  />
                </div>
              </div>

              {/* Detailed Address */}
              <div>
                <label className="font-bold text-gray-900 block mb-1">
                  {isAr ? 'العنوان التفصيلي (الشارع / اسم العمارة) *' : 'Detailed Street Address *'}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder={isAr ? 'شارع حدة بجوار فندق القصر، عمارة الأمل الشقة 4' : 'Street & building details'}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 pr-8 text-xs focus:outline-none focus:border-pink-500"
                  />
                  <MapPin className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-3" />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="font-bold text-gray-900 block mb-2">
                  {isAr ? 'اختر طريقة الدفع المفضلة:' : 'Select Payment Method:'}
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCustomer({ ...customer, paymentMethod: 'cod' })}
                    className={`p-3 rounded-2xl border text-right transition-all flex items-center gap-3 ${
                      customer.paymentMethod === 'cod'
                        ? 'bg-pink-50 border-pink-500 text-pink-900 font-bold shadow-sm'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-lg">💵</span>
                    <div>
                      <div className="font-bold">{isAr ? 'الدفع عند الاستلام' : 'Cash on Delivery'}</div>
                      <div className="text-[10px] text-gray-500">{isAr ? 'سلم المبلغ للمندوب فور وصول الشحنة' : 'Pay when you receive'}</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCustomer({ ...customer, paymentMethod: 'kuraimi' })}
                    className={`p-3 rounded-2xl border text-right transition-all flex items-center gap-3 ${
                      customer.paymentMethod === 'kuraimi'
                        ? 'bg-pink-50 border-pink-500 text-pink-900 font-bold shadow-sm'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-lg">🏦</span>
                    <div>
                      <div className="font-bold">{isAr ? 'الكريمي / النجم / ون كاش' : 'Express Kuraimi Transfer'}</div>
                      <div className="text-[10px] text-gray-500">{isAr ? 'حوالة سريعة باسم متجر تاج لاين' : 'Direct mobile wallet transfer'}</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Order Notes */}
              <div>
                <label className="font-bold text-gray-900 block mb-1">
                  {isAr ? 'ملاحظات إضافية للطلب (اختياري)' : 'Order Notes (Optional)'}
                </label>
                <textarea
                  rows={2}
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  placeholder={isAr ? 'أي تعليمات خاصة بالتسليم أو الوقت المفضل' : 'Special delivery instructions'}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-pink-500"
                />
              </div>

              {/* Grand Total Summary Box */}
              <div className="bg-gray-900 text-white p-4 rounded-2xl flex items-center justify-between mt-4">
                <div>
                  <span className="text-[11px] text-gray-400 block">{isAr ? 'الإجمالي النهائي المطلوب:' : 'Total Amount Due:'}</span>
                  <span className="text-lg font-black text-amber-300 font-sans">
                    {formatPrice(grandTotalYER, currency, language)}
                  </span>
                </div>

                <div className="text-[10px] text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800">
                  ✓ {isAr ? 'طلب آمن مشفر' : 'Secure Encrypted'}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleSubmitOrder(true)}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-xs sm:text-sm active:scale-95"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{isAr ? 'إرسال ومتابعة الطلب عبر الواتساب مباشرة 💬' : 'Send Order via WhatsApp Directly 💬'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSubmitOrder(false)}
                  className="w-full bg-black hover:bg-gray-800 text-white font-bold py-3 rounded-2xl text-xs transition-all active:scale-95"
                >
                  {isAr ? 'تأكيد الطلب في النظام بدون فتح الواتساب' : 'Confirm Order In System Only'}
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* Order Confirmation Screen */
          <div className="text-center py-8 space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h2 className="text-2xl font-black text-gray-900 font-['Tajawal',sans-serif]">
              {isAr ? 'شكراً لك! تم استلام طلبك بنجاح 👑' : 'Thank You! Order Received Successfully 👑'}
            </h2>

            <p className="text-xs text-gray-600 max-w-md mx-auto">
              {isAr 
                ? `رقم الطلب الخاص بك هو: ` 
                : `Your reference order number is: `}
              <span className="font-mono font-bold text-pink-600 text-sm px-2 py-0.5 bg-pink-50 rounded-md">{orderId}</span>
            </p>

            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl max-w-md mx-auto text-xs text-right space-y-1">
              <div className="font-bold text-gray-900 mb-2">{isAr ? 'ملخص بيانات الشحن:' : 'Shipping Summary:'}</div>
              <div>• {isAr ? 'الاسم:' : 'Name:'} {customer.name}</div>
              <div>• {isAr ? 'الهاتف:' : 'Phone:'} {customer.phone}</div>
              <div>• {isAr ? 'العنوان:' : 'Address:'} {customer.governorate} - {customer.city}</div>
              <div>• {isAr ? 'طريقة الدفع:' : 'Payment:'} {customer.paymentMethod === 'cod' ? (isAr ? 'الدفع عند الاستلام' : 'COD') : (isAr ? 'حوالة الكريمي/النجم' : 'Bank Transfer')}</div>
            </div>

            <div className="pt-4 flex flex-col gap-2 max-w-md mx-auto">
              <button
                onClick={() => {
                  const waUrl = generateWhatsAppOrderUrl(
                    cartItems,
                    customer,
                    currency,
                    language,
                    0,
                    shippingFeeYER
                  );
                  window.open(waUrl, '_blank');
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isAr ? 'تأكيد التفاصيل مع خدمة العملاء بالواتساب' : 'Confirm via WhatsApp Support'}</span>
              </button>

              <button
                onClick={onClose}
                className="bg-gray-900 text-white font-bold py-3 rounded-2xl text-xs"
              >
                {isAr ? 'متابعة التسوق' : 'Continue Shopping'}
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
