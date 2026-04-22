import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Scissors, ChevronDown } from 'lucide-react';
import { useScrollPosition } from '../../hooks';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Branches', path: '/branches' },
  { name: 'Services', path: '/services' },
  { name: 'Our Team', path: '/staff' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollY = useScrollPosition();
  const location = useLocation();
  const isScrolled = scrollY > 50;

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-dark-950/95 backdrop-blur-xl shadow-2xl shadow-black/50 border-b border-gold-500/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <Scissors className="w-5 h-5 text-dark-900" />
            </div>
            <div>
              <span className="text-2xl font-bold font-[family-name:var(--font-family-heading)] text-gradient-gold">
                GlamourX
              </span>
              <span className="block text-[10px] tracking-[0.3em] text-dark-300 uppercase -mt-1">
                Premium Salon
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'text-gold-400 bg-gold-500/10'
                    : 'text-dark-200 hover:text-gold-400 hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/booking"
              className="hidden sm:inline-flex items-center px-6 py-2.5 rounded-xl text-sm font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transform hover:scale-105 transition-all duration-300"
            >
              Book Now
            </Link>
            <Link
              to="/login"
              className="hidden lg:inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium text-gold-400 border border-gold-500/30 hover:bg-gold-500/10 transition-all duration-300"
            >
              Admin
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-dark-200 hover:text-gold-400 hover:bg-white/5 transition-all"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-dark-900/98 backdrop-blur-xl border-t border-gold-500/10 px-4 py-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                location.pathname === link.path
                  ? 'text-gold-400 bg-gold-500/10'
                  : 'text-dark-200 hover:text-gold-400 hover:bg-white/5'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 space-y-2">
            <Link
              to="/booking"
              className="block w-full text-center px-6 py-3 rounded-xl text-sm font-semibold gradient-gold text-dark-900"
            >
              Book Now
            </Link>
            <Link
              to="/login"
              className="block w-full text-center px-4 py-3 rounded-xl text-sm font-medium text-gold-400 border border-gold-500/30"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
