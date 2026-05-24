import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import GlowCard from '../ui/GlowCard';
import { coreValues, openRoles } from '../../data/content';

const departments = ['All', 'Engineering', 'Operations', 'Product', 'Business'];

const CultureCareers = () => {
  const [activeDept, setActiveDept] = useState('All');
  const filtered = activeDept === 'All' ? openRoles : openRoles.filter((r) => r.department === activeDept);

  return (
    <section id="careers" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-[rgba(232,25,122,0.04)] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-72 h-72 bg-[rgba(139,92,246,0.04)] blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeader
          eyebrow="Culture & Careers"
          title="Build the future of EV mobility with us."
          subtitle="We're looking for ambitious people who want to solve real-world mobility challenges at scale."
        />

        {/* Values */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-14">
          {coreValues.map((v, i) => (
            <GlowCard key={v.title} delay={i * 0.07} className="p-5">
              <div className="text-2xl mb-3">{v.icon}</div>
              <h4 className="text-[#F4F4EF] font-bold text-sm mb-1.5">{v.title}</h4>
              <p className="text-[#7A7A75] text-xs leading-relaxed">{v.desc}</p>
            </GlowCard>
          ))}
        </div>

        {/* Life at Fyn statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-[rgba(232,25,122,0.08)] to-[rgba(139,92,246,0.06)] border border-[rgba(232,25,122,0.15)] rounded-2xl p-8 grid md:grid-cols-3 gap-6"
        >
          {[
            { label: 'Fast-growth environment', desc: '2X YoY growth means real ownership, real stakes, and real career acceleration.' },
            { label: 'Mission-driven work', desc: 'Every role directly contributes to cleaner cities and better livelihoods.' },
            { label: 'High autonomy', desc: 'No micro-management. Own your domain and drive outcomes.' },
          ].map((item, i) => (
            <div key={item.label}>
              <div className="w-8 h-0.5 bg-[#E8197A] rounded-full mb-3" />
              <h4 className="text-[#F4F4EF] font-bold text-sm mb-2">{item.label}</h4>
              <p className="text-[#7A7A75] text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Open roles */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold text-[#F4F4EF]">Open Roles</h3>
            <div className="flex gap-2 flex-wrap">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setActiveDept(dept)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                    activeDept === dept
                      ? 'bg-[#E8197A] border-[#E8197A] text-white'
                      : 'bg-transparent border-[rgba(255,255,255,0.08)] text-[#7A7A75] hover:text-[#F4F4EF] hover:border-[rgba(255,255,255,0.15)]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-xl px-5 py-4 group card-hover"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                  <h4 className="text-[#F4F4EF] font-semibold text-sm">{role.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-[#7A7A75]">
                    <span className="px-2 py-0.5 bg-[rgba(232,25,122,0.1)] text-[#E8197A] rounded-md border border-[rgba(232,25,122,0.2)]">
                      {role.department}
                    </span>
                    <span className="flex items-center gap-1"><MapPin size={10} />{role.location}</span>
                    <span className="flex items-center gap-1"><Clock size={10} />{role.type}</span>
                  </div>
                </div>
                <button
                  onClick={() => document.querySelector('#get-involved')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-1.5 text-[#7A7A75] group-hover:text-[#E8197A] text-xs font-semibold transition-colors shrink-0"
                >
                  Apply <ArrowRight size={12} />
                </button>
              </motion.div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-10 text-[#7A7A75] text-sm">No open roles in this department right now. Check back soon!</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureCareers;
