import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const AnimatedCounter = ({ value, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!isInView) return;
    // Extract number and suffix
    const match = value.match(/^([\d,.]+)(.*)$/);
    if (!match) { setDisplay(value); return; }
    const numStr = match[1].replace(/,/g, '');
    const suffix = match[2];
    const target = parseFloat(numStr);
    const duration = 1800;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      const formatted = current.toLocaleString('en-IN');
      setDisplay(`${formatted}${suffix}`);
      if (progress < 1) requestAnimationFrame(step);
      else setDisplay(value);
    };

    requestAnimationFrame(step);
  }, [isInView, value]);

  return <span ref={ref} className={className}>{display}</span>;
};

export default AnimatedCounter;
