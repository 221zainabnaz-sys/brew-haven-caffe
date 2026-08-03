import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Scroll to Top"
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#C67C4E] hover:bg-[#A86339] text-white shadow-xl shadow-[#C67C4E]/40 border-2 border-white/20 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
    >
      <ChevronUp className="w-6 h-6" />
    </button>
  );
}
