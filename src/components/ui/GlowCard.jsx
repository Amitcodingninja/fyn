import { motion } from 'framer-motion';

const GlowCard = ({ children, className = '', delay = 0, hover = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={`bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl ${hover ? 'card-hover' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlowCard;
