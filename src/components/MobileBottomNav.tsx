import React from 'react';
import { Home, Grid, ShoppingBag, Heart, User } from 'lucide-react';
import { Language } from '../types';

interface MobileBottomNavProps {
  activeTab: 'home' | 'categories' | 'cart' | 'wishlist' | 'profile';
  onTabChange: (tab: 'home' | 'categories' | 'cart' | 'wishlist' | 'profile') => void;
  cartCount: number;
  wishlistCount: number;
  language: Language;
}

interface NavItem {
  id: 'home' | 'categories' | 'cart' | 'wishlist' | 'profile';
  labelAr: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onTabChange,
  cartCount,
  wishlistCount,
  language,
}) => {
  const isAr = language === 'ar';

  const navItems: NavItem[] = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home', icon: Home },
    { id: 'categories', labelAr: 'الأقسام', labelEn: 'Categories', icon: Grid },
    { id: 'cart', labelAr: 'السلة', labelEn: 'Cart', icon: ShoppingBag, badge: cartCount },
    { id: 'wishlist', labelAr: 'المفضلة', labelEn: 'Wishlist', icon: Heart, badge: wishlistCount },
    { id: 'profile', labelAr: 'حسابي', labelEn: 'Profile', icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 py-1.5 px-3 shadow-lg">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 py-1 px-2 relative transition-all ${
                isActive ? 'text-pink-600 scale-105 font-bold' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] leading-none">
                {isAr ? item.labelAr : item.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
