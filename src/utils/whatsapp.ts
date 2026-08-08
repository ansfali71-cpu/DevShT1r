import { CartItem, CustomerDetails, Currency, Language } from '../types';
import { formatPrice } from './currency';

export const STORE_WHATSAPP_NUMBER = '967770000000'; // Default store WhatsApp number

export function generateWhatsAppOrderUrl(
  cartItems: CartItem[],
  customer: CustomerDetails,
  currency: Currency,
  lang: Language = 'ar',
  discountAmountYER: number = 0,
  shippingFeeYER: number = 0
): string {
  const isAr = lang === 'ar';
  
  const totalBaseYER = cartItems.reduce(
    (sum, item) => sum + item.product.priceYER * item.quantity,
    0
  ) - discountAmountYER + shippingFeeYER;

  const header = isAr
    ? `*👑 طلب جديد من متجر تاج لاين / TAJ LINE*`
    : `*👑 New Order from TAJ LINE Store*`;

  const customerSectionHeader = isAr ? `*👤 بيانات العميل:*` : `*👤 Customer Details:*`;
  const customerName = isAr ? `• الاسم: ${customer.name}` : `• Name: ${customer.name}`;
  const customerPhone = isAr ? `• الهاتف/الواتساب: ${customer.phone}` : `• Phone: ${customer.phone}`;
  const customerLoc = isAr
    ? `• المحافظة/المدينة: ${customer.governorate} - ${customer.city}`
    : `• Location: ${customer.governorate} - ${customer.city}`;
  const customerAddress = isAr ? `• العنوان التفصيلي: ${customer.address}` : `• Address: ${customer.address}`;

  const paymentMethodsAr: Record<CustomerDetails['paymentMethod'], string> = {
    cod: 'الدفع عند الاستلام 💵',
    kuraimi: 'حوالة النجم / الكريمي / ون كاش 🏦',
    bank: 'تحويل بنكي مباشر 💳',
    card: 'بطاقة إلكترونية 💳',
  };

  const paymentMethodsEn: Record<CustomerDetails['paymentMethod'], string> = {
    cod: 'Cash on Delivery 💵',
    kuraimi: 'Kuraimi / OneCash Express Transfer 🏦',
    bank: 'Direct Bank Transfer 💳',
    card: 'Online Card Payment 💳',
  };

  const paymentText = isAr
    ? `• طريقة الدفع: ${paymentMethodsAr[customer.paymentMethod]}`
    : `• Payment Method: ${paymentMethodsEn[customer.paymentMethod]}`;

  const itemsHeader = isAr ? `*🛍️ المنتجات المطلوبة (${cartItems.length}):*` : `*🛍️ Order Items (${cartItems.length}):*`;

  const itemsList = cartItems
    .map((item, idx) => {
      const prodName = isAr ? item.product.nameAr : item.product.nameEn;
      const colorName = isAr ? item.selectedColor.nameAr : item.selectedColor.nameEn;
      const sizeText = item.selectedSize;
      const fabricText = item.selectedFabric ? (isAr ? ` | القماش: ${item.selectedFabric}` : ` | Fabric: ${item.selectedFabric}`) : '';
      const unitPrice = formatPrice(item.product.priceYER, currency, lang);
      const itemTotal = formatPrice(item.product.priceYER * item.quantity, currency, lang);

      return `${idx + 1}. *${prodName}*\n   - ${isAr ? 'اللون' : 'Color'}: ${colorName} | ${isAr ? 'المقاس' : 'Size'}: ${sizeText}${fabricText}\n   - ${isAr ? 'الكمية' : 'Qty'}: ${item.quantity} × ${unitPrice} = *${itemTotal}*`;
    })
    .join('\n\n');

  const formattedTotal = formatPrice(totalBaseYER, currency, lang);
  const totalText = isAr ? `💰 *المجموع النهائي: ${formattedTotal}*` : `💰 *Final Total: ${formattedTotal}*`;

  const notesText = customer.notes
    ? isAr
      ? `📝 *ملاحظات:* ${customer.notes}`
      : `📝 *Notes:* ${customer.notes}`
    : '';

  const footer = isAr
    ? `-------------------------------\n✨ شكراً لتسوقكم مع تاج لاين! 👑\nتطوير وبرمجة عواد الوجيه`
    : `-------------------------------\n✨ Thank you for shopping with TAJ LINE! 👑\nDevelopment by Awwad Al-Wajih`;

  const fullMessage = [
    header,
    '-------------------------------',
    customerSectionHeader,
    customerName,
    customerPhone,
    customerLoc,
    customerAddress,
    paymentText,
    '-------------------------------',
    itemsHeader,
    itemsList,
    '-------------------------------',
    totalText,
    notesText,
    footer,
  ]
    .filter(Boolean)
    .join('\n');

  const encodedMsg = encodeURIComponent(fullMessage);
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodedMsg}`;
}
