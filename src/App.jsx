import './styles/global.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Hero1 from './components/Hero1';
import TrustedBy from './components/TrustedBy';
import WhyANM from './components/WhyANM';
import Products from './components/Products';
import Industries from './components/Industries';
import Stats from './components/Stats';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* <Hero1/> */}
        <TrustedBy />
        <WhyANM />
        <Products />
        <Industries />
        <Stats />
        <Blog/>
        <CTA />
        <Testimonials/>
      </main>
      <Footer />
    </>
  );
}
