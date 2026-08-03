import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

interface ContactSectionProps {
  isDarkMode: boolean;
}

export default function ContactSection({ isDarkMode }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className={`py-20 md:py-28 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB]' : 'bg-[#FAF7F2] text-[#1C1310]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#D5CEA3] mb-3">
            <MapPin className="w-4 h-4 text-[#D5CEA3]" />
            <span>Get in Touch</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-serif-title tracking-tight mb-4 text-[#E5E5CB]">
            Visit Us or <span className="text-[#D5CEA3]">Contact Us</span>
          </h2>
          <p className={`text-base sm:text-lg ${
            isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'
          }`}>
            We'd love to hear from you. Drop by for a cup or send us a message below.
          </p>
        </div>

        {/* Top Info Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Address */}
          <div className={`p-6 rounded-2xl border text-center ${
            isDarkMode ? 'bg-[#241812] border-[#3C2A21] shadow-lg shadow-black/40' : 'bg-white border-[#E8DEC8]'
          }`}>
            <div className="w-12 h-12 rounded-full bg-[#3C2A21] text-[#D5CEA3] flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-[#D5CEA3]" />
            </div>
            <h4 className="font-bold text-base font-serif-title mb-1 text-[#E5E5CB]">Location</h4>
            <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'}`}>
              142 Coffee Artisan Lane<br />Downtown Craft District, NY 10012
            </p>
          </div>

          {/* Phone */}
          <div className={`p-6 rounded-2xl border text-center ${
            isDarkMode ? 'bg-[#241812] border-[#3C2A21] shadow-lg shadow-black/40' : 'bg-white border-[#E8DEC8]'
          }`}>
            <div className="w-12 h-12 rounded-full bg-[#3C2A21] text-[#D5CEA3] flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-[#D5CEA3]" />
            </div>
            <h4 className="font-bold text-base font-serif-title mb-1 text-[#E5E5CB]">Phone</h4>
            <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'}`}>
              +1 (555) 234-5678<br />+1 (555) 876-5432
            </p>
          </div>

          {/* Email */}
          <div className={`p-6 rounded-2xl border text-center ${
            isDarkMode ? 'bg-[#241812] border-[#3C2A21] shadow-lg shadow-black/40' : 'bg-white border-[#E8DEC8]'
          }`}>
            <div className="w-12 h-12 rounded-full bg-[#3C2A21] text-[#D5CEA3] flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-[#D5CEA3]" />
            </div>
            <h4 className="font-bold text-base font-serif-title mb-1 text-[#E5E5CB]">Email</h4>
            <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'}`}>
              hello@brewhavencafe.com<br />events@brewhavencafe.com
            </p>
          </div>

          {/* Opening Hours */}
          <div className={`p-6 rounded-2xl border text-center ${
            isDarkMode ? 'bg-[#241812] border-[#3C2A21] shadow-lg shadow-black/40' : 'bg-white border-[#E8DEC8]'
          }`}>
            <div className="w-12 h-12 rounded-full bg-[#3C2A21] text-[#D5CEA3] flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-[#D5CEA3]" />
            </div>
            <h4 className="font-bold text-base font-serif-title mb-1 text-[#E5E5CB]">Hours</h4>
            <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'}`}>
              Mon - Fri: 7am - 9pm<br />Sat - Sun: 8am - 10pm
            </p>
          </div>
        </div>

        {/* Grid: Google Maps Embed & Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Map Embed Column */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#3C2A21] shadow-xl h-[450px] relative">
            <iframe
              title="Brew Haven Café Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617541249627!2d-73.98513068459397!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: isDarkMode ? 'invert(90%) hue-rotate(180deg)' : 'none' }}
              allowFullScreen={false}
              loading="lazy"
            ></iframe>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-6">
            <div className={`p-8 rounded-3xl border shadow-xl ${
              isDarkMode ? 'bg-[#241812] border-[#3C2A21]' : 'bg-white border-[#E8DEC8]'
            }`}>
              <h3 className="text-2xl font-bold font-serif-title mb-6">Send Us a Message</h3>

              {submitted ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold font-serif-title">Message Sent!</h4>
                  <p className="text-xs text-stone-400">
                    Thank you for reaching out to Brew Haven Café. We'll reply within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Private Party Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#C67C4E] hover:bg-[#A86339] text-white font-bold text-sm shadow-lg shadow-[#C67C4E]/25 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
