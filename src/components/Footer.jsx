import '../styles/Footer.css';
import logo from '../assets/logo.jpeg';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
          <div className="footer__logo">            
            {/* The high-res logo image now sits cleanly outside the box, allowing full max-width scaling */}
            <img src={logo} alt="ANM Ispat" className="footer__logo-img" />
          </div>
            <p className="footer__tagline">
              An Abhay Ispat Enterprise. Premium steel distribution and processing solutions
              across India since 1999.
            </p>
            <div className="footer__social">
              {['LI', 'TW', 'FB'].map(n => (
                <a key={n} href="#" className="footer__social-icon">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect x="2" y="2" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.3"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer__col-title">Company</div>
            <ul className="footer__links">
              {['About Us', 'Our History', 'Leadership', 'Certifications', 'Careers'].map(l => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer__col-title">Products</div>
            <ul className="footer__links">
              {['TMT Bars', 'MS Pipes', 'Structural Steel', 'Sheets & Plates', 'HR / CR Coils', 'Galvanized Products'].map(l => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer__col-title">Contact</div>
            <div className="footer__contact-item">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1C4.79 1 3 2.79 3 5c0 3.5 4 8 4 8s4-4.5 4-8c0-2.21-1.79-4-4-4z" stroke="white" strokeWidth="1.3"/>
                <circle cx="7" cy="5" r="1.5" stroke="white" strokeWidth="1.3"/>
              </svg>
              <span>Mumbai, Maharashtra<br />India - 400001</span>
            </div>
            <div className="footer__contact-item">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 2h10v10H2z" stroke="white" strokeWidth="1.3" rx="1"/>
                <path d="M2 4l5 4 5-4" stroke="white" strokeWidth="1.3"/>
              </svg>
              <span>info@anmispat.com</span>
            </div>
            <div className="footer__contact-item">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 3h2.5L6 6.5 4.5 7.5a9 9 0 004 4L9.5 10l3.5 1.5V14H10C5.58 14 2 10.42 2 6V3z" stroke="white" strokeWidth="1.3" strokeLinejoin="round"/>
              </svg>
              <span>+91 98765 43210</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © 2025 <span>ANM Ispat</span>. All rights reserved. An Abhay Ispat Enterprise.
          </p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
