import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCube, Autoplay, Pagination } from 'swiper/modules';

// Import Swiper core styles
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import '../styles/Hero.css';

// Import local image assets
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';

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

const slidesData = [
  {
    image: img1,
    title1: "POWERING INDIA'S",
    titleSpan: "STEEL SUPPLY",
    title2: "CHAIN"
  },
  {
    image: img2,
    title1: "PRECISION ROLLED",
    titleSpan: "INDUSTRIAL QUALITY",
    title2: "METALS"
  },
  {
    image: img3,
    title1: "TRUSTED BULK",
    titleSpan: "B2B LOGISTICS",
    title2: "NETWORK"
  }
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

      {/* Swiper 3D Cube Container */}
      <Swiper
        modules={[EffectCube, Autoplay, Pagination]}
        effect={'cube'}
        grabCursor={true}
        speed={1200}
        cubeEffect={{
          shadow: true,
          slideShadows: true,
          shadowOffset: 20,
          shadowScale: 0.94,
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        className="hero__swiper"
      >
        {slidesData.map((slide, idx) => (
          <SwiperSlide key={idx} className="hero__slide">
            {/* Background Texture Graphic */}
            <div 
              className="hero__bg-image" 
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="hero__overlay" />
            <div className="hero__grid-pattern" />

            {/* Layout content container matches structure exactly */}
            <div className="hero__container">
              {/* LEFT: Heading and labels matching typography of image_ce1d8e.png */}
              <div className="hero__content">
                <motion.div className="hero__enterprise-label" {...fadeUp(0.1)}>
                  An Abhay Ispat Enterprise
                </motion.div>

                <motion.h1 className="hero__heading" {...fadeUp(0.2)}>
                  {slide.title1}
                  <span>{slide.titleSpan}</span>
                  {slide.title2}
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

              {/* RIGHT: High industrial statistical cards block */}
              <motion.div
                className="hero__right"
                initial={{ opacity: 0, x: 48 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              >
                <div className="hero__stat-cards">
                  {stats.map((s, i) => (
                    <motion.div
                      key={s.label}
                      className="hero__stat-card"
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
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}