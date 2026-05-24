import { motion } from 'framer-motion';
import { Leaf, Zap, Package, MapPin } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import AnimatedCounter from '../ui/AnimatedCounter';
import { metrics } from '../../data/content';

const envStats = [
  { icon: <Leaf size={18} />, value: '51K', suffix: ' Trees', label: 'Carbon Equivalent Saved', color: '#22C55E' },
  { icon: <Zap size={18} />, value: '20M+', suffix: ' Kms', label: 'Green Kilometres Driven', color: '#E8197A' },
  { icon: <Package size={18} />, value: '10M+', suffix: ' Orders', label: 'Zero-Emission Deliveries', color: '#8B5CF6' },
  { icon: <MapPin size={18} />, value: '3', suffix: ' Cities', label: 'Active Operations', color: '#06B6D4' },
];

const FleetImpact = () => {
  return (
    <section id="impact" className="py-24 lg:py-32 bg-[#0F0F0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[rgba(232,25,122,0.04)] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Fleet & Impact"
          title="Scale that speaks for itself."
          subtitle="Real numbers from real operations — proving that sustainable mobility at scale is not just possible, it's profitable."
        />

        {/* Main metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6 text-center group card-hover"
            >
              <div className="text-3xl mb-3">{m.icon}</div>
              <div className="text-3xl font-black text-[#E8197A] mb-1">
                <AnimatedCounter value={m.value} />
              </div>
              <div className="text-[#7A7A75] text-xs">{m.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Environmental Impact */}
        <div className="mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase text-[#22C55E] border border-[rgba(34,197,94,0.3)] rounded-full bg-[rgba(34,197,94,0.08)] mb-3">
              Environmental Impact
            </span>
            <h3 className="text-2xl font-bold text-[#F4F4EF]">Every kilometre counts</h3>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {envStats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6 overflow-hidden card-hover"
              >
                <div
                  className="absolute top-0 right-0 w-20 h-20 rounded-full blur-[40px] opacity-15"
                  style={{ backgroundColor: s.color }}
                />
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 border"
                  style={{ backgroundColor: `${s.color}18`, borderColor: `${s.color}30`, color: s.color }}
                >
                  {s.icon}
                </div>
                <div className="text-2xl font-black text-[#F4F4EF] mb-0.5">
                  {s.value}<span className="text-sm font-semibold text-[#7A7A75]">{s.suffix}</span>
                </div>
                <div className="text-[#7A7A75] text-xs">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Fleet composition visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div>
              <h3 className="text-xl font-bold text-[#F4F4EF] mb-1">Fleet Composition</h3>
              <p className="text-[#7A7A75] text-sm">1,692 vehicles across mobility and logistics segments</p>
            </div>
            <div className="flex gap-4">
              {[
                { label: 'Mobility', value: '1,114', color: '#E8197A' },
                { label: 'Logistics', value: '578', color: '#8B5CF6' },
              ].map((seg) => (
                <div key={seg.label} className="text-center">
                  <div className="text-2xl font-black" style={{ color: seg.color }}>{seg.value}</div>
                  <div className="text-[#7A7A75] text-xs">{seg.label}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Visual bar */}
          <div className="h-4 bg-[rgba(255,255,255,0.04)] rounded-full overflow-hidden flex">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '65.9%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              className="h-full bg-[#E8197A] rounded-l-full"
            />
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '34.1%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
              className="h-full bg-[#8B5CF6] rounded-r-full"
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-[#7A7A75]">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#E8197A] inline-block" />Mobility (65.9%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#8B5CF6] inline-block" />Logistics (34.1%)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FleetImpact;
