export type Badge = "Sale" | "New" | "Best Seller" | "Limited";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: Badge;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
