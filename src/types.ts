export type Currency = 'YER' | 'SAR' | 'USD';

export type Language = 'ar' | 'en';

export type CategoryId = 'women' | 'girls' | 'boys' | 'kids' | 'home' | 'fabrics';

export interface CategoryInfo {
  id: CategoryId;
  nameAr: string;
  nameEn: string;
  icon: string;
  bannerImage: string;
  descriptionAr: string;
  descriptionEn: string;
  subcategories: { id: string; nameAr: string; nameEn: string }[];
}

export interface ColorOption {
  nameAr: string;
  nameEn: string;
  hex: string;
  imageIndex?: number;
}

export interface SizeChartEntry {
  size: string;
  bust?: string;
  waist?: string;
  hips?: string;
  length?: string;
  shoulder?: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  date: string;
  commentAr: string;
  commentEn: string;
  sizeFit: 'true_to_size' | 'small' | 'large';
  userPhotos?: string[];
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  category: CategoryId;
  subcategoryId: string;
  subcategoryAr: string;
  subcategoryEn: string;
  priceYER: number;
  originalPriceYER?: number;
  rating: number;
  reviewsCount: number;
  salesCount: number;
  images: string[];
  colors: ColorOption[];
  sizes: string[];
  fabricTypes?: string[];
  sizeChart?: SizeChartEntry[];
  descriptionAr: string;
  descriptionEn: string;
  featuresAr: string[];
  featuresEn: string[];
  inStock: boolean;
  isFlashSale?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  discountPercentage?: number;
  reviews?: Review[];
}

export interface CartItem {
  id: string; // unique cart item key
  product: Product;
  selectedColor: ColorOption;
  selectedSize: string;
  selectedFabric?: string;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  governorate: string;
  city: string;
  address: string;
  paymentMethod: 'cod' | 'kuraimi' | 'bank' | 'card';
  notes?: string;
}

export interface FilterState {
  category: CategoryId | 'all';
  subcategory: string | 'all';
  priceRange: [number, number]; // in YER
  selectedColors: string[];
  selectedSizes: string[];
  selectedFabrics: string[];
  onlyInStock: boolean;
  isFlashSale: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  sortBy: 'popular' | 'newest' | 'price_asc' | 'price_desc' | 'rating';
  searchQuery: string;
}
