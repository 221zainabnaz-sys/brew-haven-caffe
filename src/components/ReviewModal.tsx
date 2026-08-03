import { useState, FormEvent } from 'react';
import { Testimonial } from '../types';
import { Star, X } from 'lucide-react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReview: (review: Testimonial) => void;
  isDarkMode: boolean;
}

export default function ReviewModal({
  isOpen,
  onClose,
  onAddReview,
  isDarkMode,
}: ReviewModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !review) return;

    const newReview: Testimonial = {
      id: 'rev-' + Date.now(),
      name,
      role: role || 'Coffee Enthusiast',
      rating,
      review,
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random()*100)}?auto=format&fit=crop&w=200&q=80`,
      date: 'Just now',
    };

    onAddReview(newReview);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className={`max-w-md w-full p-8 rounded-3xl border shadow-2xl relative ${
        isDarkMode ? 'bg-[#241812] border-[#3C2A21] text-[#E5E5CB]' : 'bg-white border-[#E8DEC8] text-[#1C1310]'
      }`}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#3C2A21] text-[#D5CEA3] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-2xl font-bold font-serif-title mb-2 text-[#E5E5CB]">Leave a Review</h3>
        <p className={`text-xs mb-6 ${isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'}`}>
          Share your experience at Brew Haven Café with fellow guests.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
              isDarkMode ? 'text-[#D5CEA3]' : 'text-[#1C1310]'
            }`}>
              Your Rating
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-125 transition-transform"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating
                        ? 'fill-[#D5CEA3] text-[#D5CEA3]'
                        : 'text-[#3C2A21]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
              isDarkMode ? 'text-[#D5CEA3]' : 'text-[#1C1310]'
            }`}>
              Your Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Clara Oswald"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#D5CEA3] ${
                isDarkMode ? 'bg-[#1A120B] border-[#3C2A21] text-[#E5E5CB] placeholder-[#D5CEA3]/50' : 'bg-[#FAF7F2] border-[#E8DEC8]'
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
              isDarkMode ? 'text-[#D5CEA3]' : 'text-[#1C1310]'
            }`}>
              Role / Occupation (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Architect"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#D5CEA3] ${
                isDarkMode ? 'bg-[#1A120B] border-[#3C2A21] text-[#E5E5CB] placeholder-[#D5CEA3]/50' : 'bg-[#FAF7F2] border-[#E8DEC8]'
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
              isDarkMode ? 'text-[#D5CEA3]' : 'text-[#1C1310]'
            }`}>
              Your Review *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Tell us what you liked about our coffee, croissants, or ambiance..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#D5CEA3] ${
                isDarkMode ? 'bg-[#1A120B] border-[#3C2A21] text-[#E5E5CB] placeholder-[#D5CEA3]/50' : 'bg-[#FAF7F2] border-[#E8DEC8]'
              }`}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D5CEA3] via-[#C67C4E] to-[#B8A880] text-[#1A120B] font-bold text-sm shadow-md hover:scale-[1.01] transition-all"
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
}
