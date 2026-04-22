import { Sparkles } from 'lucide-react';

const SectionTitle = ({ subtitle, title, description, center = true, light = false }) => {
  return (
    <div className={`mb-10 md:mb-12 ${center ? 'text-center' : ''}`}>
      {subtitle && (
        <div className={`flex items-center gap-2 mb-3 ${center ? 'justify-center' : ''}`}>
          <Sparkles className="w-4 h-4 text-gold-400" />
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase">
            {subtitle}
          </span>
          <Sparkles className="w-4 h-4 text-gold-400" />
        </div>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-family-heading)] mb-4 ${
          light ? 'text-dark-900' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-base sm:text-lg leading-relaxed ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-dark-500' : 'text-dark-300'}`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
