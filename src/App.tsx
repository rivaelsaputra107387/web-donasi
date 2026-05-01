/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Programs from './components/Programs';
import Donation from './components/Donation';
import HowItWorks from './components/HowItWorks';
import ImpactDetail from './components/ImpactDetail';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#020D0D] min-h-screen text-slate-200 selection:bg-emerald-500/30 border-8 border-[#041E1E] relative overflow-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <WhyChooseUs />
      <Programs />
      <Donation />
      <HowItWorks />
      <ImpactDetail />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}
