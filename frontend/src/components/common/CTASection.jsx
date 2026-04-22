import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-gold opacity-95" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80')] bg-cover bg-center opacity-10" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="relative z-10 content-container text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-dark-900/70" />
            <span className="text-dark-900/70 text-sm font-semibold tracking-widest uppercase">
              Ready for a Transformation?
            </span>
            <Sparkles className="w-5 h-5 text-dark-900/70" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900 mb-6">
            Book Your Premium Experience Today
          </h2>
          <p className="text-dark-800/80 text-lg mb-10 max-w-2xl mx-auto">
            Don&apos;t wait to look and feel your best. Our expert stylists are ready to
            give you the luxury treatment you deserve.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-dark-900 text-gold-400 font-semibold hover:bg-dark-800 transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              Book Appointment
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-transparent border-2 border-dark-900/30 text-dark-900 font-semibold hover:bg-dark-900/10 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
