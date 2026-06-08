import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import '../styles/Products.css';

// Local asset import for the first product
import tmtBarImg from '../assets/tmtbar.jpeg';
import heroVideo from '../assets/hero-video.mp4'

// Free Pexels steel/metal videos
const STEEL_VIDEO_1 = 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbba&profile_id=164&oauth2_token_id=57447761';

const categories = ['All Products', 'Structural', 'Flat Products', 'Long Products', 'Pipes & Tubes'];

const products = [
  {
    category: 'Structural',
    name: 'TMT Rebars',
    desc: 'High-strength thermo-mechanically treated bars for RCC construction. Fe-415 to Fe-550D grades available.',
    specs: ['Fe-415', 'Fe-500D', 'Fe-550D', '8mm–40mm'],
    badge: 'Bestseller',
    stock: 'In Stock',
    imgSrc: tmtBarImg, // Updated to use the imported local image asset
    featured: false,
  },
  {
    category: 'Structural',
    name: 'MS Angles & Channels',
    desc: 'Mild steel angles, channels, and beams for structural frameworks in industrial and civil projects.',
    specs: ['25×25mm', '100×100mm', 'IS:2062'],
    stock: 'In Stock',
    imgSrc: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&q=80',
  },
  {
    category: 'Flat Products',
    name: 'HR / CR Coils',
    desc: 'Hot-rolled and cold-rolled steel coils for automotive, appliance, and fabrication industries.',
    specs: ['0.5mm–12mm', 'CR Grade', 'HR Grade'],
    stock: 'In Stock',
    imgSrc: 'https://images.unsplash.com/photo-1525785967371-87ba44b3e6cf?w=600&q=80',
  },
  {
    category: 'Pipes & Tubes',
    name: 'MS & GI Pipes',
    desc: 'Mild steel and galvanized iron pipes for water supply, gas lines, scaffolding, and agricultural use.',
    specs: ['15mm–200mm', 'IS:1239', 'GI Coated'],
    stock: 'In Stock',
    imgSrc: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80',
  },
  {
    category: 'Flat Products',
    name: 'Steel Sheets & Plates',
    desc: 'MS, HRPO, and CRCA sheets for roofing, automotive body panels, and industrial fabrication.',
    specs: ['1.5mm–25mm', 'CRCA', 'HRPO'],
    stock: 'In Stock',
    imgSrc: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80',
  },
  {
    category: 'Structural',
    name: 'Galvanized Products',
    desc: 'Corrosion-resistant galvanized steel for solar mounting, agriculture, and outdoor structures.',
    specs: ['GP/GC', 'Z275 Coating', 'IS:277'],
    badge: 'High Demand',
    stock: 'In Stock',
    imgSrc: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80',
  },
];

function ProductCard({ product, index, inView }) {
  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 + index * 0.09 }}
    >
      <div className="product-card__media">
        {product.useVideo ? (
          <video autoPlay muted loop playsInline>
            <source src={product.videoSrc} type="video/mp4" />
          </video>
        ) : (
          <img src={product.imgSrc} alt={product.name} loading="lazy" />
        )}
        <div className="product-card__media-overlay" />
        {product.badge && <div className="product-card__badge">{product.badge}</div>}
      </div>
      <div className="product-card__body">
        <div className="product-card__category">{product.category}</div>
        <div className="product-card__name">{product.name}</div>
        <div className="product-card__desc">{product.desc}</div>
        <div className="product-card__specs">
          {product.specs.map(s => (
            <span key={s} className="product-card__spec">{s}</span>
          ))}
        </div>
        <div className="product-card__footer">
          <div className="product-card__cta">
            Get Quote
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="product-card__stock">{product.stock}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeTab, setActiveTab] = useState('All Products');

  const filtered = activeTab === 'All Products'
    ? products
    : products.filter(p => p.category === activeTab);

  return (
    <section className="products" id="products">
      <div className="container">
        <div className="products__header" ref={ref}>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-label">Our Catalogue</div>
            <h2 className="products__title">Steel Products<br />We Supply</h2>
            <a className="products__view-all">
              View Full Catalogue
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </motion.div>
          <motion.p
            className="products__subtitle"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From raw rebars to precision-processed sheets, we stock and supply the full spectrum
            of steel products your project demands.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="products__tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`products__tab ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="products__grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.name} product={product} index={i} inView={inView} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Steel processing video break */}
        <motion.div
          className="products__video-break"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        >
          <video autoPlay muted loop playsInline>
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="products__video-break-overlay">
            <div className="products__video-break-content">
              <div className="products__video-break-label">Steel Processing</div>
              <div className="products__video-break-title">
                Cut-to-Size.<br />Ready to Build.
              </div>
              <div className="products__video-break-desc">
                Our in-house processing facility handles precision cutting, shearing, and
                slitting — delivering steel ready for immediate use at your project site.
              </div>
              <a href="#contact" className="btn-primary">
                Request Processing Quote
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}