import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import InternetPlans from './components/InternetPlans';
import MobilePlans from './components/MobilePlans';
import Benefits from './components/Benefits';
import CoverageForm from './components/CoverageForm';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <InternetPlans />
      <MobilePlans />
      <Benefits />
      <CoverageForm />
      <WhyChoose />
      <Testimonials />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;