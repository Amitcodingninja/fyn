import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

const LinkedInIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
  </svg>
);
import { team } from '../../data/content';

const colors = [
  'from-[rgba(232,25,122,0.3)] to-[rgba(232,25,122,0.05)]',
  'from-[rgba(139,92,246,0.3)] to-[rgba(139,92,246,0.05)]',
  'from-[rgba(6,182,212,0.3)] to-[rgba(6,182,212,0.05)]',
  'from-[rgba(34,197,94,0.3)] to-[rgba(34,197,94,0.05)]',
];

const borderColors = [
  'border-[rgba(232,25,122,0.25)]',
  'border-[rgba(139,92,246,0.25)]',
  'border-[rgba(6,182,212,0.25)]',
  'border-[rgba(34,197,94,0.25)]',
];

const textColors = ['text-[#E8197A]', 'text-[#8B5CF6]', 'text-[#06B6D4]', 'text-[#22C55E]'];

const founders = team.slice(0, 3);
const rest = team.slice(3);

const Leadership = () => {
  return (
    <section id="team" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-[rgba(232,25,122,0.04)] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Leadership"
          title="The team behind Fyn."
          subtitle="Operators, technologists, and builders who've been in the trenches of India's mobility revolution."
        />

        {/* Co-founders */}
        <div className="grid sm:grid-cols-3 gap-6 mt-14">
          {founders.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-7 text-center group card-hover relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${colors[i % 4]} blur-[40px] rounded-full pointer-events-none`} />
              <div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colors[i % 4]} border ${borderColors[i % 4]} flex items-center justify-center mx-auto mb-4`}
              >
                <span className={`${textColors[i % 4]} font-black text-xl`}>{member.initials}</span>
              </div>
              <span className="inline-block px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase text-[#E8197A] bg-[rgba(232,25,122,0.1)] border border-[rgba(232,25,122,0.2)] rounded-full mb-3">
                Co-Founder
              </span>
              <h3 className="text-[#F4F4EF] font-bold text-base mb-1">{member.name}</h3>
              <p className="text-[#7A7A75] text-xs">{member.role}</p>
              <button className="mt-4 w-8 h-8 mx-auto rounded-lg bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.07)] flex items-center justify-center text-[#7A7A75] hover:text-[#E8197A] hover:border-[rgba(232,25,122,0.3)] transition-all">
                <LinkedInIcon />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Rest of team */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
          {rest.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.07 }}
              className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 flex items-center gap-3 card-hover group"
            >
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors[i % 4]} border ${borderColors[i % 4]} flex items-center justify-center shrink-0`}
              >
                <span className={`${textColors[i % 4]} font-bold text-xs`}>{member.initials}</span>
              </div>
              <div className="min-w-0">
                <div className="text-[#F4F4EF] font-semibold text-xs truncate">{member.name}</div>
                <div className="text-[#7A7A75] text-[10px] leading-tight mt-0.5 line-clamp-2">{member.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
