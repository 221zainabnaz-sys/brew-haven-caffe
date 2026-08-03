import { useState } from 'react';
import { MENU_ITEMS } from '../data/coffeeData';
import { MenuItem, CategoryType } from '../types';
import { ShoppingBag, Star, Plus, Check, Clock, Flame } from 'lucide-react';

interface MenuSectionProps {
  isDarkMode: boolean;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

export default function MenuSection({ isDarkMode, onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [addedItemId, setAddedItemId] = useState<string | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const categories = [
    { id: 'all', label: 'All Signature Menu', icon: 'fa-utensils' },
    { id: 'coffee', label: 'Artisanal Coffee', icon: 'fa-mug-hot' },
    { id: 'desserts', label: 'Fresh Bakery & Desserts', icon: 'fa-cake-candles' },
    { id: 'specials', label: 'House Specials', icon: 'fa-star' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const getItemQuantity = (id: string) => quantities[id] || 1;

  const updateQuantity = (id: string, delta: number) => {
    const current = getItemQuantity(id);
    const updated = Math.max(1, current + delta);
    setQuantities({ ...quantities, [id]: updated });
  };

  const handleAdd = (item: MenuItem) => {
    const qty = getItemQuantity(item.id);
    onAddToCart(item, qty);
    setAddedItemId(item.id);
    setTimeout(() => {
      setAddedItemId(null);
    }, 1200);
  };

  return (
    <section
      id="menu"
      className={`py-20 md:py-28 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB]' : 'bg-[#F2ECE1]/50 text-[#1C1310]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#D5CEA3] mb-3">
            <span className="w-6 h-0.5 bg-[#D5CEA3]"></span>
            <span>Handcrafted & Fresh</span>
            <span className="w-6 h-0.5 bg-[#D5CEA3]"></span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-serif-title tracking-tight mb-4 text-[#E5E5CB]">
            Explore Our <span className="text-[#D5CEA3]">Menu</span>
          </h2>
          <p className={`text-base sm:text-lg ${
            isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'
          }`}>
            Savor our freshly brewed espressos, handcrafted lattes, and golden morning bakery treats.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as CategoryType)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center space-x-2 border ${
                  isActive
                    ? 'bg-[#D5CEA3] text-[#1A120B] font-bold border-[#D5CEA3] shadow-lg shadow-[#D5CEA3]/20 scale-105'
                    : isDarkMode
                      ? 'bg-[#241812] text-[#D5CEA3] border-[#3C2A21] hover:border-[#D5CEA3]/50 hover:text-[#E5E5CB]'
                      : 'bg-white text-[#5E4E46] border-[#E8DEC8] hover:border-[#C67C4E]/50 hover:text-[#1C1310]'
                }`}
              >
                <i className={`fa-solid ${cat.icon} text-xs`}></i>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => {
            const qty = getItemQuantity(item.id);
            const isJustAdded = addedItemId === item.id;

            return (
              <div
                key={item.id}
                className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${
                  isDarkMode
                    ? 'bg-[#241812] border-[#3C2A21] hover:shadow-2xl hover:shadow-black/60 hover:border-[#D5CEA3]/50'
                    : 'bg-white border-[#E8DEC8] hover:shadow-xl hover:shadow-stone-900/10 hover:border-[#C67C4E]/40'
                }`}
              >
                {/* Image Container */}
                <div>
                  <div className="relative h-56 overflow-hidden bg-[#1A120B]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-transparent to-transparent opacity-80"></div>
                    
                    {/* Price Tag */}
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#1A120B]/90 border border-[#D5CEA3]/50 text-[#D5CEA3] font-bold text-sm shadow-md backdrop-blur-md">
                      ${item.price.toFixed(2)}
                    </div>

                    {/* Popular Badge */}
                    {item.popular && (
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-[#D5CEA3] to-[#C67C4E] text-[#1A120B] font-bold text-xs shadow-md flex items-center space-x-1">
                        <Flame className="w-3.5 h-3.5" />
                        <span>Popular</span>
                      </div>
                    )}

                    {/* Prep Time & Calorie Badges */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-[#E5E5CB]/90">
                      {item.prepTime && (
                        <span className="flex items-center space-x-1 bg-[#1A120B]/80 backdrop-blur-sm px-2.5 py-1 rounded-md border border-[#3C2A21]">
                          <Clock className="w-3 h-3 text-[#D5CEA3]" />
                          <span>{item.prepTime}</span>
                        </span>
                      )}
                      {item.calories && (
                        <span className="bg-[#1A120B]/80 backdrop-blur-sm px-2.5 py-1 rounded-md border border-[#3C2A21]">
                          {item.calories} kcal
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold font-serif-title tracking-tight text-[#E5E5CB] group-hover:text-[#D5CEA3] transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex items-center space-x-1 text-[#D5CEA3] text-xs font-semibold">
                        <Star className="w-4 h-4 fill-[#D5CEA3] text-[#D5CEA3]" />
                        <span>{item.rating}</span>
                      </div>
                    </div>

                    <p className={`text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 ${
                      isDarkMode ? 'text-[#D5CEA3]/80' : 'text-[#5E4E46]'
                    }`}>
                      {item.description}
                    </p>

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {item.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${
                              isDarkMode
                                ? 'bg-[#2C1E16] text-[#D5CEA3] border border-[#3C2A21]'
                                : 'bg-[#F2ECE1] text-[#A86339]'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Controls Footer */}
                <div className={`p-5 pt-0 border-t mt-auto flex items-center justify-between ${
                  isDarkMode ? 'border-[#3C2A21]/60' : 'border-[#E8DEC8]/60'
                }`}>
                  {/* Quantity Stepper */}
                  <div className={`flex items-center border rounded-lg overflow-hidden ${
                    isDarkMode ? 'border-[#3C2A21] bg-[#1A120B]' : 'border-[#E8DEC8] bg-[#FAF7F2]'
                  }`}>
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-2.5 py-1 hover:bg-[#3C2A21] text-[#D5CEA3] text-xs font-bold transition-colors"
                      title="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-semibold text-[#E5E5CB]">{qty}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-2.5 py-1 hover:bg-[#3C2A21] text-[#D5CEA3] text-xs font-bold transition-colors"
                      title="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAdd(item)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 flex items-center space-x-2 shadow-sm ${
                      isJustAdded
                        ? 'bg-emerald-600 text-white scale-105'
                        : 'bg-gradient-to-r from-[#D5CEA3] to-[#C67C4E] text-[#1A120B] font-bold hover:shadow-md hover:scale-105'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
