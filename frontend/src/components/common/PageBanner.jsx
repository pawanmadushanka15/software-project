const PageBanner = ({ title, subtitle, backgroundImage }) => {
  return (
    <section className="relative h-[280px] sm:h-[340px] lg:h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80'}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/70 to-dark-950" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 animate-fade-in">
        {subtitle && (
          <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            {subtitle}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-family-heading)] text-white">
          {title}
        </h1>
        <div className="mt-6 w-20 h-1 gradient-gold mx-auto rounded-full" />
      </div>
    </section>
  );
};

export default PageBanner;
