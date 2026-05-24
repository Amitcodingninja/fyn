import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import GlowCard from '../ui/GlowCard';

const highlights = [
  'Founded in 2021 — evolved from fleet operator to full-stack EV ecosystem',
  'Asset-light platform connecting demand, supply & technology',
  'India\'s first integrated EV supply ecosystem',
  'Serving enterprise logistics and ride-hailing at scale',
];

const pillars = [
  {
    title: 'EV Fleet Supply',
    desc: 'Procurement, deployment, and real-time management of a 1,500+ EV fleet across 3 cities.',
    icon: '⚡',
  },
  {
    title: 'Driver Community',
    desc: '5,000+ trained EV drivers with onboarding, insurance, healthcare and financial inclusion.',
    icon: '👥',
  },
  {
    title: 'Tech Platform',
    desc: 'OptiFyn FMS, Refynd marketplace, and INFYNITY — a full-stack suite for the EV ecosystem.',
    icon: '🖥️',
  },
  {
    title: 'Enterprise Network',
    desc: 'Trusted by Amazon, Flipkart, Rapido, Uber, DHL and more for sustainable last-mile logistics.',
    icon: '🏢',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-[rgba(232,25,122,0.05)] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <SectionHeader
              eyebrow="About Fyn"
              title="More than a fleet. An ecosystem."
              align="left"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#7A7A75] text-base leading-relaxed mt-6 mb-8"
            >
              Fyn started as a logistics fleet operator in 2021. Today, we are India's largest EV supply ecosystem — a tech-enabled, asset-light platform that connects enterprise demand with trained EV drivers, smart vehicles, and a full-stack technology suite.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-3 mb-8"
            >
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#7A7A75] text-sm">
                  <CheckCircle2 size={16} className="text-[#E8197A] mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[rgba(232,25,122,0.08)] border border-[rgba(232,25,122,0.25)] text-[#E8197A] text-sm font-semibold cursor-pointer hover:bg-[rgba(232,25,122,0.14)] transition-all"
              onClick={() => document.querySelector('#what-we-do')?.scrollIntoView({ behavior: 'smooth' })}
            >
              See what we do <ArrowRight size={15} />
            </motion.div>
          </div>

          {/* Right: Pillars grid */}
          <div className="grid grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <GlowCard key={p.title} delay={i * 0.1} className="p-5">
                <div className="text-2xl mb-3">{p.icon}</div>
                <h3 className="text-[#F4F4EF] font-bold text-sm mb-2">{p.title}</h3>
                <p className="text-[#7A7A75] text-xs leading-relaxed">{p.desc}</p>
              </GlowCard>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-20 relative">
          <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[rgba(232,25,122,0.25)] to-transparent" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
            {[
              { year: '2021', label: 'Founded in Bangalore' },
              { year: '2022', label: 'Scaled to 500+ EVs' },
              { year: '2023', label: 'Launched Refynd & INFYNITY' },
              { year: '2026', label: '1,500+ EVs · 3 Cities · 10M+ Orders' },
            ].map((ev, i) => (
              <motion.div
                key={ev.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-10 h-10 rounded-full bg-[#161616] border-2 border-[#E8197A] flex items-center justify-center mb-3 text-[#E8197A] font-black text-xs">
                  {ev.year.slice(2)}
                </div>
                <div className="text-[#E8197A] font-bold text-sm mb-1">{ev.year}</div>
                <div className="text-[#7A7A75] text-xs">{ev.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
