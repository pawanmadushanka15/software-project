import { Link } from 'react-router-dom';
import { Clock, DollarSign, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../utils';

const ServiceCard = ({ service }) => {
  return (
    <div className="group bg-dark-800/50 rounded-2xl border border-dark-700/50 overflow-hidden hover-lift">
      {/* Image */}
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent" />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-gold-500/20 text-gold-400 border border-gold-500/30 backdrop-blur-sm">
            {service.category}
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="text-2xl font-bold text-gold-400 font-[family-name:var(--font-family-heading)]">
            {formatCurrency(service.price)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-bold font-[family-name:var(--font-family-heading)] text-white mb-2 group-hover:text-gold-400 transition-colors duration-300">
          {service.name}
        </h3>
        <p className="text-dark-300 text-sm mb-4 line-clamp-2 leading-relaxed">{service.description}</p>

        <div className="flex items-center justify-between pt-4 border-t border-dark-700/30">
          <div className="flex items-center gap-2 text-dark-400 text-sm">
            <Clock className="w-4 h-4 text-gold-500" />
            <span>{service.duration}</span>
          </div>
          <Link
            to="/booking"
            className="flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300 transition-colors duration-300"
          >
            Book Now
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
