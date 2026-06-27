import Navigation from './components/Navigation';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Rooms from './components/Rooms';
import Restaurant from './components/Restaurant';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Reviews from './components/Reviews';
import Business from './components/Business';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';

export default function App() {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-terracotta-500 focus:text-white focus:text-sm focus:font-sans"
      >
        Skip to main content
      </a>

      <Navigation />

      <main id="main-content">
        <Hero />
        <TrustBar />
        <About />
        <Rooms />
        <Restaurant />
        <Amenities />
        <Gallery />
        <Location />
        <Reviews />
        <Business />
        <Contact />
      </main>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
