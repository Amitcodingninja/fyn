import { motion } from 'framer-motion';
import { ArrowRight, Shield, Heart, Wallet, GraduationCap, Users, Star } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import GlowCard from '../ui/GlowCard';
import Button from '../ui/Button';

const themes = [
  { icon: <Shield size={20} />, label: 'Insurance', desc: 'Comprehensive vehicle and personal insurance for every driver on the platform.' },
  { icon: <Heart size={20} />, label: 'Healthcare', desc: 'Health benefits and access to medical care for drivers and their families.' },
  { icon: <Wallet size={20} />, label: 'Financial Inclusion', desc: 'Access to micro-loans, savings tools, and formal banking for gig workers.' },
  { icon: <GraduationCap size={20} />, label: 'EV Training', desc: 'Certified EV operation and maintenance training to boost earnings.' },
  { icon: <Users size={20} />, label: 'Community', desc: 'A thriving community of 5,000+ EV drivers sharing knowledge and support.' },
  { icon: <Star size={20} />, label: 'Driver First', desc: 'Every product decision starts with what\'s best for our driver community.' },
];

const Infynity = () => {
  return (
    <section id="infynity" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[rgba(6,182,212,0.06)] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute left-1/4 top-0 w-80 h-80 bg-[rgba(232,25,122,0.05)] blur-[80px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <SectionHeader
              eyebrow="INFYNITY"
              title={<>More than a job.<br />A community for drivers.</>}
              subtitle="Fyn's social impact platform empowering 5,000+ gig workers with the tools, benefits, and community they deserve."
              align="left"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 p-5 bg-[rgba(6,182,212,0.06)] border border-[rgba(6,182,212,0.2)] rounded-2xl"
            >
              <div className="text-[#06B6D4] font-bold text-sm mb-2">Driver Impact</div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: '5,000+', l: 'Drivers Onboarded' },
                  { v: '₹8K+', l: 'Avg. Monthly Savings' },
                  { v: '92%', l: 'Driver Satisfaction' },
                  { v: '100%', l: 'EV Certified' },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="text-xl font-black text-[#F4F4EF]">{s.v}</div>
                    <div className="text-[#7A7A75] text-xs">{s.l}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              <a
                href="https://play.google.com/store/apps/details?id=com.fynmobility.infynity&hl=en-US"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="primary" size="md">
                  Download INFYNITY <ArrowRight size={16} />
                </Button>
              </a>
              <button
                onClick={() => document.querySelector('#get-involved')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-5 py-3 text-sm font-semibold text-[#7A7A75] border border-[rgba(255,255,255,0.08)] rounded-lg hover:text-[#F4F4EF] hover:border-[rgba(255,255,255,0.15)] transition-all"
              >
                Partner with INFYNITY
              </button>
            </motion.div>

            {/* Play store badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-5 flex items-center gap-3"
            >
              <div className="flex">
                {['⭐', '⭐', '⭐', '⭐', '⭐'].map((s, i) => (
                  <span key={i} className="text-sm">{s}</span>
                ))}
              </div>
              <span className="text-[#7A7A75] text-xs">4.8 on Google Play Store</span>
            </motion.div>
          </div>

          {/* Right: Feature grid */}
          <div className="grid grid-cols-2 gap-4">
            {themes.map((t, i) => (
              <GlowCard key={t.label} delay={i * 0.08} className="p-5">
                <div className="w-10 h-10 rounded-xl bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.2)] flex items-center justify-center text-[#06B6D4] mb-4">
                  {t.icon}
                </div>
                <h4 className="text-[#F4F4EF] font-bold text-sm mb-1.5">{t.label}</h4>
                <p className="text-[#7A7A75] text-xs leading-relaxed">{t.desc}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Infynity;
