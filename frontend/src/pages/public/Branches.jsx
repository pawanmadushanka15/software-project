import PageBanner from '../../components/common/PageBanner';
import BranchCard from '../../components/cards/BranchCard';
import CTASection from '../../components/common/CTASection';
import SectionTitle from '../../components/common/SectionTitle';
import { branches } from '../../data';

const Branches = () => {
  return (
    <div>
      <PageBanner
        title="Our Branches"
        subtitle="Locations"
        backgroundImage="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1200&q=80"
      />

      <section className="section-padding bg-dark-950">
        <div className="content-container">
          <SectionTitle
            subtitle="Find Us"
            title="Three Premium Locations"
            description="Each branch offers a unique luxury experience with world-class facilities and expert staff."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {branches.map((branch) => (
              <BranchCard key={branch.id} branch={branch} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Branches;
