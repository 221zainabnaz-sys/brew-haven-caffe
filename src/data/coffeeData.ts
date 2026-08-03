import { MenuItem, Testimonial, GalleryItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'coffee',
    description: 'Rich, concentrated double shot of pure Arabica espresso with a velvety golden crema.',
    price: 3.50,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Double Shot', 'Bold', 'Classic'],
    calories: 10,
    prepTime: '3 mins'
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'coffee',
    description: 'Equal parts dark espresso, silky steamed milk, and a thick cushion of micro-foam.',
    price: 4.50,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Frothy', 'Balanced', 'Latte Art'],
    calories: 120,
    prepTime: '4 mins'
  },
  {
    id: 'latte',
    name: 'Caffè Latte',
    category: 'coffee',
    description: 'Smooth espresso combined with generous velvety steamed milk and a thin layer of foam.',
    price: 4.80,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Creamy', 'Smooth', 'Customer Fav'],
    calories: 160,
    prepTime: '4 mins'
  },
  {
    id: 'mocha',
    name: 'Caffè Mocha',
    category: 'coffee',
    description: 'Decadent espresso layered with Dutch cocoa chocolate, steamed milk, and whipped cream.',
    price: 5.20,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80',
    popular: false,
    tags: ['Chocolatey', 'Sweet', 'Indulgent'],
    calories: 290,
    prepTime: '5 mins'
  },
  {
    id: 'americano',
    name: 'Caffè Americano',
    category: 'coffee',
    description: 'Espresso shots diluted with hot water, yielding a light, fragrant, full-bodied cup.',
    price: 3.80,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    popular: false,
    tags: ['Clean', 'Aromatic', 'Zero Sugar'],
    calories: 15,
    prepTime: '3 mins'
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'coffee',
    description: 'Freshly steamed milk with vanilla-flavored syrup marked with espresso and caramel drizzle.',
    price: 5.40,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Caramel Drizzle', 'Vanilla'],
    calories: 240,
    prepTime: '4 mins'
  },

  // DESSERTS
  {
    id: 'chocolate-cake',
    name: 'Chocolate Fudge Cake',
    category: 'desserts',
    description: 'Moist triple-layer dark chocolate cake layered with silky chocolate ganache frosting.',
    price: 6.50,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Rich', 'Fudge', 'House Specialty'],
    calories: 410,
    prepTime: 'Ready'
  },
  {
    id: 'cheesecake',
    name: 'New York Cheesecake',
    category: 'desserts',
    description: 'Classic velvety cream cheese cake on a graham cracker crust with wild berry reduction.',
    price: 6.80,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Creamy', 'Berry Topping'],
    calories: 380,
    prepTime: 'Ready'
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    category: 'desserts',
    description: 'Golden, flaky, multi-layered French croissant baked fresh every morning with French butter.',
    price: 3.90,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    popular: false,
    tags: ['Fresh Baked', 'Flaky', 'Butter'],
    calories: 260,
    prepTime: 'Warm'
  },
  {
    id: 'brownie',
    name: 'Fudge Walnut Brownie',
    category: 'desserts',
    description: 'Chewy dark chocolate brownie studded with toasted walnuts and sprinkled with sea salt flakes.',
    price: 4.20,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Nutty', 'Sea Salt', 'Warm'],
    calories: 320,
    prepTime: 'Warm'
  },
  {
    id: 'tiramisu',
    name: 'Classic Tiramisu',
    category: 'desserts',
    description: 'Italian savoiardi biscuits soaked in Brew Haven espresso and layered with mascarpone cream.',
    price: 6.90,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Coffee Infused', 'Authentic'],
    calories: 350,
    prepTime: 'Ready'
  },

  // SPECIALS
  {
    id: 'affogato',
    name: 'Affogato al Caffè',
    category: 'specials',
    description: 'A scoop of artisanal vanilla bean gelato drowned in a piping hot shot of single-origin espresso.',
    price: 6.50,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Gelato', 'Hot & Cold'],
    calories: 210,
    prepTime: '3 mins'
  },
  {
    id: 'haven-trio',
    name: 'Haven Tasting Trio',
    category: 'specials',
    description: 'A curated tasting flight: Espresso Shot, Mini Pour-Over, and a Cold Brew sample with butter cookie.',
    price: 12.00,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tags: ['Flight', 'Barista Selection'],
    calories: 140,
    prepTime: '6 mins'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sophia Reynolds',
    role: 'Local Coffee Critic',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review: 'Brew Haven is my daily sanctuary. Their Cappuccino has the richest foam in the city, and the ambiance makes writing so peaceful!',
    date: '2 days ago'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Software Engineer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review: 'Fast Wi-Fi, incredible butter croissants, and baristas who remember my double latte order. You cannot ask for a better café experience.',
    date: '1 week ago'
  },
  {
    id: '3',
    name: 'Elena Rostova',
    role: 'Graphic Designer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review: 'The warm caramel tones and jazz music create the coziest vibe. Also, the Chocolate Fudge Cake paired with Mocha is absolute perfection!',
    date: '3 weeks ago'
  },
  {
    id: '4',
    name: 'David Vance',
    role: 'Entrepreneur',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review: 'We hosted a morning meeting here and reserved a private table. The service was top-tier and every guest praised the cold brew.',
    date: '1 month ago'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Cozy Interior Seating',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    caption: 'Warm ambient light and plush leather seating for ultimate comfort.'
  },
  {
    id: 'g2',
    title: 'Latte Art Masterpiece',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    caption: 'Handcrafted rosette latte art poured with micro-foam perfection.'
  },
  {
    id: 'g3',
    title: 'Freshly Baked Pastries',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    caption: 'Golden butter croissants baked fresh at 6:00 AM daily.'
  },
  {
    id: 'g4',
    title: 'Master Barista at Work',
    category: 'barista',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
    caption: 'Precision espresso extraction tuned for rich crema.'
  },
  {
    id: 'g5',
    title: 'Warm Reading Corner',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80',
    caption: 'A serene corner surrounded by books and the aroma of roasted beans.'
  },
  {
    id: 'g6',
    title: 'Decadent Tiramisu',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    caption: 'Traditional mascarpone layered dessert lightly dusted with cocoa.'
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: 'fa-seedling',
    title: 'Fresh Beans',
    description: '100% Single-origin ethically sourced Arabica beans roasted locally every week.'
  },
  {
    icon: 'fa-bolt',
    title: 'Fast Service',
    description: 'Prompt, friendly service with zero compromise on artisanal quality.'
  },
  {
    icon: 'fa-couch',
    title: 'Cozy Environment',
    description: 'Warm fireplace, plush seating, and acoustic jazz background melodies.'
  },
  {
    icon: 'fa-wifi',
    title: 'Free Wi-Fi',
    description: 'High-speed gigabit Wi-Fi with comfortable work tables and accessible power outlets.'
  },
  {
    icon: 'fa-user-tie',
    title: 'Best Baristas',
    description: 'Certified master baristas passionate about coffee extraction and latte artistry.'
  }
];

export const STATS = [
  { value: '10+', label: 'Years Experience' },
  { value: '50+', label: 'Coffee Types' },
  { value: '10,000+', label: 'Happy Customers' }
];
