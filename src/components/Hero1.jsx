import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import '../styles/Hero1.css';
import heroVideo from '../assets/hero-video.mp4';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1], delay },
});

const stats = [
  { value: '25+', label: 'Years Experience' },
  { value: '500+', label: 'Clients Served' },
  { value: 'Pan India', label: 'Distribution' },
];

export default function Hero() {
  const heroRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: -9999, y: -9999, opacity: 0 });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e) => {
      const rect = hero.getBoundingClientRect();
      setGlowPos({ 
        x: e.clientX - rect.left, 
        y: e.clientY - rect.top, 
        opacity: 1 
      });
    };
    
    const handleMouseLeave = () => setGlowPos(p => ({ ...p, opacity: 0 }));
    
    hero.addEventListener('mousemove', handleMouseMove);
    hero.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      hero.removeEventListener('mousemove', handleMouseMove);
      hero.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Orange mouse glow tracker */}
      <div
        className="hero__mouse-glow"
        style={{ left: glowPos.x, top: glowPos.y, opacity: glowPos.opacity }}
      />

      {/* The Tilt Wrapper now encompasses both background and content layers.
        transformStyle="preserve-3d" allows children to position themselves on the Z-axis.
      */}
      <Tilt
        className="hero__tilt-wrapper"
        tiltMaxAngleX={6}
        tiltMaxAngleY={6}
        perspective={1200}
        glareEnable={true}
        glareMaxOpacity={0.05}
        glareColor="rgba(241,101,26,0.3)"
        glarePosition="all"
        scale={1.02}
        transitionSpeed={2000}
        gyroscope={false}
        transformStyle="preserve-3d"
      >
        {/* LAYER 1: Deep Background Video (-50px depth) */}
        <div className="hero__bg-video" style={{ transform: 'translateZ(-50px)' }}>
          <video autoPlay muted loop playsInline>
            <source src={heroVideo} type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-workers-in-a-factory-at-work-5071-large.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Outer structural layout container */}
        <div className="hero__container">
          
          {/* LAYER 2: Left Content Box (+40px floating depth) */}
          <div className="hero__content" style={{ transform: 'translateZ(40px)' }}>
            <motion.div className="hero__enterprise-label" {...fadeUp(0.1)}>
              An Abhay Ispat Enterprise
            </motion.div>

            <motion.h1 className="hero__heading" {...fadeUp(0.2)}>
              POWERING INDIA'S
              <span>STEEL SUPPLY</span>
              CHAIN
            </motion.h1>

            <motion.p className="hero__subheading" {...fadeUp(0.35)}>
              Premium steel distribution and processing solutions trusted across India.
              Built on 25+ years of market expertise.
            </motion.p>

            <motion.div className="hero__actions" {...fadeUp(0.45)}>
              <a href="#contact" className="btn-primary">
                Partner With Us
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#products" className="btn-secondary">Explore Products</a>
            </motion.div>

            <motion.div className="hero__divider" {...fadeUp(0.55)} />

            <motion.div className="hero__trust-row" {...fadeUp(0.6)}>
              <span className="hero__trust-item">ISO Certified</span>
              <span className="hero__trust-item">Pan India Network</span>
              <span className="hero__trust-item">B2B Specialists</span>
            </motion.div>
          </div>

          {/* LAYER 3: Right Content Box (+80px aggressive depth wrapper) */}
          <motion.div
            className="hero__right"
            style={{ transform: 'translateZ(80px)', transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >
            <div className="hero__stat-cards">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="hero__stat-card"
                  /* Each subsequent card steps slightly forward in 3D space */
                  style={{ transform: `translateZ(${20 + i * 20}px)` }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="hero__stat-value">{s.value}</div>
                  <div className="hero__stat-label">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Scroll indicator */}
            <motion.div
              className="hero__scroll-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <div className="hero__scroll-line" />
              <span>Scroll</span>
            </motion.div>
          </motion.div>
          
        </div>
      </Tilt>
    </section>
  );
}