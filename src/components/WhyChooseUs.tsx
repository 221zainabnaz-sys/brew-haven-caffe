import { WHY_CHOOSE_US } from '../data/coffeeData';
import { Coffee, Sparkles } from 'lucide-react';

interface WhyChooseUsProps {
  isDarkMode: boolean;
}

export default function WhyChooseUs({ isDarkMode }: WhyChooseUsProps) {
  return (
    <section
      id="why-us"
      className={`py-20 md:py-28 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB]' : 'bg-[#FAF7F2] text-[#1C1310]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#D5CEA3] mb-3">
            <Sparkles className="w-4 h-4 text-[#D5CEA3]" />
            <span>The Brew Haven Difference</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif-title tracking-tight mb-4 text-[#E5E5CB]">
            Why Choose <span className="text-[#D5CEA3]">Brew Haven</span>
          </h2>
          <p className={`text-base sm:text-lg ${
            isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'
          }`}>
            We go beyond standard coffee to deliver an unforgettable sensory experience every single day.
          </p>
        </div>

        {/* 5 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col items-center justify-between ${
                isDarkMode
                  ? 'bg-[#241812] border-[#3C2A21] hover:border-[#D5CEA3]/60 hover:shadow-black/60'
                  : 'bg-white border-[#E8DEC8] hover:border-[#C67C4E]/60 hover:shadow-stone-900/10'
              }`}
            >
              <div>
                {/* Icon Wrapper */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#D5CEA3] via-[#C67C4E] to-[#3C2A21] text-[#1A120B] flex items-center justify-center text-2xl shadow-lg shadow-[#D5CEA3]/20 mb-5 group-hover:scale-110 transition-transform duration-300 mx-auto font-bold">
                  <i className={`fa-solid ${item.icon} text-[#1A120B]`}></i>
                </div>

                <h3 className="text-lg font-bold font-serif-title mb-2 text-[#E5E5CB] group-hover:text-[#D5CEA3] transition-colors">
                  {item.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed ${
                  isDarkMode ? 'text-[#D5CEA3]/80' : 'text-[#5E4E46]'
                }`}>
                  {item.description}
                </p>
              </div>

              <div className="mt-4 w-8 h-0.5 bg-[#D5CEA3]/30 group-hover:w-16 group-hover:bg-[#D5CEA3] transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
