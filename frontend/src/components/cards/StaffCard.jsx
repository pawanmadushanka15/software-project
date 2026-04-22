import { Star, MapPin, Award } from 'lucide-react';

const StaffCard = ({ member }) => {
  return (
    <div className="group bg-dark-800/50 rounded-2xl border border-dark-700/50 overflow-hidden hover-lift">
      {/* Image */}
      <div className="relative h-60 sm:h-64 overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent" />

        {/* Availability badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
              member.available
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}
          >
            {member.available ? 'Available' : 'Busy'}
          </span>
        </div>

        {/* Name overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="text-lg font-bold font-[family-name:var(--font-family-heading)] text-white mb-1">
            {member.name}
          </h3>
          <p className="text-gold-400 text-sm font-semibold">{member.role}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
            <span className="text-gold-400 font-semibold text-sm">{member.rating}</span>
          </div>
          <span className="text-dark-500">•</span>
          <span className="text-dark-300 text-sm">{member.experience}</span>
        </div>

        <p className="text-dark-300 text-sm mb-4 line-clamp-2 leading-relaxed">{member.bio}</p>

        <div className="space-y-2 pt-3 border-t border-dark-700/30">
          <div className="flex items-center gap-2 text-dark-400 text-sm">
            <Award className="w-4 h-4 text-gold-500" />
            <span>{member.specialization}</span>
          </div>

          <div className="flex items-center gap-2 text-dark-400 text-sm">
            <MapPin className="w-4 h-4 text-gold-500" />
            <span>{member.branchName}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffCard;
