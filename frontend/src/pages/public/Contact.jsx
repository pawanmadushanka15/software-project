import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import PageBanner from '../../components/common/PageBanner';
import SectionTitle from '../../components/common/SectionTitle';
import { branches } from '../../data';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! (Demo - no backend connected)');
  };

  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="Get in Touch"
        backgroundImage="https://images.unsplash.com/photo-1633681122956-4aaf33a41e42?w=1200&q=80"
      />

      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Contact Form */}
            <div>
              <SectionTitle
                subtitle="Send a Message"
                title="We'd Love to Hear From You"
                description="Have a question or want to book a consultation? Fill out the form and we'll get back to you promptly."
                center={false}
              />
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full bg-dark-800/50 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full bg-dark-800/50 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+94 XX XXX XXXX"
                      className="w-full bg-dark-800/50 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-dark-800/50 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="booking">Booking Question</option>
                      <option value="feedback">Feedback</option>
                      <option value="partnership">Partnership</option>
                      <option value="careers">Careers</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full bg-dark-800/50 border border-dark-700/50 rounded-xl px-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transform hover:scale-105 transition-all duration-300"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <SectionTitle
                subtitle="Branch Contacts"
                title="Find Your Nearest Branch"
                center={false}
              />
              {branches.map((branch) => (
                <div
                  key={branch.id}
                  className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 hover-lift"
                >
                  <h4 className="text-lg font-semibold text-gold-400 font-[family-name:var(--font-family-heading)] mb-4">
                    {branch.name}
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 text-dark-300 text-sm">
                      <MapPin className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-start gap-3 text-dark-300 text-sm">
                      <Phone className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                      <span>{branch.phone}</span>
                    </div>
                    <div className="flex items-start gap-3 text-dark-300 text-sm">
                      <Mail className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                      <span>{branch.email}</span>
                    </div>
                    <div className="flex items-start gap-3 text-dark-300 text-sm">
                      <Clock className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                      <div>
                        <p>Mon-Fri: {branch.openingHours.weekdays}</p>
                        <p>Sat: {branch.openingHours.saturday}</p>
                        <p>Sun: {branch.openingHours.sunday}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Map Placeholder */}
              <div className="h-[240px] rounded-2xl overflow-hidden bg-dark-800 border border-dark-700/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-gold-500/30 mx-auto mb-2" />
                  <p className="text-dark-400 text-sm">Interactive Map Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
