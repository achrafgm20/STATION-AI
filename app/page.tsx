import Header from './components/Header';
import Hero from './components/Hero';
import FeaturesShowcase from './components/FeaturesShowcase';
import HowItWorks from './components/HowItWorks';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <FeaturesShowcase />
      <HowItWorks />
      <CTASection />
      <Footer />
    </main>
  );
}

