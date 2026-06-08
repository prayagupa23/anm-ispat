import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import '../styles/Industries.css';

const industries = [
  {
    name: 'Infrastructure',
    desc: 'Supplying structural steel for roads, bridges, ports and urban development projects.',
    bg: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    icon: '🏗',
  },
  {
    name: 'Warehousing',
    desc: 'Pre-engineered steel structures for modern logistics and storage facilities.',
    bg: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&q=80',
    icon: '🏭',
  },
  {
    name: 'Automotive',
    desc: 'High-grade steel solutions for automotive manufacturing and components.',
    bg: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&q=80',
    icon: '🚗',
  },
  {
    name: 'Solar Energy',
    desc: 'Galvanized mounting structures for solar panel installation at scale.',
    bg: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80',
    icon: '☀',
  },
  {
    name: 'Agriculture',
    desc: 'Durable steel structures for irrigation systems and agricultural facilities.',
    bg: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80',
    icon: '🌾',
  },
  {
    name: 'Industrial Mfg',
    desc: 'Precision steel components for heavy industrial manufacturing operations.',
    bg: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80',
    icon: '⚙',
  },
];

export default function Industries() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="industries" id="industries">
      <div className="container">
        <div className="industries__header">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-label" style={{ color: 'var(--steel-blue)' }}>
              Sectors We Power
            </div>
            <h2 className="industries__title">Industries<br />We Serve</h2>
          </motion.div>
          <motion.p
            className="industries__subtitle"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From infrastructure to renewable energy, we deliver the steel backbone
            that powers India's fastest-growing industries.
          </motion.p>
        </div>

        <div className="industries__grid">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              className="industry-card"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.08 }}
            >
              <div
                className="industry-card__image"
                style={{ backgroundImage: `url(${ind.bg})` }}
              />
              <div className="industry-card__overlay" />
              <div className="industry-card__content">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1L15 8L8 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M1 8h14" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="industry-card__name">{ind.name}</div>
                <div className="industry-card__desc">{ind.desc}</div>
                <div className="industry-card__arrow">
                  View Applications
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
