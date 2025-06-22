
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'MacBook Pro M3 Max',
    price: 2499,
    originalPrice: 2699,
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&h=400&fit=crop',
    category: 'computers',
    description: 'The most powerful MacBook Pro ever, with M3 Max chip for unprecedented performance.',
    features: ['M3 Max Chip', '32GB RAM', '1TB SSD', '16-inch Display', 'All-day battery'],
    rating: 4.9,
    reviews: 1249,
    inStock: true,
    tags: ['laptop', 'apple', 'professional', 'high-performance']
  },
  {
    id: '2',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=400&fit=crop',
    category: 'electronics',
    description: 'Revolutionary iPhone with titanium design and Action Button.',
    features: ['A17 Pro Chip', 'ProRAW Photos', '5x Telephoto', 'Action Button', 'USB-C'],
    rating: 4.8,
    reviews: 2156,
    inStock: true,
    tags: ['smartphone', 'apple', 'camera', 'premium']
  },
  {
    id: '3',
    name: 'Gaming Mechanical Keyboard',
    price: 149,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=400&fit=crop',
    category: 'accessories',
    description: 'RGB backlit mechanical keyboard perfect for gaming and productivity.',
    features: ['Cherry MX Switches', 'RGB Backlighting', 'Programmable Keys', 'Aluminum Frame'],
    rating: 4.7,
    reviews: 892,
    inStock: true,
    tags: ['keyboard', 'gaming', 'mechanical', 'rgb']
  },
  {
    id: '4',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 299,
    originalPrice: 349,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop',
    category: 'electronics',
    description: 'Premium wireless headphones with industry-leading noise cancellation.',
    features: ['Active Noise Cancellation', '30-hour battery', 'Quick Charge', 'Hi-Res Audio'],
    rating: 4.6,
    reviews: 1567,
    inStock: true,
    tags: ['headphones', 'wireless', 'noise-cancelling', 'audio']
  },
  {
    id: '5',
    name: '4K Gaming Monitor',
    price: 599,
    originalPrice: 699,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=400&fit=crop',
    category: 'computers',
    description: '27-inch 4K gaming monitor with 144Hz refresh rate and HDR support.',
    features: ['4K Resolution', '144Hz Refresh', 'HDR10', 'G-Sync Compatible', 'USB-C Hub'],
    rating: 4.8,
    reviews: 734,
    inStock: true,
    tags: ['monitor', 'gaming', '4k', 'high-refresh']
  },
  {
    id: '6',
    name: 'Smart Watch Pro',
    price: 399,
    originalPrice: 449,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop',
    category: 'electronics',
    description: 'Advanced smartwatch with health monitoring and fitness tracking.',
    features: ['Heart Rate Monitor', 'GPS Tracking', 'Sleep Analysis', 'Water Resistant', '7-day battery'],
    rating: 4.5,
    reviews: 1023,
    inStock: true,
    tags: ['smartwatch', 'fitness', 'health', 'wearable']
  },
  {
    id: '7',
    name: 'Wireless Charging Pad',
    price: 49,
    originalPrice: 69,
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop',
    category: 'accessories',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
    features: ['15W Fast Charging', 'LED Indicator', 'Temperature Control', 'Case Friendly'],
    rating: 4.4,
    reviews: 456,
    inStock: true,
    tags: ['wireless', 'charging', 'accessories', 'qi']
  },
  {
    id: '8',
    name: 'Gaming Mouse Pro',
    price: 89,
    originalPrice: 109,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=400&fit=crop',
    category: 'accessories',
    description: 'High-precision gaming mouse with customizable RGB lighting.',
    features: ['25,000 DPI Sensor', 'Programmable Buttons', 'RGB Lighting', 'Ergonomic Design'],
    rating: 4.7,
    reviews: 623,
    inStock: true,
    tags: ['mouse', 'gaming', 'rgb', 'precision']
  }
];

export const categories = [
  { id: 'all', name: 'All Products', count: products.length },
  { id: 'computers', name: 'Computers', count: products.filter(p => p.category === 'computers').length },
  { id: 'electronics', name: 'Electronics', count: products.filter(p => p.category === 'electronics').length },
  { id: 'accessories', name: 'Accessories', count: products.filter(p => p.category === 'accessories').length },
];
