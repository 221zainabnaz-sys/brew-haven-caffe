export type CategoryType = 'all' | 'coffee' | 'desserts' | 'specials';

export interface MenuItem {
  id: string;
  name: string;
  category: 'coffee' | 'desserts' | 'specials';
  description: string;
  price: number;
  rating: number;
  image: string;
  popular?: boolean;
  tags?: string[];
  prepTime?: string;
  calories?: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  selectedSize?: 'Small' | 'Regular' | 'Large';
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  avatar: string;
  rating: number;
  review: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interior' | 'coffee' | 'desserts' | 'barista';
  image: string;
  caption: string;
}

export interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  tableType?: 'Indoor' | 'Patio Outdoor' | 'Private Nook' | 'Bar Counter';
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
