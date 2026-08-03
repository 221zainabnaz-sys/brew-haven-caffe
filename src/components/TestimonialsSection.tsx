import { TESTIMONIALS } from '../data/coffeeData';
import { Testimonial } from '../types';
import { Star, Quote, PlusCircle } from 'lucide-react';

interface TestimonialsProps {
  isDarkMode: boolean;
  customTestimonials: Testimonial[];
  onOpenReviewModal: () => void;
}

export default function TestimonialsSection({
  isDarkMode,
  customTestimonials,
  onOpenReviewModal,
}: TestimonialsProps) {
  const allTestimonials = [...customTestimonials, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className={`py-20 md:py-28 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB]' : 'bg-[#FAF7F2] text-[#1C1310]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#D5CEA3] mb-3">
              <Quote className="w-4 h-4 text-[#D5CEA3]" />
              <span>Customer Love</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif-title tracking-tight text-[#E5E5CB]">
              What Coffee Lovers <span className="text-[#D5CEA3]">Say</span>
            </h2>
          </div>

          <button
            onClick={onOpenReviewModal}
            className="mt-6 md:mt-0 self-start md:self-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D5CEA3] via-[#C67C4E] to-[#B8A880] text-[#1A120B] font-bold text-xs shadow-md shadow-[#D5CEA3]/20 hover:scale-105 transition-all duration-200 flex items-center space-x-2"
          >
            <PlusCircle className="w-4 h-4 text-[#1A120B]" />
            <span>Leave a Review</span>
          </button>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {allTestimonials.map((t) => (
            <div
              key={t.id}
              className={`p-6 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                isDarkMode
                  ? 'bg-[#241812] border-[#3C2A21] hover:border-[#D5CEA3]/50 shadow-black/50'
                  : 'bg-white border-[#E8DEC8] hover:border-[#C67C4E]/50'
              }`}
            >
              <div>
                {/* Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < t.rating ? 'fill-[#D5CEA3] text-[#D5CEA3]' : 'text-stone-600'
                        }`}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#D5CEA3]/40" />
                </div>

                {/* Review text */}
                <p className={`text-xs sm:text-sm leading-relaxed italic mb-6 ${
                  isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'
                }`}>
                  "{t.review}"
                </p>
              </div>

              {/* Profile Footer */}
              <div className="flex items-center space-x-3 pt-4 border-t border-[#3C2A21]/50">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-[#D5CEA3]"
                />
                <div>
                  <h4 className="text-sm font-bold font-serif-title text-[#E5E5CB]">{t.name}</h4>
                  {t.role && (
                    <p className={`text-[11px] ${
                      isDarkMode ? 'text-[#D5CEA3]/80' : 'text-[#5E4E46]/80'
                    }`}>
                      {t.role}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
