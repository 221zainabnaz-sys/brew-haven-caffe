import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/coffeeData';
import { GalleryItem } from '../types';
import { Maximize2, Camera } from 'lucide-react';

interface GallerySectionProps {
  isDarkMode: boolean;
  onOpenLightbox: (item: GalleryItem) => void;
}

export default function GallerySection({ isDarkMode, onOpenLightbox }: GallerySectionProps) {
  const [filter, setFilter] = useState<'all' | 'interior' | 'coffee' | 'desserts' | 'barista'>('all');

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'interior', label: 'Cozy Interior' },
    { id: 'coffee', label: 'Coffee Art' },
    { id: 'desserts', label: 'Bakery' },
    { id: 'barista', label: 'Baristas' },
  ];

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section
      id="gallery"
      className={`py-20 md:py-28 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB]' : 'bg-[#F2ECE1]/40 text-[#1C1310]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#D5CEA3] mb-3">
            <Camera className="w-4 h-4 text-[#D5CEA3]" />
            <span>Visual Tour</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-serif-title tracking-tight mb-4 text-[#E5E5CB]">
            Our Café <span className="text-[#D5CEA3]">Gallery</span>
          </h2>
          <p className={`text-base sm:text-lg ${
            isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'
          }`}>
            Take a peak inside our warm, inviting haven and glimpse our daily coffee craftsmanship.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 border ${
                filter === cat.id
                  ? 'bg-[#D5CEA3] text-[#1A120B] border-[#D5CEA3] shadow-md shadow-[#D5CEA3]/20 font-bold'
                  : isDarkMode
                    ? 'bg-[#241812] text-[#D5CEA3] border-[#3C2A21] hover:text-[#E5E5CB] hover:border-[#D5CEA3]/50'
                    : 'bg-white text-[#5E4E46] border-[#E8DEC8] hover:text-[#1C1310]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-lg border border-[#3C2A21]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Hover Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B]/90 via-[#1A120B]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-[#E5E5CB]">
                <div className="w-10 h-10 rounded-full bg-[#D5CEA3] text-[#1A120B] flex items-center justify-center mb-3 shadow-lg transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300 font-bold">
                  <Maximize2 className="w-5 h-5 text-[#1A120B]" />
                </div>
                <h3 className="text-lg font-bold font-serif-title text-[#E5E5CB]">{item.title}</h3>
                <p className="text-xs text-[#D5CEA3] line-clamp-2 mt-1">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
