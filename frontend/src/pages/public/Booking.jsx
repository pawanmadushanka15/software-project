import { useState } from 'react';
import { Calendar, Clock, User, Phone, FileText, Scissors, MapPin, CheckCircle } from 'lucide-react';
import PageBanner from '../../components/common/PageBanner';
import { branches, services, staff, timeSlots } from '../../data';
import { formatCurrency } from '../../utils';

const Booking = () => {
  const [formData, setFormData] = useState({
    branch: '',
    service: '',
    date: '',
    time: '',
    staff: '',
    name: '',
    phone: '',
    notes: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectedBranch = branches.find((b) => b.id === Number(formData.branch));
  const selectedService = services.find((s) => s.id === Number(formData.service));
  const availableServices = formData.branch
    ? services.filter((s) => s.branchIds.includes(Number(formData.branch)))
    : [];
  const availableStaff = formData.branch
    ? staff.filter((s) => s.branchId === Number(formData.branch) && s.available)
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Booking submitted! (Demo - no backend connected)');
  };

  return (
    <div>
      <PageBanner
        title="Book Appointment"
        subtitle="Reserve Your Spot"
        backgroundImage="https://images.unsplash.com/photo-1559599101-f09722fb4948?w=1200&q=80"
      />

      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Branch & Service */}
                <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 lg:p-8">
                  <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)] mb-5 flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gold-400" />
                    Select Branch & Service
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">Branch *</label>
                      <select
                        name="branch"
                        value={formData.branch}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select a branch</option>
                        {branches.map((b) => (
                          <option key={b.id} value={b.id}>{b.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">Service *</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select a service</option>
                        {availableServices.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} - {formatCurrency(s.price)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Date & Time */}
                <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 lg:p-8">
                  <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)] mb-5 flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-gold-400" />
                    Date & Time
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">Date *</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">Time *</label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Staff Preference */}
                <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 lg:p-8">
                  <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)] mb-5 flex items-center gap-3">
                    <Scissors className="w-5 h-5 text-gold-400" />
                    Preferred Staff
                  </h3>
                  <select
                    name="staff"
                    value={formData.staff}
                    onChange={handleChange}
                    className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">No preference</option>
                    {availableStaff.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} - {s.role}</option>
                    ))}
                  </select>
                </div>

                {/* Customer Info */}
                <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 lg:p-8">
                  <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)] mb-5 flex items-center gap-3">
                    <User className="w-5 h-5 text-gold-400" />
                    Your Details
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                        className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+94 XX XXX XXXX"
                        className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
                      />
                    </div>
                  </div>
                  <div className="mt-5">
                    <label className="block text-sm font-medium text-dark-300 mb-2">Additional Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Any special requests or notes..."
                      className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500 resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-semibold gradient-gold text-dark-900 hover:shadow-2xl hover:shadow-gold-500/25 transform hover:scale-[1.02] transition-all duration-300 text-lg"
                >
                  Confirm Booking
                </button>
              </form>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)] mb-5">
                  Booking Summary
                </h3>

                <div className="space-y-4">
                  {[
                    { label: 'Branch', value: selectedBranch?.name || 'Not selected', icon: MapPin },
                    { label: 'Service', value: selectedService?.name || 'Not selected', icon: Scissors },
                    { label: 'Date', value: formData.date || 'Not selected', icon: Calendar },
                    { label: 'Time', value: formData.time || 'Not selected', icon: Clock },
                    { label: 'Customer', value: formData.name || 'Not provided', icon: User },
                    { label: 'Phone', value: formData.phone || 'Not provided', icon: Phone },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 pb-4 border-b border-dark-700/30 last:border-0 last:pb-0">
                      <item.icon className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-dark-400 text-xs mb-0.5">{item.label}</p>
                        <p className="text-dark-200 text-sm font-medium">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedService && (
                  <div className="mt-5 pt-5 border-t border-dark-700/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-dark-400 text-sm">Duration</span>
                      <span className="text-dark-200 text-sm">{selectedService.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-dark-400 text-sm">Price</span>
                      <span className="text-gold-400 text-xl font-bold font-[family-name:var(--font-family-heading)]">
                        {formatCurrency(selectedService.price)}
                      </span>
                    </div>
                  </div>
                )}

                {formData.notes && (
                  <div className="mt-4 p-3 bg-dark-900/50 rounded-xl">
                    <p className="text-dark-400 text-xs mb-1">Notes</p>
                    <p className="text-dark-300 text-sm">{formData.notes}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
