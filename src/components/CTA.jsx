import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import '../styles/CTA.css';

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="cta" id="contact">
      {/* Structural background layers matching image_cf18b2.png */}
      <div className="cta__stripe-pattern" />
      <div className="cta__spotlight" />
      <div className="cta__line-top" />

      <div className="container">
        <motion.div
          ref={ref}
          className="cta__inner"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cta__label">Get In Touch</div>

          <h2 className="cta__heading">
            READY TO STRENGTHEN<br />YOUR SUPPLY CHAIN?
          </h2>

          <p className="cta__subheading">
            Partner with ANM Ispat for reliable steel distribution and processing solutions.
            Our team is ready to support your next project.
          </p>

          <div className="cta__actions">
            <motion.a
              href="mailto:contact@anmispat.com"
              className="cta__btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              CONTACT SALES
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.a>
            <motion.button
              className="cta__btn-outline"
              whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.06)' }}
              whileTap={{ scale: 0.98 }}
            >
              REQUEST QUOTE
            </motion.button>
          </div>

          <div className="cta__bottom">
            {['Pan India Delivery', 'Competitive Pricing', '25+ Years Trusted'].map(f => (
              <div key={f} className="cta__feature">
                <div className="cta__feature-dot" />
                {f}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}