import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Building2, Cpu, ChevronRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { enterpriseClients } from '../../data/content';

const BrandChip = ({ name, domain, logoUrl, variant = 'default', delay = 0 }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const imgSrc = logoUrl
    ? logoUrl
    : domain
      ? `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
      : null;
  const showImg = !!imgSrc && !imgFailed;

  const base =
    variant === 'pink'
      ? 'bg-[rgba(232,25,122,0.08)] border border-[rgba(232,25,122,0.25)] text-[#E8197A]'
      : 'bg-[#161616] border border-[rgba(255,255,255,0.06)] text-[#F4F4EF]';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-semibold text-sm card-hover ${base}`}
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
        <div className="w-5 h-5 rounded-md bg-[rgba(255,255,255,0.08)] flex items-center justify-center shrink-0">
          <span className="text-[8px] font-black text-[#7A7A75]">{name[0]}</span>
        </div>
      )}
      {name}
    </motion.div>
  );
};

const tabs = [
  {
    id: 'operations',
    label: 'Operations',
    icon: <Truck size={16} />,
    headline: 'EV Fleet Supply at Scale',
    desc: 'End-to-end fleet lifecycle management — from vehicle procurement to real-time deployment across India\'s top cities.',
    items: [
      'Vehicle procurement & fleet setup',
      'Driver onboarding & EV training',
      'Real-time fleet deployment & tracking',
      'Enterprise logistics operations',
      'Ride-hailing operations (Uber, Rapido, NammaYatri)',
      'Fleet health & maintenance management',
    ],
    fleet: [
      { label: '3W Cargo', detail: 'Fast-charge in 15 minutes', count: '578+' },
      { label: '4W Cargo', detail: 'Higher-capacity logistics', count: '280+' },
      { label: 'EV Autos', detail: 'Uber, Rapido & Ola ride-hailing', count: '836+' },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise Clients',
    icon: <Building2 size={16} />,
    headline: 'Trusted by India\'s Largest Brands',
    desc: 'Fyn deploys EV fleets for enterprise logistics and mobility platforms across India.',
    logistics: ['Porter', 'DHL', 'Delhivery', 'Coca-Cola', 'Amazon', 'BigBasket', 'Flipkart'],
    mobility: ['Rapido', 'NammaYatri', 'Uber'],
  },
  {
    id: 'technology',
    label: 'Tech Platform',
    icon: <Cpu size={16} />,
    headline: 'Full-Stack EV Technology Suite',
    desc: 'Three products powering the entire EV ecosystem — from fleet management to marketplace to driver welfare.',
    products: [
      {
        name: 'OptiFyn',
        tag: 'Fleet Management',
        desc: 'In-house fleet & driver management platform with real-time tracking, analytics, and route optimization.',
        color: '#E8197A',
      },
      {
        name: 'Refynd',
        tag: 'Pre-Owned EV Marketplace',
        desc: 'Buy, lease or rent pre-owned EVs. A full re-leasing, financing, and reselling ecosystem.',
        color: '#8B5CF6',
      },
      {
        name: 'INFYNITY',
        tag: 'Gig-Worker Community',
        desc: 'India\'s driver empowerment platform — insurance, healthcare, financial inclusion, and community building.',
        color: '#06B6D4',
      },
    ],
  },
];

const WhatWeDo = () => {
  const [activeTab, setActiveTab] = useState('operations');
  const tab = tabs.find((t) => t.id === activeTab);

  return (
    <section id="what-we-do" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute left-0 top-1/3 w-72 h-72 bg-[rgba(232,25,122,0.05)] blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Do"
          title="Three pillars. One ecosystem."
          subtitle="Operations, enterprise partnerships, and technology — all working together to build India's EV future."
        />

        {/* Tabs */}
        <div className="flex justify-center mt-10 mb-10">
          <div className="flex bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-xl p-1 gap-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-250 ${
                  activeTab === t.id
                    ? 'bg-[#E8197A] text-white shadow-[0_0_15px_rgba(232,25,122,0.3)]'
                    : 'text-[#7A7A75] hover:text-[#F4F4EF] hover:bg-[rgba(255,255,255,0.04)]'
                }`}
              >
                {t.icon}
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            {/* Operations Tab */}
            {activeTab === 'operations' && (
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-7">
                  <h3 className="text-2xl font-bold text-[#F4F4EF] mb-3">{tab.headline}</h3>
                  <p className="text-[#7A7A75] text-sm mb-6">{tab.desc}</p>
                  <ul className="space-y-3">
                    {tab.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-[#7A7A75]">
                        <ChevronRight size={14} className="text-[#E8197A] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <div className="text-[#7A7A75] text-xs font-bold tracking-widest uppercase mb-4">Fleet Composition</div>
                  {tab.fleet.map((f, i) => (
                    <motion.div
                      key={f.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center justify-between bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 card-hover"
                    >
                      <div>
                        <div className="text-[#F4F4EF] font-bold text-sm">{f.label}</div>
                        <div className="text-[#7A7A75] text-xs mt-0.5">{f.detail}</div>
                      </div>
                      <div className="text-2xl font-black text-[#E8197A]">{f.count}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Enterprise Tab */}
            {activeTab === 'enterprise' && (
              <div className="space-y-8">
                <div className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-7 text-center max-w-2xl mx-auto">
                  <h3 className="text-2xl font-bold text-[#F4F4EF] mb-2">{tab.headline}</h3>
                  <p className="text-[#7A7A75] text-sm">{tab.desc}</p>
                </div>
                <div>
                  <div className="text-[#7A7A75] text-xs font-bold tracking-widest uppercase text-center mb-5">Logistics Partners</div>
                  <div className="flex flex-wrap justify-center gap-3">
                    {enterpriseClients.logistics.map((c, i) => (
                      <BrandChip key={c.name} name={c.name} domain={c.domain} logoUrl={c.logoUrl} variant="default" delay={i * 0.05} />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[#7A7A75] text-xs font-bold tracking-widest uppercase text-center mb-5">Mobility Partners</div>
                  <div className="flex flex-wrap justify-center gap-3">
                    {enterpriseClients.mobility.map((c, i) => (
                      <BrandChip key={c.name} name={c.name} domain={c.domain} variant="pink" delay={0.4 + i * 0.05} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Technology Tab */}
            {activeTab === 'technology' && (
              <div>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-[#F4F4EF] mb-2">{tab.headline}</h3>
                  <p className="text-[#7A7A75] text-sm">{tab.desc}</p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {tab.products.map((p, i) => (
                    <motion.div
                      key={p.name}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.12 }}
                      className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6 card-hover"
                    >
                      <div
                        className="w-10 h-1 rounded-full mb-5"
                        style={{ backgroundColor: p.color }}
                      />
                      <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: p.color }}>
                        {p.tag}
                      </div>
                      <h4 className="text-xl font-black text-[#F4F4EF] mb-3">{p.name}</h4>
                      <p className="text-[#7A7A75] text-sm leading-relaxed">{p.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default WhatWeDo;
