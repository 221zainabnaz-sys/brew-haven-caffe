import { ArrowDown, ShoppingBag, Coffee, Award, Sparkles } from 'lucide-react';

interface HeroProps {
  onOrderNowClick: () => void;
  onViewMenuClick: () => void;
}

export default function Hero({ onOrderNowClick, onViewMenuClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden bg-[#1A120B]"
    >
      {/* Background Image with Warm Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80"
          alt="Brew Haven Café Cozy Atmosphere"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 transition-transform duration-10000 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-[#1A120B]/60 to-black/80"></div>
        <div className="absolute inset-0 bg-radial-vignette opacity-80 pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#E5E5CB] flex flex-col items-center">
        {/* Subtitle Pill Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#3C2A21]/60 border border-[#D5CEA3]/40 text-[#D5CEA3] text-xs sm:text-sm font-medium tracking-wide mb-6 backdrop-blur-md shadow-lg">
          <Sparkles className="w-4 h-4 text-[#D5CEA3]" />
          <span>Artisanal Coffee & Fresh Bakery</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-serif-title tracking-tight leading-tight text-[#E5E5CB] drop-shadow-md mb-6 max-w-4xl">
          Fresh Coffee. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D5CEA3] via-[#E5E5CB] to-[#C67C4E]">Fresh Start.</span>
        </h1>

        {/* Short Description */}
        <p className="text-base sm:text-xl text-[#D5CEA3]/90 max-w-2xl font-light leading-relaxed mb-10 drop-shadow">
          Welcome to <strong className="font-semibold text-[#E5E5CB]">Brew Haven Café</strong>. We craft every cup with hand-selected, locally roasted Arabica beans, served alongside fresh French pastries in a cozy, comforting sanctuary.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16">
          <button
            id="hero-order-btn"
            onClick={onOrderNowClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D5CEA3] via-[#C67C4E] to-[#B8A880] text-[#1A120B] font-bold text-base shadow-xl shadow-[#D5CEA3]/20 hover:shadow-2xl hover:shadow-[#D5CEA3]/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2.5"
          >
            <ShoppingBag className="w-5 h-5 text-[#1A120B]" />
            <span>Order Now</span>
          </button>

          <button
            id="hero-menu-btn"
            onClick={onViewMenuClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#2C1E16]/80 hover:bg-[#3C2A21] text-[#E5E5CB] border border-[#3C2A21] backdrop-blur-md font-medium text-base hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2.5"
          >
            <Coffee className="w-5 h-5 text-[#D5CEA3]" />
            <span>View Menu</span>
          </button>
        </div>

        {/* Quick Feature Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-[#3C2A21] w-full max-w-3xl">
          <div className="flex items-center justify-center space-x-2 text-[#D5CEA3] text-xs sm:text-sm">
            <Award className="w-4 h-4 text-[#D5CEA3]" />
            <span>100% Arabica Beans</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-[#D5CEA3] text-xs sm:text-sm">
            <i className="fa-solid fa-star text-[#D5CEA3] text-xs"></i>
            <span>4.9 / 5 Rated (10k+ Reviews)</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center justify-center space-x-2 text-[#D5CEA3] text-xs sm:text-sm">
            <i className="fa-solid fa-croissant text-[#D5CEA3] text-xs"></i>
            <span>Freshly Baked Daily</span>
          </div>
        </div>
      </div>

      {/* Smooth Scroll Down Arrow */}
      <button
        onClick={onViewMenuClick}
        aria-label="Scroll down to menu"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-[#2C1E16]/80 hover:bg-[#3C2A21] backdrop-blur-md border border-[#3C2A21] text-[#D5CEA3] flex items-center justify-center animate-bounce transition-colors"
      >
        <ArrowDown className="w-5 h-5 text-[#D5CEA3]" />
      </button>
    </section>
  );
}
