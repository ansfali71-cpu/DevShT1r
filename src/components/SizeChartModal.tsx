import React from 'react';
import { X, Ruler, Info } from 'lucide-react';
import { Language, Product } from '../types';

interface SizeChartModalProps {
  product: Product;
  language: Language;
  onClose: () => void;
}

export const SizeChartModal: React.FC<SizeChartModalProps> = ({
  product,
  language,
  onClose,
}) => {
  const isAr = language === 'ar';

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl relative overflow-hidden border border-gray-100 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
          <div className="p-3 bg-pink-50 text-pink-600 rounded-2xl">
            <Ruler className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 font-['Tajawal',sans-serif]">
              {isAr ? 'دليل القياسات والمقاسات 📏' : 'Size Guide & Measurement Chart 📏'}
            </h3>
            <p className="text-xs text-gray-500">
              {isAr ? product.nameAr : product.nameEn}
            </p>
          </div>
        </div>

        {/* Table of Measurements */}
        {product.sizeChart && product.sizeChart.length > 0 ? (
          <div className="overflow-x-auto rounded-2xl border border-gray-200 mb-6">
            <table className="w-full text-xs text-right border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-700 font-bold border-b border-gray-200">
                  <th className="p-3 text-center">{isAr ? 'المقاس' : 'Size'}</th>
                  {product.sizeChart[0].bust && <th className="p-3">{isAr ? 'محيط الصدر' : 'Bust'}</th>}
                  {product.sizeChart[0].waist && <th className="p-3">{isAr ? 'محيط الخصر' : 'Waist'}</th>}
                  {product.sizeChart[0].hips && <th className="p-3">{isAr ? 'محيط الورك' : 'Hips'}</th>}
                  {product.sizeChart[0].length && <th className="p-3">{isAr ? 'الطول الكلي' : 'Length'}</th>}
                  {product.sizeChart[0].shoulder && <th className="p-3">{isAr ? 'الكتف' : 'Shoulder'}</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-800 font-medium">
                {product.sizeChart.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                    <td className="p-3 font-bold text-center text-pink-600 bg-pink-50/50">{row.size}</td>
                    {row.bust && <td className="p-3">{row.bust}</td>}
                    {row.waist && <td className="p-3">{row.waist}</td>}
                    {row.hips && <td className="p-3">{row.hips}</td>}
                    {row.length && <td className="p-3">{row.length}</td>}
                    {row.shoulder && <td className="p-3">{row.shoulder}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-gray-50 p-4 rounded-2xl text-xs text-gray-600 mb-6">
            <p className="font-bold mb-1">{isAr ? 'المقاسات المتاحة لهذا المنتج:' : 'Available sizes for this item:'}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {product.sizes.map((sz) => (
                <span key={sz} className="bg-white border border-gray-300 font-bold px-3 py-1.5 rounded-lg">
                  {sz}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Measuring Tips Box */}
        <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-900 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">{isAr ? 'نصائح لاختيار المقاس المثالي:' : 'Pro tips for choosing your exact size:'}</p>
            <ul className="list-disc list-inside space-y-1 text-amber-800">
              <li>{isAr ? 'قومي بقياس محيط الصدر والخصر بالمتر القماشي بدون شَدّ.' : 'Measure around bust and waist with a soft tape measure.'}</li>
              <li>{isAr ? 'إذا كنتِ بين مقاسين، ننصحكِ باختيار المقاس الأكبر لضمان الراحة.' : 'If you fall between two sizes, we recommend choosing the larger one.'}</li>
              <li>{isAr ? 'جميع مقاسات تاج لاين مطابقة لمقاسات شين القياسية (True to Size).' : 'All TAJ LINE sizes follow standard SHEIN sizing.'}</li>
            </ul>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-gray-900 text-white font-bold py-3 rounded-2xl hover:bg-black transition-colors text-xs"
        >
          {isAr ? 'فهمت، إغلاق الدليل' : 'Got it, Close Guide'}
        </button>

      </div>
    </div>
  );
};
