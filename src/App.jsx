import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Pillars from './components/Pillars';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import ProductFamily from './components/ProductFamily';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsBar />
      <Pillars />
      <HowItWorks />
      <Pricing />
      <ProductFamily />
      <FinalCTA />
      <Footer />
    </>
  );
}
