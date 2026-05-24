import { motion } from 'framer-motion';
import { ArrowRight, RefreshCw, Key, ShoppingCart } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import GlowCard from '../ui/GlowCard';
import Button from '../ui/Button';

const options = [
  {
    icon: <Key size={20} />,
    label: 'Lease',
    headline: 'Long-term EV Leasing',
    desc: 'Flexible lease options for fleet operators and enterprises. No upfront ownership cost — just pay and operate.',
    color: '#E8197A',
    features: ['Verified EVs', 'Flexible tenure', 'Fleet-scale deals', 'OEM partnerships'],
  },
  {
    icon: <RefreshCw size={20} />,
    label: 'Rent',
    headline: 'Short-term EV Rentals',
    desc: 'Rent EVs by the day, week or month. Perfect for seasonal demand, pilots, and hybrid fleet strategies.',
    color: '#8B5CF6',
    features: ['Daily / monthly plans', 'Maintenance included', 'Doorstep delivery', 'Driver-owner friendly'],
  },
  {
    icon: <ShoppingCart size={20} />,
    label: 'Buy',
    headline: 'Pre-Owned EV Marketplace',
    desc: 'Buy quality-certified pre-owned electric vehicles at competitive prices with financing support.',
    color: '#06B6D4',
    features: ['Multi-point inspection', 'Financing via partners', 'Resale value guarantee', 'OEM & financier network'],
  },
];

const Refynd = () => {
  return (
    <section id="refynd" className="py-24 lg:py-32 bg-[#0F0F0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-1/3 w-80 h-80 bg-[rgba(139,92,246,0.06)] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[rgba(232,25,122,0.06)] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Refynd"
            title="The EV Marketplace. Lease, rent, or buy."
            subtitle="A full re-leasing, financing, renting, and reselling ecosystem for EVs in India."
            align="left"
          />
          <a
            href="https://refyndev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <Button variant="primary" size="md">
              Visit Refynd <ArrowRight size={16} />
            </Button>
          </a>
        </div>

        {/* Options */}
        <div className="grid md:grid-cols-3 gap-6">
          {options.map((opt, i) => (
            <GlowCard key={opt.label} delay={i * 0.1} className="p-7 group relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ backgroundColor: opt.color, opacity: 0.08 }}
              />
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 border"
                style={{
                  backgroundColor: `${opt.color}18`,
                  borderColor: `${opt.color}35`,
                  color: opt.color,
                }}
              >
                {opt.icon}
              </div>
              <div
                className="text-xs font-bold tracking-widest uppercase mb-2"
                style={{ color: opt.color }}
              >
                {opt.label}
              </div>
              <h3 className="text-xl font-bold text-[#F4F4EF] mb-3">{opt.headline}</h3>
              <p className="text-[#7A7A75] text-sm leading-relaxed mb-5">{opt.desc}</p>
              <ul className="space-y-2">
                {opt.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-[#7A7A75]">
                    <div
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: opt.color }}
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </GlowCard>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 bg-gradient-to-r from-[rgba(232,25,122,0.1)] to-[rgba(139,92,246,0.08)] border border-[rgba(232,25,122,0.2)] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-5"
        >
          <div>
            <h4 className="text-xl font-bold text-[#F4F4EF] mb-1">Ready to list your EVs on Refynd?</h4>
            <p className="text-[#7A7A75] text-sm">Revenue-share models, verified buyers, OEM & financier partnerships.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="https://refyndev.com/" target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="md">
                Explore Refynd <ArrowRight size={15} />
              </Button>
            </a>
            <button
              onClick={() => {
                document.querySelector('#get-involved')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-2.5 text-sm font-semibold text-[#7A7A75] hover:text-[#F4F4EF] transition-colors"
            >
              Become a Partner
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Refynd;
