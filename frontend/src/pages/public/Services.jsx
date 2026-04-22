import { useState } from 'react';
import PageBanner from '../../components/common/PageBanner';
import ServiceCard from '../../components/cards/ServiceCard';
import CTASection from '../../components/common/CTASection';
import { services, serviceCategories } from '../../data';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <div>
      <PageBanner
        title="Our Services"
        subtitle="Beauty Treatments"
        backgroundImage="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=80"
      />

      <section className="section-padding bg-dark-950">
        <div className="content-container">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 md:mb-12">
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'gradient-gold text-dark-900 shadow-lg shadow-gold-500/20'
                    : 'bg-dark-800/50 text-dark-300 border border-dark-700/50 hover:text-gold-400 hover:border-gold-500/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-dark-400 text-lg">No services found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Services;
