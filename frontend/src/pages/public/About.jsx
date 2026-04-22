import { Award, Target, Heart, Gem, Users, Star, CheckCircle } from 'lucide-react';
import PageBanner from '../../components/common/PageBanner';
import SectionTitle from '../../components/common/SectionTitle';
import CTASection from '../../components/common/CTASection';
import { staff } from '../../data';

const About = () => {
  return (
    <div>
      <PageBanner
        title="About GlamourX"
        subtitle="Our Story"
        backgroundImage="https://images.unsplash.com/photo-1633681122956-4aaf33a41e42?w=1200&q=80"
      />

      {/* Story Section */}
      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <SectionTitle
                subtitle="Our Story"
                title="A Legacy of Beauty & Excellence"
                center={false}
              />
              <div className="space-y-4 text-dark-300 leading-relaxed">
                <p>
                  Founded in 2015, GlamourX was born from a simple yet powerful vision — to bring 
                  world-class beauty experiences to Sri Lanka. What started as a single salon in Colombo 
                  has blossomed into a prestigious chain of three premium branches.
                </p>
                <p>
                  Our founder, inspired by leading salons across Paris, London, and New York, 
                  envisioned a space where luxury meets expertise. Every detail, from our handpicked 
                  products to our meticulously designed interiors, reflects our commitment to excellence.
                </p>
                <p>
                  Today, GlamourX stands as a beacon of premium beauty care, trusted by over 12,000 
                  clients and recognized with multiple industry awards. Our team of 50+ internationally 
                  trained specialists continues to push boundaries in beauty and styling.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=600&q=80"
                alt="About GlamourX"
                className="w-full h-[400px] lg:h-[460px] object-cover rounded-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-dark-800 border border-gold-500/20 rounded-2xl p-5 shadow-2xl hidden sm:block">
                <p className="text-gold-400 text-3xl font-bold font-[family-name:var(--font-family-heading)]">11+</p>
                <p className="text-dark-400 text-sm mt-1">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-dark-900/50">
        <div className="content-container">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-6 lg:p-8 hover-lift">
              <div className="w-12 h-12 rounded-2xl gradient-gold flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-dark-900" />
              </div>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-family-heading)] text-white mb-3">
                Our Mission
              </h3>
              <p className="text-dark-300 leading-relaxed">
                To deliver exceptional beauty experiences that empower our clients to look and feel 
                their absolute best. We strive to be the gold standard in salon services, combining 
                innovation with tradition to create transformative beauty moments.
              </p>
            </div>
            <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-6 lg:p-8 hover-lift">
              <div className="w-12 h-12 rounded-2xl gradient-gold flex items-center justify-center mb-5">
                <Star className="w-6 h-6 text-dark-900" />
              </div>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-family-heading)] text-white mb-3">
                Our Vision
              </h3>
              <p className="text-dark-300 leading-relaxed">
                To become South Asia's most celebrated salon brand, expanding our reach while 
                maintaining the intimate, personalized service that defines GlamourX. We envision a 
                future where premium beauty care is accessible to all who seek it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <SectionTitle
            subtitle="Our Values"
            title="What We Stand For"
            description="Our core values guide every interaction, every treatment, and every decision we make."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                icon: Gem,
                title: 'Excellence',
                desc: 'We pursue perfection in every cut, every color, and every treatment we deliver.',
              },
              {
                icon: Heart,
                title: 'Passion',
                desc: 'Our love for beauty drives us to stay at the forefront of trends and techniques.',
              },
              {
                icon: Users,
                title: 'Community',
                desc: 'We build lasting relationships with our clients, treating each one as family.',
              },
              {
                icon: Award,
                title: 'Innovation',
                desc: 'We continuously evolve, bringing the latest global techniques to your doorstep.',
              },
            ].map((value, i) => (
              <div key={i} className="text-center p-5 lg:p-6 rounded-2xl bg-dark-800/30 border border-dark-700/50 hover:border-gold-500/30 hover-lift group">
                <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="w-6 h-6 text-gold-400" />
                </div>
                <h4 className="text-white font-semibold text-lg mb-2 font-[family-name:var(--font-family-heading)]">
                  {value.title}
                </h4>
                <p className="text-dark-400 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-dark-900/50">
        <div className="content-container">
          <SectionTitle
            subtitle="Our Team"
            title="Meet The Experts"
            description="Our talented team of stylists, therapists, and beauty professionals are the heart of GlamourX."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {staff.slice(0, 5).map((member) => (
              <div key={member.id} className="text-center group">
                <div className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border-2 border-dark-700/50 group-hover:border-gold-500/50 transition-colors">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h4 className="text-white font-semibold text-sm">{member.name}</h4>
                <p className="text-gold-400 text-xs mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default About;
