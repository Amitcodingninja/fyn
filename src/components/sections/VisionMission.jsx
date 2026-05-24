import { motion } from 'framer-motion';
import { Eye, Target } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const VisionMission = () => {
  return (
    <section id="vision" className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[rgba(232,25,122,0.04)] blur-[80px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Direction"
          title="Vision & Mission"
          subtitle="The north star that guides every decision we make at Fyn."
        />

        <div className="grid md:grid-cols-2 gap-6 mt-14">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="relative bg-[#161616] border border-[rgba(232,25,122,0.2)] rounded-3xl p-8 overflow-hidden group card-hover"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[rgba(232,25,122,0.06)] blur-[60px] rounded-full" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[rgba(232,25,122,0.12)] border border-[rgba(232,25,122,0.25)] flex items-center justify-center mb-6">
                <Eye size={22} className="text-[#E8197A]" />
              </div>
              <div className="text-xs font-bold tracking-widest uppercase text-[#E8197A] mb-3">Our Vision</div>
              <h3 className="text-2xl lg:text-3xl font-black text-[#F4F4EF] leading-tight mb-4">
                To be the backbone of India's electric mobility revolution.
              </h3>
              <p className="text-[#7A7A75] text-sm leading-relaxed">
                We envision a future where every last-mile delivery and every passenger ride in India is powered by clean electric vehicles — and Fyn is the platform that makes it possible.
              </p>
              <div className="mt-6 flex items-center gap-6">
                {[['Pan-India', 'Scale'], ['Zero Carbon', 'Logistics'], ['Driver First', 'Always']].map(([top, bottom]) => (
                  <div key={top}>
                    <div className="text-[#E8197A] font-black text-sm">{top}</div>
                    <div className="text-[#7A7A75] text-xs">{bottom}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative bg-[#161616] border border-[rgba(255,255,255,0.07)] rounded-3xl p-8 overflow-hidden card-hover"
          >
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-[rgba(232,25,122,0.04)] blur-[60px] rounded-full" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center mb-6">
                <Target size={22} className="text-[#F4F4EF]" />
              </div>
              <div className="text-xs font-bold tracking-widest uppercase text-[#7A7A75] mb-3">Our Mission</div>
              <h3 className="text-2xl lg:text-3xl font-black text-[#F4F4EF] leading-tight mb-4">
                Build India's largest EV supply ecosystem — connecting demand, supply, and technology.
              </h3>
              <p className="text-[#7A7A75] text-sm leading-relaxed">
                We do this by deploying smart electric vehicles, empowering drivers with training and financial tools, and giving enterprises the technology they need to run greener, smarter fleets.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[['Enterprise', 'Demand'], ['Driver', 'Supply'], ['Tech', 'Platform']].map(([top, bottom]) => (
                  <div key={top} className="bg-[rgba(255,255,255,0.03)] rounded-xl p-3 text-center border border-[rgba(255,255,255,0.05)]">
                    <div className="text-[#F4F4EF] font-bold text-xs">{top}</div>
                    <div className="text-[#7A7A75] text-[10px]">{bottom}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom brand statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center p-8 bg-[rgba(232,25,122,0.05)] border border-[rgba(232,25,122,0.15)] rounded-2xl"
        >
          <p className="text-xl md:text-2xl font-bold text-[#F4F4EF] leading-relaxed">
            "Bold, mission-driven, tech-forward, driver-first."
          </p>
          <p className="text-[#7A7A75] text-sm mt-2">— Fyn Brand Identity</p>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMission;
