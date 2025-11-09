import type { ImagePlaceholder } from './placeholder-images';

export type ProductCategory =
  | 'Fruits & Vegetables'
  | 'Dairy & Bakery'
  | 'Staples'
  | 'Snacks & Beverages'
  | 'Personal Care';

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  quantity: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  image: ImagePlaceholder;
};

export type RecentSale = {
  id: string;
  name: string;
  email: string;
  avatar: ImagePlaceholder;
  amount: number;
};
