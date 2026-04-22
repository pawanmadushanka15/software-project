import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Star, Wifi, Car, Coffee, Crown, ArrowRight, Eye } from 'lucide-react';
import ServiceCard from '../../components/cards/ServiceCard';
import StaffCard from '../../components/cards/StaffCard';
import CTASection from '../../components/common/CTASection';
import SectionTitle from '../../components/common/SectionTitle';
import { branches, services, staff } from '../../data';

const featureIcons = {
  'Parking Available': Car,
  'WiFi': Wifi,
  'Refreshments': Coffee,
  'VIP Lounge': Crown,
  'Garden View': Eye,
  'Ocean View': Eye,
};

const BranchDetails = () => {
  const { slug } = useParams();
  const branch = branches.find((b) => b.slug === slug) || branches[0];
  const branchServices = services.filter((s) => s.branchIds.includes(branch.id));
  const branchStaff = staff.filter((s) => s.branchId === branch.id);

  return (
    <div>
      {/* Banner */}
      <section className="relative h-[300px] sm:h-[380px] lg:h-[440px] overflow-hidden">
        <img
          src={branch.banner}
          alt={branch.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="content-container">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-5 h-5 text-gold-400 fill-gold-400" />
              <span className="text-gold-400 font-semibold">{branch.rating}</span>
              <span className="text-dark-300 text-sm">({branch.reviewCount} reviews)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-family-heading)] text-white mb-3">
              {branch.name}
            </h1>
            <p className="text-dark-300 text-lg max-w-2xl">{branch.description}</p>
          </div>
        </div>
      </section>

      {/* Branch Info */}
      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 hover-lift">
                <MapPin className="w-7 h-7 text-gold-400 mb-4" />
                <h3 className="text-white font-semibold mb-2">Address</h3>
                <p className="text-dark-300 text-sm">{branch.address}</p>
              </div>
              <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 hover-lift">
                <Phone className="w-7 h-7 text-gold-400 mb-4" />
                <h3 className="text-white font-semibold mb-2">Phone</h3>
                <p className="text-dark-300 text-sm">{branch.phone}</p>
              </div>
              <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 hover-lift">
                <Mail className="w-7 h-7 text-gold-400 mb-4" />
                <h3 className="text-white font-semibold mb-2">Email</h3>
                <p className="text-dark-300 text-sm">{branch.email}</p>
              </div>
              <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 hover-lift">
                <Clock className="w-7 h-7 text-gold-400 mb-4" />
                <h3 className="text-white font-semibold mb-2">Opening Hours</h3>
                <div className="text-dark-300 text-sm space-y-1">
                  <p>Mon-Fri: {branch.openingHours.weekdays}</p>
                  <p>Saturday: {branch.openingHours.saturday}</p>
                  <p>Sunday: {branch.openingHours.sunday}</p>
                </div>
              </div>
            </div>

            {/* Features & Book */}
            <div className="space-y-5">
              <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6">
                <h3 className="text-white font-semibold mb-4 font-[family-name:var(--font-family-heading)] text-lg">
                  Branch Features
                </h3>
                <div className="space-y-3">
                  {branch.features.map((feature, i) => {
                    const Icon = featureIcons[feature] || Star;
                    return (
                      <div key={i} className="flex items-center gap-3 text-dark-300">
                        <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-gold-400" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <Link
                to="/booking"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold gradient-gold text-dark-900 hover:shadow-2xl hover:shadow-gold-500/25 transform hover:scale-105 transition-all duration-300"
              >
                Book at {branch.name.split(' ')[1]}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-4 md:py-6 bg-dark-950">
        <div className="content-container">
          <div className="relative h-[240px] rounded-2xl overflow-hidden bg-dark-800 border border-dark-700/50 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-gold-500/30 mx-auto mb-2" />
              <p className="text-dark-400 text-sm">Interactive Map Coming Soon</p>
              <p className="text-dark-500 text-xs mt-1">{branch.address}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-dark-900/50">
        <div className="content-container">
          <SectionTitle
            subtitle="Available Services"
            title={`Services at ${branch.name.split(' ')[1]}`}
            description="Explore our range of premium beauty treatments available at this branch."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {branchServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <SectionTitle
            subtitle="Our Team"
            title={`Meet the ${branch.name.split(' ')[1]} Team`}
            description="Our expert stylists and therapists are ready to make you look and feel your best."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {branchStaff.map((member) => (
              <StaffCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default BranchDetails;
