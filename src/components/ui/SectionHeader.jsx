import { motion } from 'framer-motion';

const SectionHeader = ({ eyebrow, title, subtitle, align = 'center', className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {eyebrow && (
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase text-[#E8197A] border border-[rgba(232,25,122,0.3)] rounded-full bg-[rgba(232,25,122,0.08)] mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F4EF] leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#7A7A75] text-lg max-w-2xl leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
