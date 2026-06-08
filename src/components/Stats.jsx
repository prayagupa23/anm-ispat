import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import '../styles/Stats.css';

function useCounter(target, inView, duration = 2000) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const numeric = parseInt(target.toString().replace(/\D/g, ''), 10);
    if (!numeric) return;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(ease * numeric));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);
  return value;
}

const statsData = [
  { value: 25, suffix: '+', label: 'Years Experience', prefix: '' },
  { value: 500, suffix: '+', label: 'Clients Served', prefix: '' },
  { value: 100000, suffix: '+', label: 'MT Steel Processed', prefix: '' },
  { value: null, label: 'Pan India Network', isText: true },
];

function StatItem({ stat, inView, index }) {
  const count = useCounter(stat.value || 0, inView && !stat.isText);

  const display = stat.isText
    ? 'Pan India'
    : count >= 1000
    ? count.toLocaleString('en-IN')
    : count;

  return (
    <motion.div
      className="stat-item"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
    >
      <div className="stat-item__value">
        {stat.prefix}{display}
        {!stat.isText && <span className="orange">{stat.suffix}</span>}
      </div>
      <div className="stat-item__label">{stat.label}</div>
      <div className="stat-item__line" />
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="stats" id="stats">
      <div className="container stats__inner">
        <motion.div
          ref={ref}
          className="stats__header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="stats__eyebrow">Our Track Record</div>
          <h2 className="stats__heading">Built on Decades of<br />Steel Industry Leadership</h2>
        </motion.div>

        <div className="stats__grid">
          {statsData.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} inView={inView} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
