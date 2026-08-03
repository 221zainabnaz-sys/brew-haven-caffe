import { useState, useEffect } from 'react';
import { MenuItem, CartItem, GalleryItem, Testimonial } from './types';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import WhyChooseUs from './components/WhyChooseUs';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import ReservationSection from './components/ReservationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import BackToTop from './components/BackToTop';
import LightboxModal from './components/LightboxModal';
import ReviewModal from './components/ReviewModal';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('brew_haven_theme');
    return saved ? saved === 'dark' : true;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('brew_haven_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [customTestimonials, setCustomTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    localStorage.setItem('brew_haven_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark-roast');
    } else {
      document.documentElement.classList.remove('dark-roast');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('brew_haven_cart', JSON.stringify(cart));
  }, [cart]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleAddToCart = (item: MenuItem, quantity: number) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((ci) => ci.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prevCart, { item, quantity }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((ci) => {
          if (ci.item.id === id) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddReview = (newReview: Testimonial) => {
    setCustomTestimonials([newReview, ...customTestimonials]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB] dark-roast' : 'bg-[#FAF7F2] text-[#1C1310]'
    }`}>
      {/* Loading Animation Screen */}
      <Preloader />

      {/* Navigation Bar */}
      <Navbar
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => scrollToSection('reservation')}
      />

      {/* Hero Section */}
      <Hero
        onOrderNowClick={() => setIsCartOpen(true)}
        onViewMenuClick={() => scrollToSection('menu')}
      />

      {/* About Section */}
      <AboutSection
        isDarkMode={isDarkMode}
        onOpenReservation={() => scrollToSection('reservation')}
      />

      {/* Menu Section */}
      <MenuSection
        isDarkMode={isDarkMode}
        onAddToCart={handleAddToCart}
      />

      {/* Why Choose Us */}
      <WhyChooseUs
        isDarkMode={isDarkMode}
      />

      {/* Gallery Section */}
      <GallerySection
        isDarkMode={isDarkMode}
        onOpenLightbox={(item) => setLightboxItem(item)}
      />

      {/* Testimonials Section */}
      <TestimonialsSection
        isDarkMode={isDarkMode}
        customTestimonials={customTestimonials}
        onOpenReviewModal={() => setIsReviewModalOpen(true)}
      />

      {/* Reservation Section */}
      <ReservationSection
        isDarkMode={isDarkMode}
      />

      {/* Contact Section */}
      <ContactSection
        isDarkMode={isDarkMode}
      />

      {/* Footer */}
      <Footer
        isDarkMode={isDarkMode}
        onOpenReservation={() => scrollToSection('reservation')}
      />

      {/* Interactive Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        isDarkMode={isDarkMode}
      />

      {/* Photo Lightbox Modal */}
      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />

      {/* Leave a Review Modal */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onAddReview={handleAddReview}
        isDarkMode={isDarkMode}
      />

      {/* Floating Back to Top Button */}
      <BackToTop />
    </div>
  );
}
