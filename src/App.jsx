
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DemoSection from './components/DemoSection';
import Features from './components/Features';
import ProductTypes from './components/ProductTypes';
import ScreenSizes from './components/ScreenSizes';
import VariantSelector from './components/VariantSelector';
import AboutAlankaara from './components/AboutAlankaara';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <DemoSection />
        <Features />
        <ProductTypes />
        <ScreenSizes />
        <VariantSelector />
        <AboutAlankaara />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
