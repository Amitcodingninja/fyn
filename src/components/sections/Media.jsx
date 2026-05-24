import { motion } from 'framer-motion';
import { ExternalLink, Newspaper } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { mediaItems } from '../../data/content';

const publications = [
  'Economic Times', 'YourStory', 'Inc42', 'Business Standard',
  'Outlook Business', 'The Hindu', 'TechCrunch India', 'Mint',
  'Financial Express', 'NDTV Profit', 'Entrackr', 'VCCircle',
];

const Media = () => {
  return (
    <section id="media" className="py-24 lg:py-32 bg-[#0F0F0F] relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-[rgba(232,25,122,0.05)] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Media"
          title="Who's talking about Fyn."
          subtitle="Conversations, coverage, and recognition across India's mobility ecosystem."
        />

        {/* Marquee */}
        <div className="mt-12 mb-12 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0F0F0F] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0F0F0F] to-transparent z-10 pointer-events-none" />
          <div className="animate-marquee">
            {[...publications, ...publications].map((pub, i) => (
              <div
                key={i}
                className="flex-shrink-0 mx-4 px-6 py-3 bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-xl text-[#7A7A75] font-semibold text-sm whitespace-nowrap hover:text-[#F4F4EF] hover:border-[rgba(232,25,122,0.2)] transition-all cursor-default"
              >
                {pub}
              </div>
            ))}
          </div>
        </div>

        {/* Article cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mediaItems.map((item, i) => (
            <motion.div
              key={item.headline}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6 group card-hover cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(232,25,122,0.1)] border border-[rgba(232,25,122,0.2)] flex items-center justify-center">
                    <Newspaper size={14} className="text-[#E8197A]" />
                  </div>
                  <span className="text-[#E8197A] font-bold text-xs">{item.publication}</span>
                </div>
                <ExternalLink size={14} className="text-[#7A7A75] group-hover:text-[#E8197A] transition-colors mt-1 shrink-0" />
              </div>
              <p className="text-[#F4F4EF] font-semibold text-sm leading-relaxed">{item.headline}</p>
              <div className="mt-4 text-xs text-[#7A7A75]">Press Coverage</div>
            </motion.div>
          ))}
        </div>

        {/* Founder quote */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 relative bg-[#161616] border border-[rgba(232,25,122,0.2)] rounded-2xl p-8 md:p-10 text-center overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-[rgba(232,25,122,0.05)] blur-[60px] rounded-full" />
          <div className="text-6xl text-[#E8197A] font-black leading-none mb-4 opacity-30">"</div>
          <blockquote className="text-xl md:text-2xl font-bold text-[#F4F4EF] leading-relaxed max-w-2xl mx-auto">
            We're not just building a fleet company. We're building the operating system for India's electric future.
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[rgba(232,25,122,0.3)] to-[rgba(232,25,122,0.05)] border border-[rgba(232,25,122,0.3)] flex items-center justify-center">
              <span className="text-[#E8197A] font-black text-xs">VS</span>
            </div>
            <div className="text-left">
              <div className="text-[#F4F4EF] font-bold text-sm">Visakh Sasikumar</div>
              <div className="text-[#7A7A75] text-xs">Co-founder & CEO, Fyn Mobility</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Media;
