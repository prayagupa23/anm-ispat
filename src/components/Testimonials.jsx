import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80',
    quote: "The lovely team at Abhay Ispat has provided our structural projects with significant leverage. Their delivery is exceptionally professional, and their team is always attentive to our timeline demands, taking the time to match strict technical criteria.",
    authorName: 'Patrick Nawrocki',
    authorRole: 'Infrastructure Manager at BuildCorp',
  },
  {
    id: 2,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80',
    quote: "Partnering with them gave us seamless procurement transparency. Having local distribution hubs across India minimized our structural logistics delays completely and kept our factory timelines on track.",
    authorName: 'Priya Patel',
    authorRole: 'Procurement Lead at LightDash Steel',
  },
  {
    id: 3,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
    quote: "Abhay Ispat has greatly exceeded our supply expectations. The B2B dispatch communication is always excellent, the processing turnarounds are extremely quick, and the material quality grades are spot on!",
    authorName: 'Rob West',
    authorRole: 'CEO of Kingdom Industrial',
  },
  {
    id: 4,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80',
    quote: "Their TMT rebars and structural steel sections are top-tier. Exceptional customer service coupled with robust supply chain capabilities makes them our permanent B2B steel partner.",
    authorName: 'Dom Ty',
    authorRole: 'Operations Chief at Kiln & Co',
  }
];

export default function Testimonials() {
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Monitor scroll positioning to hide/show arrow navigation contextually
  const handleScrollUpdate = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    
    setShowLeftArrow(el.scrollLeft > 10);
    // Give a 5px buffer room for mathematical browser rounding discrepancies
    setShowRightArrow(el.scrollLeft < (el.scrollWidth - el.clientWidth - 5));
  };

  const scrollByDirection = (direction) => {
    const el = scrollContainerRef.current;
    if (!el) return;

    // Shift exactly by the width of one card + its gap parameter
    const cardOffsetStep = direction === 'left' ? -384 : 384; 
    el.scrollBy({ left: cardOffsetStep, behavior: 'smooth' });
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__container">
        
        {/* Header Block & Navigation Controls Combo */}
        <div className="testimonials__header">
          <div className="testimonials__header-text">
            <span className="testimonials__label">Our Partners</span>
            <h2 className="testimonials__title">
              DON'T TAKE OUR WORD FOR IT!<br />
              <span>HEAR IT FROM OUR PARTNERS.</span>
            </h2>
          </div>

          {/* Desktop Arrow Controls Controls Group */}
          <div className="testimonials__nav-controls">
            <button 
              className={`testimonials__arrow ${!showLeftArrow ? 'testimonials__arrow--disabled' : ''}`}
              onClick={() => scrollByDirection('left')}
              disabled={!showLeftArrow}
              aria-label="Scroll Left"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button 
              className={`testimonials__arrow ${!showRightArrow ? 'testimonials__arrow--disabled' : ''}`}
              onClick={() => scrollByDirection('right')}
              disabled={!showRightArrow}
              aria-label="Scroll Right"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Content viewport window */}
        <div 
          className="testimonials__track-wrapper"
          ref={scrollContainerRef}
          onScroll={handleScrollUpdate}
        >
          <div className="testimonials__track">
            {testimonialsData.map((item, index) => (
              <motion.div 
                key={item.id}
                className="testimonials__card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: [0.215, 0.610, 0.355, 1], delay: index * 0.08 }}
              >
                <div className="testimonials__card-header">
                  <img src={item.avatar} alt={item.authorName} className="testimonials__avatar" loading="lazy" />
                  <div className="testimonials__quote-icon">“</div>
                </div>
                
                <p className="testimonials__quote">"{item.quote}"</p>
                
                <div className="testimonials__footer">
                  <h4 className="testimonials__author-name">{item.authorName}</h4>
                  <p className="testimonials__author-role">{item.authorRole}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}