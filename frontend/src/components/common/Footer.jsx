import { Link } from 'react-router-dom';
import { Scissors, MapPin, Phone, Mail, Clock, Globe, Share2, MessageSquareShare } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-950 border-t border-dark-700/50">
      {/* Main Footer */}
      <div className="section-padding">
        <div className="content-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-dark-900" />
                </div>
                <div>
                  <span className="text-2xl font-bold font-[family-name:var(--font-family-heading)] text-gradient-gold">
                    GlamourX
                  </span>
                  <span className="block text-[10px] tracking-[0.3em] text-dark-400 uppercase -mt-1">
                    Premium Salon
                  </span>
                </div>
              </Link>
              <p className="text-dark-300 text-sm leading-relaxed mb-6">
                Experience luxury beauty care across our three premium branches. 
                Where elegance meets expertise.
              </p>
              <div className="flex gap-3">
                {[Globe, Share2, MessageSquareShare].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-xl bg-dark-800 border border-dark-700/50 flex items-center justify-center text-dark-400 hover:text-gold-400 hover:border-gold-500/30 hover:bg-gold-500/10 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-[family-name:var(--font-family-heading)] text-gold-400 text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Our Services', path: '/services' },
                  { name: 'Our Team', path: '/staff' },
                  { name: 'Book Appointment', path: '/booking' },
                  { name: 'About Us', path: '/about' },
                  { name: 'Contact Us', path: '/contact' },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-dark-300 hover:text-gold-400 text-sm transition-colors duration-300 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-gold-500/50" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-[family-name:var(--font-family-heading)] text-gold-400 text-lg mb-6">Our Services</h4>
              <ul className="space-y-3">
                {['Hair Styling', 'Skin Care', 'Bridal Makeup', 'Nail Art', 'Spa & Massage', 'Men\'s Grooming'].map(
                  (service, i) => (
                    <li key={i}>
                      <Link
                        to="/services"
                        className="text-dark-300 hover:text-gold-400 text-sm transition-colors duration-300 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-gold-500/50" />
                        {service}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-[family-name:var(--font-family-heading)] text-gold-400 text-lg mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                  <span className="text-dark-300 text-sm">42 Galle Road, Colombo 03</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                  <span className="text-dark-300 text-sm">+94 11 234 5678</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                  <span className="text-dark-300 text-sm">info@glamourx.lk</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                  <div className="text-dark-300 text-sm space-y-1">
                    <p>Mon - Fri: 9:00 AM - 8:00 PM</p>
                    <p>Sat: 9:00 AM - 9:00 PM</p>
                    <p>Sun: 10:00 AM - 6:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-800">
        <div className="content-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-400 text-sm">
            © {new Date().getFullYear()} GlamourX Salon. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-dark-400 hover:text-gold-400 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-dark-400 hover:text-gold-400 text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
