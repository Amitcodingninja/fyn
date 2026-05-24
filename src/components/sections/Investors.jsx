import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Globe } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { investors } from '../../data/content';

const InvestorLogo = ({ domain, abbr, index }) => {
  const [failed, setFailed] = useState(!domain);
  const faviconUrl = domain
    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
    : null;

  // Cycle through accent colours so each initials badge looks unique
  const palettes = [
    { bg: 'rgba(232,25,122,0.18)', border: 'rgba(232,25,122,0.4)', text: '#E8197A' },
    { bg: 'rgba(139,92,246,0.18)', border: 'rgba(139,92,246,0.4)', text: '#8B5CF6' },
    { bg: 'rgba(6,182,212,0.18)',  border: 'rgba(6,182,212,0.4)',  text: '#06B6D4' },
    { bg: 'rgba(34,197,94,0.18)',  border: 'rgba(34,197,94,0.4)',  text: '#22C55E' },
    { bg: 'rgba(251,146,60,0.18)', border: 'rgba(251,146,60,0.4)', text: '#FB923C' },
  ];
  const p = palettes[index % palettes.length];

  if (!failed && faviconUrl) {
    return (
      <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center overflow-hidden shadow-sm">
        <img
          src={faviconUrl}
          alt={abbr}
          width={36}
          height={36}
          onError={() => setFailed(true)}
          className="w-9 h-9 object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className="w-11 h-11 rounded-xl flex items-center justify-center border"
      style={{ background: p.bg, borderColor: p.border }}
    >
      <span className="font-black text-xs tracking-wide" style={{ color: p.text }}>
        {abbr}
      </span>
    </div>
  );
};

const Investors = () => {
  return (
    <section id="investors" className="py-24 lg:py-32 bg-[#0F0F0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
      <div className="absolute left-1/4 bottom-0 w-96 h-96 bg-[rgba(232,25,122,0.05)] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Investors"
          title="Backed by partners who open doors."
          subtitle="Strategic investors and institutional backers who bring capital, networks, and conviction to Fyn's mission."
        />

        {/* Investor grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-14">
          {investors.map((inv, i) => (
            <motion.div
              key={inv.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-5 flex flex-col items-center text-center card-hover"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-all duration-300">
                <InvestorLogo domain={inv.domain} abbr={inv.abbr} index={i} />
              </div>
              <span className="text-[#F4F4EF] font-semibold text-xs leading-tight">{inv.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Why invest */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: <TrendingUp size={20} />,
              title: 'Asset-light model',
              desc: 'Capital-efficient operations with high scalability and strong unit economics.',
            },
            {
              icon: <Globe size={20} />,
              title: 'Pan-India vision',
              desc: 'Building toward a national network spanning India\'s top 20 cities.',
            },
            {
              icon: <Users size={20} />,
              title: 'IPO-oriented growth',
              desc: 'Structured for public markets with institutional-grade governance and reporting.',
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6 flex gap-4 card-hover"
            >
              <div className="w-10 h-10 rounded-xl bg-[rgba(232,25,122,0.1)] border border-[rgba(232,25,122,0.2)] flex items-center justify-center text-[#E8197A] shrink-0">
                {item.icon}
              </div>
              <div>
                <h4 className="text-[#F4F4EF] font-bold text-sm mb-1">{item.title}</h4>
                <p className="text-[#7A7A75] text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <button
            onClick={() => document.querySelector('#get-involved')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#E8197A] hover:bg-[#c0145f] text-white font-bold rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(232,25,122,0.4)] text-sm"
          >
            Invest in India's EV Revolution
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Investors;
