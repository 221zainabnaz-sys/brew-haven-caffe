import { GalleryItem } from '../types';
import { X } from 'lucide-react';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export default function LightboxModal({ item, onClose }: LightboxModalProps) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#1A120B] rounded-3xl overflow-hidden shadow-2xl border border-[#3C2A21]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#1A120B]/80 text-[#E5E5CB] hover:bg-[#D5CEA3] hover:text-[#1A120B] flex items-center justify-center transition-colors border border-[#3C2A21]"
        >
          <X className="w-5 h-5" />
        </button>

        <img
          src={item.image}
          alt={item.title}
          className="w-full h-[60vh] object-cover"
        />

        <div className="p-6 text-[#E5E5CB] bg-[#1A120B]">
          <h3 className="text-2xl font-bold font-serif-title mb-2 text-[#D5CEA3]">{item.title}</h3>
          <p className="text-sm text-[#D5CEA3]/90 leading-relaxed">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
