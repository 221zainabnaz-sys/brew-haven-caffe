import { useState, useEffect } from 'react';
import { ShoppingBag, Moon, Sun, Menu as MenuIcon, X, Calendar } from 'lucide-react';

interface NavbarProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export default function Navbar({
  isDarkMode,
  onToggleDarkMode,
  cartCount,
  onOpenCart,
  onOpenReservation
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ['home', 'about', 'menu', 'why-us', 'gallery', 'testimonials', 'reservation', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Menu', href: '#menu', id: 'menu' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? isDarkMode
            ? 'bg-[#1A120B]/90 backdrop-blur-md shadow-lg shadow-black/60 border-b border-[#3C2A21]/70 py-3.5'
            : 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-md shadow-stone-900/5 border-b border-[#E8DEC8]/80 py-3.5'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent text-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center space-x-3 group"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D5CEA3] via-[#C67C4E] to-[#3C2A21] flex items-center justify-center text-[#1A120B] shadow-md shadow-[#D5CEA3]/20 group-hover:scale-105 transition-transform duration-300">
            <i className="fa-solid fa-mug-hot text-xl text-[#1A120B]"></i>
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-bold font-serif-title tracking-tight ${
              isScrolled ? (isDarkMode ? 'text-[#E5E5CB]' : 'text-[#1C1310]') : 'text-white'
            }`}>
              Brew Haven <span className="text-[#D5CEA3]">Café</span>
            </span>
            <span className={`text-[10px] uppercase tracking-widest ${
              isScrolled ? (isDarkMode ? 'text-[#D5CEA3]' : 'text-[#5E4E46]') : 'text-white/80'
            }`}>
              Artisanal Coffee
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isScrolled
                    ? isDarkMode
                      ? isActive
                        ? 'text-[#D5CEA3] bg-[#2C1E16] font-semibold border border-[#3C2A21]'
                        : 'text-[#D5CEA3]/90 hover:text-[#E5E5CB] hover:bg-[#241812]'
                      : isActive
                        ? 'text-[#C67C4E] bg-[#F2ECE1] font-semibold'
                        : 'text-[#5E4E46] hover:text-[#1C1310] hover:bg-[#F2ECE1]/60'
                    : isActive
                      ? 'text-[#D5CEA3] bg-black/50 font-semibold border border-[#D5CEA3]/30'
                      : 'text-white/90 hover:text-white hover:bg-black/30'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Controls (Dark mode toggle, Cart, Reservation CTA, Hamburger) */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Theme Toggle Button */}
          <button
            id="theme-toggle"
            onClick={onToggleDarkMode}
            title={isDarkMode ? 'Switch to Warm Light Theme' : 'Switch to Elegant Dark Theme'}
            className={`p-2.5 rounded-full transition-all duration-200 ${
              isScrolled
                ? isDarkMode
                  ? 'bg-[#241812] text-[#D5CEA3] hover:bg-[#2C1E16] border border-[#3C2A21]'
                  : 'bg-[#F2ECE1] text-[#C67C4E] hover:bg-[#E8DEC8] border border-[#E8DEC8]'
                : 'bg-black/40 text-[#D5CEA3] hover:bg-black/60 border border-white/20'
            }`}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Cart Icon Drawer Trigger */}
          <button
            id="cart-toggle-btn"
            onClick={onOpenCart}
            title="View Shopping Cart"
            className={`relative p-2.5 rounded-full transition-all duration-200 ${
              isScrolled
                ? isDarkMode
                  ? 'bg-[#241812] text-[#E5E5CB] hover:bg-[#2C1E16] border border-[#3C2A21]'
                  : 'bg-[#F2ECE1] text-[#1C1310] hover:bg-[#E8DEC8] border border-[#E8DEC8]'
                : 'bg-black/40 text-white hover:bg-black/60 border border-white/20'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#D5CEA3] text-[#1A120B] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* Reserve Table Button (Desktop) */}
          <button
            id="nav-reserve-btn"
            onClick={onOpenReservation}
            className="hidden sm:flex items-center space-x-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#D5CEA3] to-[#C67C4E] text-[#1A120B] font-semibold text-xs tracking-wide shadow-md shadow-[#D5CEA3]/20 hover:shadow-lg hover:shadow-[#D5CEA3]/30 hover:scale-105 transition-all duration-200"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reserve Table</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2.5 rounded-lg transition-colors ${
              isScrolled
                ? isDarkMode
                  ? 'text-[#E5E5CB] hover:bg-[#241812]'
                  : 'text-[#1C1310] hover:bg-[#F2ECE1]'
                : 'text-white hover:bg-black/30'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      {mobileMenuOpen && (
        <div className={`md:hidden fixed inset-x-0 top-[65px] p-6 shadow-2xl border-b transition-all duration-300 ${
          isDarkMode
            ? 'bg-[#1A120B] border-[#3C2A21] text-[#E5E5CB]'
            : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
        }`}>
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between transition-colors ${
                  activeSection === link.id
                    ? isDarkMode
                      ? 'bg-[#2C1E16] text-[#D5CEA3] border border-[#3C2A21]'
                      : 'bg-[#F2ECE1] text-[#C67C4E]'
                    : isDarkMode
                      ? 'hover:bg-[#241812]'
                      : 'hover:bg-[#F2ECE1]/60'
                }`}
              >
                <span>{link.name}</span>
                <i className="fa-solid fa-chevron-right text-xs opacity-50"></i>
              </a>
            ))}

            <div className="pt-4 border-t border-[#3C2A21]/50 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D5CEA3] to-[#C67C4E] text-[#1A120B] font-bold flex items-center justify-center space-x-2 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Table Now</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
