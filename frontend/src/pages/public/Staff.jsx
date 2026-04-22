import { useState } from 'react';
import PageBanner from '../../components/common/PageBanner';
import StaffCard from '../../components/cards/StaffCard';
import CTASection from '../../components/common/CTASection';
import { staff, branches } from '../../data';

const Staff = () => {
  const [activeBranch, setActiveBranch] = useState('All');

  const filtered = activeBranch === 'All'
    ? staff
    : staff.filter((s) => s.branchName === activeBranch);

  return (
    <div>
      <PageBanner
        title="Our Team"
        subtitle="Expert Stylists"
        backgroundImage="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&q=80"
      />

      <section className="section-padding bg-dark-950">
        <div className="content-container">
          {/* Branch Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 md:mb-12">
            <button
              onClick={() => setActiveBranch('All')}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeBranch === 'All'
                  ? 'gradient-gold text-dark-900 shadow-lg shadow-gold-500/20'
                  : 'bg-dark-800/50 text-dark-300 border border-dark-700/50 hover:text-gold-400 hover:border-gold-500/30'
              }`}
            >
              All Branches
            </button>
            {branches.map((branch) => (
              <button
                key={branch.id}
                onClick={() => setActiveBranch(branch.name)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeBranch === branch.name
                    ? 'gradient-gold text-dark-900 shadow-lg shadow-gold-500/20'
                    : 'bg-dark-800/50 text-dark-300 border border-dark-700/50 hover:text-gold-400 hover:border-gold-500/30'
                }`}
              >
                {branch.name.split(' ')[1]}
              </button>
            ))}
          </div>

          {/* Staff Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((member) => (
              <StaffCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Staff;
