import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { enterpriseClients, oemPartners, financingPartners, chargingPartners } from '../../data/content';

// Normalise everything to { name, domain } so Chip always gets the same shape
const toItems = (arr) =>
  arr.map((x) => (typeof x === 'string' ? { name: x, domain: null } : x));

const categories = [
  {
    id: 'enterprise',
    label: 'Enterprise Clients',
    items: toItems([...enterpriseClients.logistics, ...enterpriseClients.mobility]),
    color: '#E8197A',
  },
  { id: 'oem',       label: 'OEM Partners',        items: toItems(oemPartners),        color: '#8B5CF6' },
  { id: 'financing', label: 'Financing Partners',   items: toItems(financingPartners),  color: '#06B6D4' },
  { id: 'charging',  label: 'Charging Partners',    items: toItems(chargingPartners),   color: '#22C55E' },
];

const Chip = ({ name, domain, logoUrl, color, delay }) => {
  const [imgFailed, setImgFailed] = useState(false);
  // logoUrl takes priority; fall back to Google favicon; null if neither
  const imgSrc = logoUrl
    ? logoUrl
    : domain
      ? `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
      : null;
  const showImg = !!imgSrc && !imgFailed;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      className="flex items-center gap-2.5 px-5 py-2.5 bg-[#1E1E1E] border border-[rgba(255,255,255,0.07)] rounded-xl text-[#F4F4EF] font-semibold text-sm card-hover"
    >
      {showImg ? (
        <div className="w-5 h-5 rounded-md bg-white flex items-center justify-center overflow-hidden shrink-0">
          <img
            src={imgSrc}
            alt={name}
            width={16}
            height={16}
            onError={() => setImgFailed(true)}
            className="w-4 h-4 object-contain"
          />
        </div>
      ) : (
        <div
          className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 text-[8px] font-black"
          style={{ backgroundColor: `${color}22`, color }}
        >
          {name[0]}
        </div>
      )}
      {name}
    </motion.div>
  );
};

const ClientsPartners = () => {
  const [active, setActive] = useState('enterprise');
  const cat = categories.find((c) => c.id === active);

  return (
    <section id="clients" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[rgba(232,25,122,0.04)] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Clients & Partners"
          title="Trusted by the best."
          subtitle="A curated ecosystem of enterprise clients, OEM partners, financing institutions, and charging networks."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mt-10 mb-10">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold border transition-all duration-250 ${
                active === c.id
                  ? 'text-white border-transparent'
                  : 'bg-transparent border-[rgba(255,255,255,0.08)] text-[#7A7A75] hover:text-[#F4F4EF] hover:border-[rgba(255,255,255,0.15)]'
              }`}
              style={active === c.id ? { backgroundColor: c.color, boxShadow: `0 0 20px ${c.color}40` } : {}}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Partner grid */}
        <div className="min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-wrap justify-center gap-3">
                {cat.items.map((item, i) => (
                  <Chip
                    key={item.name}
                    name={item.name}
                    domain={item.domain}
                    logoUrl={item.logoUrl}
                    color={cat.color}
                    delay={i * 0.04}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { v: '10+', l: 'Enterprise Clients', c: '#E8197A' },
            { v: '9',   l: 'OEM Partners',       c: '#8B5CF6' },
            { v: '4',   l: 'Financing Partners',  c: '#06B6D4' },
            { v: '3',   l: 'Charging Networks',   c: '#22C55E' },
          ].map((s) => (
            <div
              key={s.l}
              className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-5 text-center"
            >
              <div className="text-3xl font-black mb-1" style={{ color: s.c }}>{s.v}</div>
              <div className="text-[#7A7A75] text-xs">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsPartners;
