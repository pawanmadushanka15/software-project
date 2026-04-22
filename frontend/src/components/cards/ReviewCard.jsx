import { Star, Quote } from 'lucide-react';

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 p-5 sm:p-6 hover-lift relative">
      {/* Quote icon */}
      <Quote className="absolute top-4 right-4 w-8 h-8 text-gold-500/10" />

      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <img
          src={review.avatar}
          alt={review.customerName}
          className="w-11 h-11 rounded-full object-cover border-2 border-gold-500/30"
        />
        <div>
          <h4 className="text-white font-semibold text-sm">{review.customerName}</h4>
          <p className="text-dark-400 text-xs mt-0.5">{review.service}</p>
        </div>
      </div>

      {/* Stars */}
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < review.rating
                ? 'text-gold-400 fill-gold-400'
                : 'text-dark-600'
            }`}
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-dark-300 text-sm leading-relaxed mb-4">{review.comment}</p>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-dark-500 pt-3 border-t border-dark-700/30">
        <span>{review.branchName}</span>
        <span>{new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>
    </div>
  );
};

export default ReviewCard;
