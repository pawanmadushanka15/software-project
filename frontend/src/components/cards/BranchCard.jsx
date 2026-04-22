import { Link } from 'react-router-dom';
import { MapPin, Phone, Star, Clock, ArrowRight } from 'lucide-react';

const BranchCard = ({ branch }) => {
  return (
    <div className="group bg-dark-800/50 rounded-2xl border border-dark-700/50 overflow-hidden hover-lift">
      {/* Image */}
      <div className="relative h-52 sm:h-56 overflow-hidden">
        <img
          src={branch.image}
          alt={branch.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent" />
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-900/80 backdrop-blur-sm border border-gold-500/20">
          <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
          <span className="text-gold-400 text-sm font-semibold">{branch.rating}</span>
          <span className="text-dark-300 text-xs">({branch.reviewCount})</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-bold font-[family-name:var(--font-family-heading)] text-white mb-2 group-hover:text-gold-400 transition-colors duration-300">
          {branch.name}
        </h3>
        <p className="text-dark-300 text-sm mb-4 line-clamp-2 leading-relaxed">{branch.description}</p>

        <div className="space-y-2.5 mb-5">
          <div className="flex items-center gap-2.5 text-dark-300 text-sm">
            <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
            <span>{branch.address}</span>
          </div>
          <div className="flex items-center gap-2.5 text-dark-300 text-sm">
            <Phone className="w-4 h-4 text-gold-500 shrink-0" />
            <span>{branch.phone}</span>
          </div>
          <div className="flex items-center gap-2.5 text-dark-300 text-sm">
            <Clock className="w-4 h-4 text-gold-500 shrink-0" />
            <span>{branch.openingHours.weekdays}</span>
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-dark-700/30">
          <Link
            to={`/branches/${branch.slug}`}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transition-all duration-300"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/booking"
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-gold-400 border border-gold-500/30 hover:bg-gold-500/10 transition-all duration-300"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BranchCard;
