import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import '../styles/Blog.css';

const blogPosts = [
  {
    id: 1,
    date: 'December 20, 2025',
    title: 'HOW SKILLED WELDERS IMPROVE PROJECT DURABILITY',
    imgSrc: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80', // Replace with local paths if preferred
    isLarge: true,
  },
  {
    id: 2,
    date: 'December 20, 2025',
    title: 'CHOOSING THE RIGHT WELDING METHOD FOR JOBS',
    imgSrc: 'https://static.vecteezy.com/system/resources/thumbnails/007/067/483/small/welder-welding-automotive-part-in-a-car-factory-photo.jpg',
    isLarge: false,
  },
  {
    id: 3,
    date: 'December 20, 2025',
    title: 'SAFETY STANDARDS WELDING PROJECT FOLLOW',
    imgSrc: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&q=80',
    isLarge: false,
  },
  {
    id: 4,
    date: 'December 20, 2025',
    title: 'ESSENTIAL WELDING TECHNIQUES FOR',
    imgSrc: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=500&q=80',
    isLarge: false,
  },
  {
    id: 5,
    date: 'December 20, 2025',
    title: 'HOW PROFESSIONAL WELDING ENSURES',
    imgSrc: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500&q=80',
    isLarge: false,
  },
];

export default function Blog() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Separate the featured long post from the grid stack items
  const featuredPost = blogPosts.find(post => post.isLarge);
  const sidePosts = blogPosts.filter(post => !post.isLarge);

  return (
    <section className="blog" id="blog" ref={containerRef}>
      <div className="blog__container">
        
        {/* Header Block */}
        <div className="blog__header">
          <div className="blog__header-left">
            <span className="blog__label">Our Blog</span>
            <h2 className="blog__main-title">
              INDUSTRY INSIGHTS WELDING <br />
              <span>TIPS AND NEWS</span>
            </h2>
          </div>
          <a href="#all-blogs" className="blog__view-all-btn">
            View All Blogs
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Structural Blog Grid Assembly */}
        <div className="blog__grid">
          
          {/* Left Column: Featured Large Card */}
          {featuredPost && (
            <motion.article 
              className="blog__card blog__card--featured"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="blog__card-media">
                <img src={featuredPost.imgSrc} alt={featuredPost.title} loading="lazy" />
                <div className="blog__card-overlay" />
              </div>
              <div className="blog__card-content">
                <time className="blog__card-date">{featuredPost.date}</time>
                <h3 className="blog__card-title">{featuredPost.title}</h3>
              </div>
            </motion.article>
          )}

          {/* Right Column: 2x2 Subgrid Matrix */}
          <div className="blog__subgrid">
            {sidePosts.map((post, index) => (
              <motion.article 
                key={post.id} 
                className="blog__card"
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 * (index + 1) }}
              >
                <div className="blog__card-media">
                  <img src={post.imgSrc} alt={post.title} loading="lazy" />
                  <div className="blog__card-overlay" />
                </div>
                <div className="blog__card-content">
                  <time className="blog__card-date">{post.date}</time>
                  <h3 className="blog__card-title">{post.title}</h3>
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}