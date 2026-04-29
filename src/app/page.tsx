import Hero from '@/components/Hero';
import Platform from '@/components/Platform';
import Programs from '@/components/Programs';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import CTABanner from '@/components/CTABanner';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <Platform />
      <Programs />
      <HowItWorks />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
    </main>
  );
}
