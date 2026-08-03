import { useState, FormEvent } from 'react';
import { Mail, Check } from 'lucide-react';

interface FooterProps {
  isDarkMode: boolean;
  onOpenReservation: () => void;
}

export default function Footer({ isDarkMode, onOpenReservation }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <footer
      className={`pt-16 pb-8 border-t transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#120C07] border-[#3C2A21] text-[#E5E5CB]'
          : 'bg-[#1C1310] border-black/20 text-[#FAF7F2]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#3C2A21]/60">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D5CEA3] via-[#C67C4E] to-[#3C2A21] flex items-center justify-center text-[#1A120B] shadow-md font-bold">
                <i className="fa-solid fa-mug-hot text-xl text-[#1A120B]"></i>
              </div>
              <span className="text-2xl font-bold font-serif-title tracking-tight text-[#E5E5CB]">
                Brew Haven <span className="text-[#D5CEA3]">Café</span>
              </span>
            </a>

            <p className="text-xs sm:text-sm text-[#D5CEA3]/90 leading-relaxed mb-6 max-w-sm">
              Artisanal single-origin coffee, handcrafted espresso beverages, and French morning pastries served in a warm, cozy sanctuary.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3">
              {[
                { icon: 'fa-facebook-f', href: '#', label: 'Facebook' },
                { icon: 'fa-instagram', href: '#', label: 'Instagram' },
                { icon: 'fa-x-twitter', href: '#', label: 'Twitter' },
                { icon: 'fa-tiktok', href: '#', label: 'TikTok' },
                { icon: 'fa-yelp', href: '#', label: 'Yelp' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-[#241812] border border-[#3C2A21] text-[#D5CEA3] hover:text-[#1A120B] hover:bg-[#D5CEA3] flex items-center justify-center text-xs hover:scale-110 transition-all duration-200 shadow-sm font-bold"
                >
                  <i className={`fa-brands ${social.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold font-serif-title uppercase tracking-wider text-[#D5CEA3] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D5CEA3]/90">
              <li>
                <a href="#home" className="hover:text-[#E5E5CB] transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E5E5CB] transition-colors">About Us</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#E5E5CB] transition-colors">Our Menu</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#E5E5CB] transition-colors">Photo Gallery</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#E5E5CB] transition-colors">Testimonials</a>
              </li>
              <li>
                <button onClick={onOpenReservation} className="hover:text-[#E5E5CB] transition-colors">
                  Reserve a Table
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Opening Hours */}
          <div>
            <h4 className="text-sm font-bold font-serif-title uppercase tracking-wider text-[#D5CEA3] mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-2 text-xs text-[#D5CEA3]/90">
              <li className="flex justify-between border-b border-[#3C2A21]/40 pb-1">
                <span>Monday - Friday</span>
                <span className="font-semibold text-[#E5E5CB]">7am - 9pm</span>
              </li>
              <li className="flex justify-between border-b border-[#3C2A21]/40 pb-1">
                <span>Saturday</span>
                <span className="font-semibold text-[#E5E5CB]">8am - 10pm</span>
              </li>
              <li className="flex justify-between border-b border-[#3C2A21]/40 pb-1">
                <span>Sunday</span>
                <span className="font-semibold text-[#E5E5CB]">8am - 10pm</span>
              </li>
              <li className="pt-2 text-[11px] text-[#D5CEA3]">
                * Breakfast menu served until 11:30 AM
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-sm font-bold font-serif-title uppercase tracking-wider text-[#D5CEA3] mb-4">
              Join Our Haven Club
            </h4>
            <p className="text-xs text-[#D5CEA3]/90 mb-3 leading-relaxed">
              Subscribe for secret menu previews & get <strong className="text-[#E5E5CB]">10% off</strong> your first order!
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Subscribed! Check your inbox for code BREW10.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-2">
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-[#D5CEA3]" />
                  <input
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#1A120B] border border-[#3C2A21] text-[#E5E5CB] placeholder-[#D5CEA3]/50 text-xs focus:outline-none focus:border-[#D5CEA3]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D5CEA3] to-[#C67C4E] text-[#1A120B] font-bold text-xs transition-colors shadow-md"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>© {new Date().getFullYear()} Brew Haven Café. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
