import type { Product, RecentSale, ProductCategory } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Image with id ${id} not found`);
  }
  return image;
};

export const products: Product[] = [
  {
    id: 'prod-001',
    name: 'Amul Taaza Toned Milk',
    category: 'Dairy & Bakery',
    price: 58,
    quantity: 120,
    status: 'In Stock',
    image: findImage('product-amul-milk'),
  },
  {
    id: 'prod-002',
    name: 'Parle-G Biscuits (Family Pack)',
    category: 'Snacks & Beverages',
    price: 80,
    quantity: 250,
    status: 'In Stock',
    image: findImage('product-parle-g'),
  },
  {
    id: 'prod-003',
    name: 'Aashirvaad Shudh Chakki Atta',
    category: 'Staples',
    price: 450,
    quantity: 80,
    status: 'In Stock',
    image: findImage('product-atta'),
  },
  {
    id: 'prod-004',
    name: 'Fresh Tomatoes (1kg)',
    category: 'Fruits & Vegetables',
    price: 40,
    quantity: 30,
    status: 'Low Stock',
    image: findImage('product-tomato'),
  },
  {
    id: 'prod-005',
    name: 'Amul Malai Paneer',
    category: 'Dairy & Bakery',
    price: 95,
    quantity: 50,
    status: 'In Stock',
    image: findImage('product-paneer'),
  },
  {
    id: 'prod-006',
    name: "Lay's India's Magic Masala",
    category: 'Snacks & Beverages',
    price: 20,
    quantity: 300,
    status: 'In Stock',
    image: findImage('product-chips'),
  },
  {
    id: 'prod-007',
    name: 'Dettol Liquid Handwash',
    category: 'Personal Care',
    price: 150,
    quantity: 5,
    status: 'Out of Stock',
    image: findImage('product-dettol'),
  },
  {
    id: 'prod-008',
    name: 'Fresh Onions (1kg)',
    category: 'Fruits & Vegetables',
    price: 35,
    quantity: 15,
    status: 'Low Stock',
    image: findImage('product-tomato'), // Using tomato as placeholder
  },
];

export const recentSales: RecentSale[] = [
  {
    id: 'sale-001',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    avatar: findImage('user-avatar-1'),
    amount: 1250.75,
  },
  {
    id: 'sale-002',
    name: 'Rohan Sharma',
    email: 'rohan.sharma@example.com',
    avatar: findImage('user-avatar-2'),
    amount: 850.0,
  },
  {
    id: 'sale-003',
    name: 'Anjali Mehta',
    email: 'anjali.mehta@example.com',
    avatar: findImage('user-avatar-3'),
    amount: 2430.5,
  },
  {
    id: 'sale-004',
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    avatar: findImage('user-avatar-4'),
    amount: 500.25,
  },
  {
    id: 'sale-005',
    name: 'Sunita Desai',
    email: 'sunita.desai@example.com',
    avatar: findImage('user-avatar-5'),
    amount: 1780.0,
  },
];

export const salesByMonth = [
  { month: 'Jan', sales: 186000 },
  { month: 'Feb', sales: 205000 },
  { month: 'Mar', sales: 237000 },
  { month: 'Apr', sales: 173000 },
  { month: 'May', sales: 209000 },
  { month: 'Jun', sales: 214000 },
];
