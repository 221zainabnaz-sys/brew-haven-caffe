import { STATS } from '../data/coffeeData';
import { Award, Heart, ShieldCheck } from 'lucide-react';

interface AboutSectionProps {
  isDarkMode: boolean;
  onOpenReservation: () => void;
}

export default function AboutSection({ isDarkMode, onOpenReservation }: AboutSectionProps) {
  return (
    <section
      id="about"
      className={`py-20 md:py-28 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB]' : 'bg-[#FAF7F2] text-[#1C1310]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Stack */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#3C2A21]/60 group">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80"
                alt="Brewing artisanal coffee at Brew Haven"
                className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B]/80 via-transparent to-transparent"></div>
              
              {/* Badge on main image */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#1A120B]/80 backdrop-blur-md border border-[#3C2A21] text-[#E5E5CB] flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D5CEA3] to-[#C67C4E] flex items-center justify-center text-[#1A120B] shrink-0 font-bold">
                  <i className="fa-solid fa-mug-saucer text-xl text-[#1A120B]"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#E5E5CB]">Artisanal Pour-Over & Drip</h4>
                  <p className="text-xs text-[#D5CEA3]/90">Roasted weekly in small micro-batches.</p>
                </div>
              </div>
            </div>

            {/* Floating Decorative Elements */}
            <div className="hidden sm:block absolute -bottom-8 -right-8 z-20 w-48 p-4 rounded-2xl bg-[#241812] text-[#E5E5CB] shadow-2xl shadow-black/60 border-2 border-[#D5CEA3]/40">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider mb-1 text-[#D5CEA3]">
                <Award className="w-4 h-4 text-[#D5CEA3]" />
                <span>Our Promise</span>
              </div>
              <p className="text-xs font-medium leading-relaxed text-[#E5E5CB]/90">
                100% Organic Fair-Trade Arabica Beans
              </p>
            </div>

            <div className={`absolute -top-6 -left-6 z-0 w-32 h-32 rounded-full blur-3xl opacity-20 ${
              isDarkMode ? 'bg-[#D5CEA3]' : 'bg-[#C67C4E]'
            }`}></div>
          </div>

          {/* Right Column: Content Story & Stats */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Section Tag */}
            <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#D5CEA3] mb-3">
              <span className="w-8 h-0.5 bg-[#D5CEA3]"></span>
              <span>Our Story & Passion</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif-title tracking-tight leading-tight mb-6 text-[#E5E5CB]">
              Crafting Exceptional Moments <br className="hidden sm:block" />
              <span className="text-[#D5CEA3]">One Cup at a Time</span>
            </h2>

            <p className={`text-base sm:text-lg leading-relaxed mb-6 ${
              isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'
            }`}>
              Founded over a decade ago, <strong className="font-semibold text-[#E5E5CB]">Brew Haven Café</strong> began with a simple mission: to create a warm, welcoming retreat where master roasters and coffee lovers meet.
            </p>

            <p className={`text-sm sm:text-base leading-relaxed mb-8 ${
              isDarkMode ? 'text-[#D5CEA3]/80' : 'text-[#5E4E46]/90'
            }`}>
              We source single-origin coffee beans directly from ethical family farms across South America and Ethiopia. Combined with our house-made French baked croissants and sweet desserts, every visit offers a moment of pure bliss.
            </p>

            {/* Statistics Cards */}
            <div id="about-stats" className="grid grid-cols-3 gap-3 sm:gap-6 mb-10">
              {STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl text-center border transition-all duration-300 hover:scale-105 ${
                    isDarkMode
                      ? 'bg-[#241812] border-[#3C2A21] shadow-md shadow-black/40'
                      : 'bg-white border-[#E8DEC8] shadow-md shadow-stone-900/5'
                  }`}
                >
                  <div className="text-2xl sm:text-3xl font-bold font-serif-title text-[#D5CEA3] mb-1">
                    {stat.value}
                  </div>
                  <div className={`text-xs font-medium tracking-tight ${
                    isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'
                  }`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenReservation}
                className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#D5CEA3] via-[#C67C4E] to-[#B8A880] text-[#1A120B] font-bold text-sm shadow-lg shadow-[#D5CEA3]/20 hover:scale-105 transition-all duration-200 flex items-center space-x-2"
              >
                <span>Reserve Your Table</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </button>

              <div className="flex items-center space-x-3 px-4 py-2">
                <ShieldCheck className="w-5 h-5 text-[#D5CEA3]" />
                <span className={`text-xs font-medium ${
                  isDarkMode ? 'text-[#D5CEA3]' : 'text-[#5E4E46]'
                }`}>
                  100% Fresh Daily Guarantee
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
