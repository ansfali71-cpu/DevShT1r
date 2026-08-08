import React, { useState, useEffect, useMemo } from 'react';
import { 
  CategoryId, 
  Currency, 
  Language, 
  Product, 
  CartItem, 
  FilterState, 
  ColorOption 
} from './types';
import { PRODUCTS, CATEGORIES } from './data/products';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HeroBanner } from './components/HeroBanner';
import { CategoryPills } from './components/CategoryPills';
import { ProductCard } from './components/ProductCard';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { FilterSidebar } from './components/FilterSidebar';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { 
  Flame, 
  Sparkles, 
  Grid, 
  Search, 
  Heart, 
  ShoppingBag, 
  Crown, 
  SlidersHorizontal,
  X,
  User,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  // 1. Core Global States
  const [language, setLanguage] = useState<Language>('ar');
  const [currency, setCurrency] = useState<Currency>('YER');
  const [currentCategory, setCurrentCategory] = useState<CategoryId | 'all'>('all');

  // 2. Cart & Wishlist Persistence State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('tajline_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tajline_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tajline_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('tajline_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistIds]);

  // Sync HTML document direction with active language
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  // 3. Filters State
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    subcategory: 'all',
    priceRange: [0, 200000],
    selectedColors: [],
    selectedSizes: [],
    selectedFabrics: [],
    onlyInStock: false,
    isFlashSale: false,
    isNew: false,
    isBestSeller: false,
    sortBy: 'popular',
    searchQuery: '',
  });

  // 4. Drawer & Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFilterMobileOpen, setIsFilterMobileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeMobileTab, setActiveMobileTab] = useState<'home' | 'categories' | 'cart' | 'wishlist' | 'profile'>('home');

  // 5. Category selection handler
  const handleSelectCategory = (catId: CategoryId | 'all') => {
    setCurrentCategory(catId);
    setFilters((prev) => ({
      ...prev,
      category: catId,
      subcategory: 'all',
      isFlashSale: false,
    }));
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const handleToggleFlashSale = () => {
    setFilters((prev) => ({
      ...prev,
      isFlashSale: !prev.isFlashSale,
    }));
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  // 6. Wishlist Handler
  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  // 7. Cart Handlers
  const handleAddToCart = (
    product: Product,
    color: ColorOption,
    size: string,
    fabric?: string,
    quantity: number = 1
  ) => {
    const itemUniqueId = `${product.id}-${color.nameEn}-${size}-${fabric || 'none'}`;

    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === itemUniqueId);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: itemUniqueId,
            product,
            selectedColor: color,
            selectedSize: size,
            selectedFabric: fabric,
            quantity,
          },
        ];
      }
    });
  };

  const handleUpdateCartQuantity = (cartItemId: string, newQty: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleBuyNow = (
    product: Product,
    color: ColorOption,
    size: string,
    fabric?: string,
    quantity: number = 1
  ) => {
    handleAddToCart(product, color, size, fabric, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  // 8. Filter Products Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((prod) => {
      // Category Filter
      if (currentCategory !== 'all' && prod.category !== currentCategory) {
        return false;
      }

      // Search Query
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matchAr = prod.nameAr.toLowerCase().includes(q) || prod.subcategoryAr.toLowerCase().includes(q);
        const matchEn = prod.nameEn.toLowerCase().includes(q) || prod.subcategoryEn.toLowerCase().includes(q);
        if (!matchAr && !matchEn) return false;
      }

      // Flash Sale
      if (filters.isFlashSale && !prod.isFlashSale) return false;

      // Best Seller
      if (filters.isBestSeller && !prod.isBestSeller) return false;

      // In Stock
      if (filters.onlyInStock && !prod.inStock) return false;

      // Color filter
      if (filters.selectedColors.length > 0) {
        const hasColor = prod.colors.some((c) => filters.selectedColors.includes(c.nameEn));
        if (!hasColor) return false;
      }

      // Size filter
      if (filters.selectedSizes.length > 0) {
        const hasSize = prod.sizes.some((s) => filters.selectedSizes.includes(s));
        if (!hasSize) return false;
      }

      // Fabric filter
      if (filters.selectedFabrics.length > 0) {
        if (!prod.fabricTypes) return false;
        const hasFab = prod.fabricTypes.some((f) => filters.selectedFabrics.includes(f));
        if (!hasFab) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price_asc') return a.priceYER - b.priceYER;
      if (filters.sortBy === 'price_desc') return b.priceYER - a.priceYER;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return b.salesCount - a.salesCount; // popular default
    });
  }, [PRODUCTS, currentCategory, filters]);

  const wishlistProducts = useMemo(() => {
    return PRODUCTS.filter((prod) => wishlistIds.includes(prod.id));
  }, [PRODUCTS, wishlistIds]);

  const cartTotalYER = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.product.priceYER * item.quantity, 0);
  }, [cartItems]);

  const isAr = language === 'ar';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between font-['Cairo',sans-serif] text-gray-900 selection:bg-pink-100 selection:text-pink-900">
      
      {/* Sticky Header */}
      <Header
        currentCategory={currentCategory}
        onSelectCategory={handleSelectCategory}
        currency={currency}
        onChangeCurrency={setCurrency}
        language={language}
        onChangeLanguage={setLanguage}
        cartCount={cartItems.reduce((sum, i) => sum + i.quantity, 0)}
        cartTotalYER={cartTotalYER}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={filters.searchQuery}
        onSearchChange={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        isFlashSaleActive={filters.isFlashSale}
        onToggleFlashSale={handleToggleFlashSale}
      />

      {/* Main Page Layout */}
      <main className="flex-1 pb-16 md:pb-0">
        
        {/* Hero Slider Banner */}
        <HeroBanner
          language={language}
          onSelectCategory={handleSelectCategory}
          onOpenFlashSale={handleToggleFlashSale}
        />

        {/* Categories Pills Bar */}
        <CategoryPills
          currentCategory={currentCategory}
          onSelectCategory={handleSelectCategory}
          language={language}
        />

        {/* Catalog Section Header & Mobile Filter Trigger */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            
            <div className="flex items-center gap-2">
              <span className="text-xl">👑</span>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-gray-900 font-['Tajawal',sans-serif]">
                  {filters.isFlashSale
                    ? (isAr ? 'العروض الخاطفة والخصومات 🔥' : 'Flash Deals 🔥')
                    : currentCategory === 'all'
                    ? (isAr ? 'كافة المنتجات والتشكيلات' : 'All Products & Collections')
                    : (isAr
                      ? CATEGORIES.find((c) => c.id === currentCategory)?.nameAr
                      : CATEGORIES.find((c) => c.id === currentCategory)?.nameEn)}
                </h2>
                <span className="text-xs text-gray-400">
                  {isAr
                    ? `تم العثور على (${filteredProducts.length}) منتج ممتاز`
                    : `Found (${filteredProducts.length}) premium items`}
                </span>
              </div>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsFilterMobileOpen(true)}
              className="lg:hidden flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-3 py-2 rounded-xl border border-gray-200 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-pink-600" />
              <span>{isAr ? 'تصفية' : 'Filters'}</span>
            </button>

          </div>
        </div>

        {/* Product Catalog Grid + Filter Sidebar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-6">
          
          {/* Filter Sidebar Component */}
          <FilterSidebar
            filters={filters}
            onUpdateFilters={(updated) => setFilters((prev) => ({ ...prev, ...updated }))}
            onResetFilters={() =>
              setFilters({
                category: 'all',
                subcategory: 'all',
                priceRange: [0, 200000],
                selectedColors: [],
                selectedSizes: [],
                selectedFabrics: [],
                onlyInStock: false,
                isFlashSale: false,
                isNew: false,
                isBestSeller: false,
                sortBy: 'popular',
                searchQuery: '',
              })
            }
            language={language}
            isOpenMobile={isFilterMobileOpen}
            onCloseMobile={() => setIsFilterMobileOpen(false)}
          />

          {/* Product Grid Container */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm my-6">
                <div className="w-16 h-16 bg-pink-50 text-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-gray-800 mb-1">
                  {isAr ? 'عذراً، لم نجد نتائج مطابقة لخيارات التصفية' : 'No matching products found'}
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  {isAr ? 'جربي تغيير الكلمات أو جربي إعادة ضبط الفلاتر لاستعراض المزيد' : 'Try resetting your filters or search criteria'}
                </p>
                <button
                  onClick={() => {
                    handleSelectCategory('all');
                    setFilters((prev) => ({ ...prev, searchQuery: '', isFlashSale: false }));
                  }}
                  className="bg-black text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-pink-600 transition-colors"
                >
                  {isAr ? 'إعادة ضبط كافة الاختيارات' : 'Reset All Filters'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    language={language}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={handleAddToCart}
                    onQuickView={setSelectedProduct}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Footer Component */}
      <Footer
        language={language}
        onSelectCategory={handleSelectCategory}
      />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        activeTab={activeMobileTab}
        onTabChange={(tab) => {
          setActiveMobileTab(tab);
          if (tab === 'cart') setIsCartOpen(true);
          if (tab === 'wishlist') setIsWishlistOpen(true);
          if (tab === 'categories') handleSelectCategory('all');
          if (tab === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cartItems.reduce((sum, i) => sum + i.quantity, 0)}
        wishlistCount={wishlistIds.length}
        language={language}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        currency={currency}
        language={language}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onQuickView={setSelectedProduct}
        currency={currency}
        language={language}
      />

      {/* Product Details Modal View */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          currency={currency}
          language={language}
          isWishlisted={wishlistIds.includes(selectedProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Checkout Modal View */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        currency={currency}
        language={language}
        onOrderComplete={handleClearCart}
      />

      {/* Mobile Drawer Slide Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-start animate-in fade-in">
          <div className="bg-white w-80 max-w-full h-full p-6 flex flex-col justify-between shadow-2xl relative">
            
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-pink-600" />
                  <span className="font-black text-lg font-['Tajawal',sans-serif]">تاج لاين</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 space-y-2 text-xs font-bold text-gray-800">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">
                  {isAr ? 'أقسام المتجر الرئيسية:' : 'Main Store Categories:'}
                </p>

                <button
                  onClick={() => {
                    handleSelectCategory('all');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-right p-2.5 rounded-xl bg-gray-50 hover:bg-pink-50 hover:text-pink-600"
                >
                  {isAr ? 'الكل (جميع المنتجات)' : 'All Products'}
                </button>

                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      handleSelectCategory(cat.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-right p-2.5 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors"
                  >
                    {isAr ? cat.nameAr : cat.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 text-xs space-y-2">
              <button
                onClick={() => {
                  setLanguage((l) => (l === 'ar' ? 'en' : 'ar'));
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-gray-100 p-2.5 rounded-xl font-bold flex items-center justify-between"
              >
                <span>{isAr ? 'لغة الواجهة / Language' : 'Language'}</span>
                <span className="text-pink-600 font-sans">{language === 'ar' ? 'English' : 'العربية'}</span>
              </button>

              <div className="text-[10px] text-gray-400 text-center pt-2">
                تطوير وبرمجة عواد الوجيه
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
