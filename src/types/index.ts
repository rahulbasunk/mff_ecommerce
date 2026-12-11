// MFF – Type Definitions

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice: number;
  discount: number;
  description: string;
  fabric?: string;
  fit?: string;
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  tags: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  rating?: number;
  reviewCount?: number;
  stock: number;
}

export interface ProductColor {
  name: string;
  hex: string;
  images?: string[];
}

export interface ProductSize {
  label: string;
  available: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  size: string;
  color: ProductColor;
  quantity: number;
}

export interface WishlistItem {
  id: string;
  product: Product;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  addresses?: Address[];
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  address: Address;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  discount?: number;
  deliveryCharge: number;
  paymentMethod: string;
  createdAt: string;
}

export interface Review {
  id: string;
  user: { name: string; avatar?: string };
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount?: number;
}

export type SortOption =
  | 'recommended'
  | 'new-arrivals'
  | 'best-sellers'
  | 'price-low'
  | 'price-high';

export interface FilterState {
  categories: string[];
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  fits: string[];
  discount?: number;
  availability?: boolean;
}
