import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Shield, Heart, Sparkles, Clock, Users, MapPin } from 'lucide-react';
import SectionTitle from '../../components/common/SectionTitle';
import BranchCard from '../../components/cards/BranchCard';
import ServiceCard from '../../components/cards/ServiceCard';
import ReviewCard from '../../components/cards/ReviewCard';
import CTASection from '../../components/common/CTASection';
import { branches, services, reviews } from '../../data';

const Home = () => {
  const featuredServices = services.slice(0, 6);
  const featuredReviews = reviews.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1400&q=80"
            alt="Luxury Salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-950/95 via-dark-950/80 to-dark-950/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-dark-950/30" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

        {/* Content */}
        <div className="relative z-10 content-container py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6 animate-fade-in">
              <Sparkles className="w-5 h-5 text-gold-400" />
              <span className="text-gold-400 text-sm font-semibold tracking-[0.3em] uppercase">
                Welcome to GlamourX
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-family-heading)] text-white leading-tight mb-6 animate-slide-up">
              Where Beauty
              <br />
              Meets{' '}
              <span className="text-gradient-gold">Luxury</span>
            </h1>

            <p className="text-lg sm:text-xl text-dark-300 mb-10 max-w-xl leading-relaxed animate-slide-up">
              Experience premium beauty care across our three exclusive branches. 
              Expert stylists, luxurious treatments, and an ambiance that 
              redefines elegance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold gradient-gold text-dark-900 hover:shadow-2xl hover:shadow-gold-500/25 transform hover:scale-105 transition-all duration-300"
              >
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-gold-400 border border-gold-500/30 hover:bg-gold-500/10 transition-all duration-300"
              >
                Explore Services
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-dark-700/50 animate-slide-up">
              {[
                { value: '3', label: 'Premium Branches' },
                { value: '50+', label: 'Expert Staff' },
                { value: '12K+', label: 'Happy Clients' },
                { value: '4.8', label: 'Average Rating' },
              ].map((stat, i) => (
                <div key={i} className="text-center sm:text-left">
                  <p className="text-2xl sm:text-3xl font-bold text-gradient-gold font-[family-name:var(--font-family-heading)]">
                    {stat.value}
                  </p>
                  <p className="text-dark-400 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />
        <div className="relative z-10 content-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <SectionTitle
                subtitle="About GlamourX"
                title="Redefining Beauty Standards Since 2015"
                description="Born from a passion for excellence, GlamourX has grown into Sri Lanka's most sought-after salon chain, delivering world-class beauty experiences across three premium locations."
                center={false}
              />
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Award, title: 'Award Winning', desc: 'Best Salon Chain 2025' },
                  { icon: Users, title: 'Expert Team', desc: '50+ certified stylists' },
                  { icon: Shield, title: 'Premium Products', desc: 'Top global brands only' },
                  { icon: Heart, title: 'Client Love', desc: '12,000+ happy customers' },
                ].map((item, i) => (
                  <div key={i} className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-4 hover-lift">
                    <item.icon className="w-7 h-7 text-gold-400 mb-2" />
                    <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
                    <p className="text-dark-400 text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80"
                  alt="Salon Interior"
                  className="w-full h-[400px] lg:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 bg-dark-800 border border-gold-500/20 rounded-2xl p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl gradient-gold flex items-center justify-center">
                    <Star className="w-5 h-5 text-dark-900" />
                  </div>
                  <div>
                    <p className="text-gold-400 text-2xl font-bold font-[family-name:var(--font-family-heading)]">4.8</p>
                    <p className="text-dark-400 text-xs">Customer Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Cards */}
      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <SectionTitle
            subtitle="Our Locations"
            title="Visit Our Premium Branches"
            description="Discover our three exquisitely designed salons, each offering a unique luxury experience."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {branches.map((branch) => (
              <BranchCard key={branch.id} branch={branch} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section-padding bg-dark-900/50">
        <div className="content-container">
          <SectionTitle
            subtitle="Our Services"
            title="Premium Beauty Treatments"
            description="From hair styling to spa treatments, we offer a comprehensive range of luxury beauty services."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="text-center mt-10 md:mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-gold-400 border border-gold-500/30 hover:bg-gold-500/10 transition-all duration-300"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <SectionTitle
            subtitle="Why GlamourX"
            title="The GlamourX Difference"
            description="We don't just style — we create experiences that leave you feeling extraordinary."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                icon: Award,
                title: 'Expert Stylists',
                desc: 'Internationally trained professionals with years of experience in luxury beauty.',
              },
              {
                icon: Shield,
                title: 'Premium Products',
                desc: 'We exclusively use top-tier products from global brands for the best results.',
              },
              {
                icon: Clock,
                title: 'Flexible Scheduling',
                desc: 'Book appointments at your convenience with our easy online booking system.',
              },
              {
                icon: Heart,
                title: 'Personalized Care',
                desc: 'Every treatment is customized to your unique needs and preferences.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group text-center p-6 lg:p-8 rounded-2xl bg-dark-800/30 border border-dark-700/50 hover:border-gold-500/30 hover-lift"
              >
                <div className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center mx-auto mb-4 transform group-hover:rotate-6 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-dark-900" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2 font-[family-name:var(--font-family-heading)]">
                  {item.title}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-dark-900/50">
        <div className="content-container">
          <SectionTitle
            subtitle="Testimonials"
            title="What Our Clients Say"
            description="Don't just take our word for it — hear from our valued clients."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Home;
