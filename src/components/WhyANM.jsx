import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import '../styles/WhyANM.css';

const cards = [
  {
    num: '01',
    title: 'Distribution Excellence',
    desc: 'Our pan-India logistics network ensures timely delivery of steel products to your project site, eliminating supply chain disruptions and keeping your operations running.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" stroke="#234680" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="5.5" cy="18.5" r="1.5" stroke="#234680" strokeWidth="1.5"/>
        <circle cx="18.5" cy="18.5" r="1.5" stroke="#234680" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Steel Processing Expertise',
    desc: 'From precision cutting to custom fabrication, our processing capabilities transform raw steel into ready-to-use components tailored to your exact specifications.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="8" width="20" height="3" rx="1" stroke="#234680" strokeWidth="1.5"/>
        <rect x="2" y="13" width="20" height="3" rx="1" stroke="#234680" strokeWidth="1.5"/>
        <path d="M7 8V6M12 8V4M17 8V6" stroke="#234680" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 16v2M12 16v4M17 16v2" stroke="#234680" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Market Knowledge',
    desc: '25+ years of deep market expertise gives our clients a competitive edge — from price intelligence to product selection and strategic procurement planning.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 17l4-4 4 4 4-6 4 3" stroke="#234680" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="2" y="3" width="20" height="18" rx="1" stroke="#234680" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

function Card({ card, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className="why__card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
    >
      <div className="why__card-number">{card.num}</div>
      <div className="why__card-icon">{card.icon}</div>
      <h3 className="why__card-title">{card.title}</h3>
      <p className="why__card-desc">{card.desc}</p>
      <div className="why__card-link">
        Learn More
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </motion.div>
  );
}

export default function WhyANM() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section className="why" id="about-us">
      <div className="container">
        <motion.div
          ref={headerRef}
          className="why__header"
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-label">Why Choose Us</div>
          <h2 className="why__title">Why ANM Ispat</h2>
          <p className="why__subtitle">
            Three decades of steel industry expertise, backed by infrastructure that delivers.
          </p>
        </motion.div>

        <div className="why__cards">
          {cards.map((card, i) => (
            <Card key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
