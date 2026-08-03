import { useState, FormEvent } from 'react';
import { ReservationData } from '../types';
import { Calendar, Users, Clock, CheckCircle2, Sparkles, X } from 'lucide-react';

interface ReservationSectionProps {
  isDarkMode: boolean;
}

export default function ReservationSection({ isDarkMode }: ReservationSectionProps) {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    email: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '18:00',
    guests: 2,
    tableType: 'Indoor',
    specialRequests: '',
  });

  const [confirmation, setConfirmation] = useState<{
    id: string;
    data: ReservationData;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) return;

    const resId = 'BH-' + Math.floor(100000 + Math.random() * 900000);
    setConfirmation({
      id: resId,
      data: { ...formData },
    });
  };

  return (
    <section
      id="reservation"
      className={`py-20 md:py-28 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB]' : 'bg-[#F2ECE1]/50 text-[#1C1310]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#D5CEA3] mb-3">
              <Calendar className="w-4 h-4 text-[#D5CEA3]" />
              <span>Table Booking</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold font-serif-title tracking-tight leading-tight mb-6 text-[#E5E5CB]">
              Reserve Your <br />
              <span className="text-[#D5CEA3]">Cozy Spot</span>
            </h2>

            <p className={`text-base leading-relaxed mb-8 ${
              isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'
            }`}>
              Planning a coffee date, business meeting, or weekend brunch? Reserve a table in advance to ensure your preferred seating area.
            </p>

            {/* Quick Benefits */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#3C2A21] text-[#D5CEA3] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  <i className="fa-solid fa-chair text-xs text-[#D5CEA3]"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#E5E5CB]">Guaranteed Seating</h4>
                  <p className={`text-xs ${isDarkMode ? 'text-[#D5CEA3]/80' : 'text-[#5E4E46]/80'}`}>
                    Skip weekend queues with instant table hold.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#3C2A21] text-[#D5CEA3] flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4 text-[#D5CEA3]" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#E5E5CB]">Custom Requests</h4>
                  <p className={`text-xs ${isDarkMode ? 'text-[#D5CEA3]/80' : 'text-[#5E4E46]/80'}`}>
                    Patio outdoor, fireplace cozy nook, or high bar tables.
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Banner */}
            <div className={`p-5 rounded-2xl border ${
              isDarkMode ? 'bg-[#241812] border-[#3C2A21]' : 'bg-white border-[#E8DEC8]'
            }`}>
              <h4 className="font-bold text-sm font-serif-title text-[#D5CEA3] mb-2 flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#D5CEA3]" />
                <span>Reservation Hours</span>
              </h4>
              <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'}`}>
                Mon - Fri: 7:00 AM - 9:00 PM <br />
                Sat - Sun: 8:00 AM - 10:00 PM
              </p>
            </div>
          </div>

          {/* Right Reservation Form Column */}
          <div className="lg:col-span-7">
            <div className={`p-8 sm:p-10 rounded-3xl border shadow-2xl relative ${
              isDarkMode ? 'bg-[#241812] border-[#3C2A21] shadow-black/60' : 'bg-white border-[#E8DEC8]'
            }`}>
              <h3 className="text-2xl font-bold font-serif-title mb-6">Book a Table</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. eleanor@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    />
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Time *
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    >
                      <option value="08:00">08:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                      <option value="20:00">08:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Number of Guests */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Number of Guests *
                    </label>
                    <div className="flex items-center space-x-2">
                      <Users className="w-5 h-5 text-[#C67C4E]" />
                      <select
                        value={formData.guests}
                        onChange={(e) =>
                          setFormData({ ...formData, guests: parseInt(e.target.value, 10) })
                        }
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                          isDarkMode
                            ? 'bg-[#140E0C] border-[#382A24] text-white'
                            : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                        }`}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Table Preference */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Seating Preference
                    </label>
                    <select
                      value={formData.tableType}
                      onChange={(e) =>
                        setFormData({ ...formData, tableType: e.target.value as any })
                      }
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                        isDarkMode
                          ? 'bg-[#140E0C] border-[#382A24] text-white'
                          : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                      }`}
                    >
                      <option value="Indoor">Indoor Cozy Dining</option>
                      <option value="Patio Outdoor">Patio Outdoor Terrace</option>
                      <option value="Private Nook">Fireplace Nook</option>
                      <option value="Bar Counter">Bar Espresso Counter</option>
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Birthday occasion, high chair needed..."
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#C67C4E] ${
                      isDarkMode
                        ? 'bg-[#140E0C] border-[#382A24] text-white'
                        : 'bg-[#FAF7F2] border-[#E8DEC8] text-[#1C1310]'
                    }`}
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#C67C4E] to-[#A86339] text-white font-bold text-base shadow-xl shadow-[#C67C4E]/30 hover:shadow-2xl hover:scale-[1.01] active:scale-95 transition-all duration-200"
                >
                  Reserve Table Now
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`max-w-md w-full p-8 rounded-3xl border shadow-2xl relative text-center ${
            isDarkMode ? 'bg-[#201714] border-[#382A24] text-white' : 'bg-white border-[#E8DEC8] text-[#1C1310]'
          }`}>
            <button
              onClick={() => setConfirmation(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-stone-500/20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-bold font-serif-title mb-2">Table Reserved!</h3>
            <p className="text-xs text-[#C67C4E] font-semibold uppercase tracking-widest mb-6">
              Confirmation ID: {confirmation.id}
            </p>

            <div className={`p-4 rounded-2xl text-left space-y-2 text-xs mb-6 ${
              isDarkMode ? 'bg-[#140E0C]' : 'bg-[#FAF7F2]'
            }`}>
              <div className="flex justify-between">
                <span className="opacity-70">Guest Name:</span>
                <span className="font-bold">{confirmation.data.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Date & Time:</span>
                <span className="font-bold">{confirmation.data.date} at {confirmation.data.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Party Size:</span>
                <span className="font-bold">{confirmation.data.guests} Guests ({confirmation.data.tableType})</span>
              </div>
            </div>

            <p className="text-xs opacity-75 mb-6">
              We have sent a confirmation details SMS & email to <strong className="text-[#C67C4E]">{confirmation.data.email}</strong>.
            </p>

            <button
              onClick={() => setConfirmation(null)}
              className="w-full py-3 rounded-xl bg-[#C67C4E] text-white font-semibold text-sm shadow-md"
            >
              Done & Return
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
