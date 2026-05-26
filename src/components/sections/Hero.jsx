import { motion } from 'framer-motion';
import { ArrowRight, Zap, MapPin, TrendingUp } from 'lucide-react';
import Button from '../ui/Button';
import { metrics } from '../../data/content';

const Hero = () => {
  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const topMetrics = metrics.slice(0, 4);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#080808] bg-grid">
      {/* Glowing orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-pulse-glow absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#E8197A] opacity-10 blur-[120px]" />
        <div className="animate-pulse-glow absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#E8197A] opacity-8 blur-[100px]" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[rgba(232,25,122,0.03)] blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(232,25,122,0.35)] bg-[rgba(232,25,122,0.08)] text-[#E8197A] text-xs font-bold tracking-widest uppercase mb-6">
                <Zap size={12} className="fill-current" />
                RedeFYNing EV Mobility
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-6"
            >
              <span className="text-[#F4F4EF]">India's</span>
              <br />
              <span className="text-gradient">EV Supply</span>
              <br />
              <span className="text-[#F4F4EF]">Ecosystem</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-[#7A7A75] text-lg leading-relaxed mb-8 max-w-lg"
            >
              A tech-enabled, asset-light platform building India's largest EV supply ecosystem — connecting enterprise demand with trained drivers, smart electric vehicles, and a full-stack tech suite.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleNav('#get-involved')}
              >
                Get Involved <ArrowRight size={18} />
              </Button>
              {/* <Button
                variant="outline"
                size="lg"
                onClick={() => handleNav('#about')}
              >
                Explore Platform
              </Button> */}
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap items-center gap-5 mt-8"
            >
              {[
                { icon: <MapPin size={13} />, text: '3 Cities' },
                { icon: <TrendingUp size={13} />, text: '2X YoY Growth' },
                { icon: <Zap size={13} />, text: 'Backed by TVS & GAIL' },
              ].map((badge) => (
                <div key={badge.text} className="flex items-center gap-1.5 text-[#7A7A75] text-xs">
                  <span className="text-[#E8197A]">{badge.icon}</span>
                  {badge.text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Main feature card */}
            <div className="bg-[#161616] border border-[rgba(232,25,122,0.2)] rounded-3xl p-8 glow-pink">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[rgba(232,25,122,0.12)] border border-[rgba(232,25,122,0.25)] flex items-center justify-center">
                  <Zap size={18} className="text-[#E8197A]" />
                </div>
                <div>
                  <div className="text-[#F4F4EF] font-bold text-sm">Fyn Platform</div>
                  <div className="text-[#7A7A75] text-xs">Live Operations Dashboard</div>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 text-xs">Live</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {topMetrics.map((m, i) => (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                    className="bg-[#1E1E1E] rounded-xl p-4 border border-[rgba(255,255,255,0.05)]"
                  >
                    <div className="text-2xl font-black text-[#E8197A] mb-1">{m.value}</div>
                    <div className="text-[#7A7A75] text-xs">{m.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Progress bars */}
              <div className="mt-6 space-y-3">
                {[
                  { label: 'Fleet Utilization', pct: 82 },
                  { label: 'Driver Retention', pct: 91 },
                  { label: 'Green KM Target', pct: 68 },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#7A7A75]">{bar.label}</span>
                      <span className="text-[#E8197A] font-semibold">{bar.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${bar.pct}%` }}
                        transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#E8197A] to-[#ff6bb3] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              className="animate-float absolute -top-4 -right-4 bg-[#E8197A] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              🌿 20M+ Green KMs
            </motion.div>
            <motion.div
              className="animate-float-delay absolute -bottom-4 -left-4 bg-[#161616] border border-[rgba(232,25,122,0.3)] text-[#F4F4EF] px-4 py-2 rounded-xl text-xs font-semibold shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              ⚡ 1,500+ EVs Active
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="flex justify-center mt-16"
        >
          <button
            onClick={() => handleNav('#about')}
            className="flex flex-col items-center gap-2 text-[#7A7A75] hover:text-[#E8197A] transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-5 h-8 border border-[rgba(255,255,255,0.15)] rounded-full flex items-start justify-center pt-1.5"
            >
              <div className="w-1 h-1.5 bg-[#E8197A] rounded-full" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
