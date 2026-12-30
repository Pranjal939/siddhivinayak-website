import React from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import BannerSlider from './components/BannerSlider';
import FeatureCards from './components/FeatureCards';
import DivisionCards from './components/DivisionCards';
import AboutSection from './components/AboutSection';
import StatsBar from './components/StatsBar';
import ServicesSection from './components/ServicesSection';
import MaintenanceSection from './components/MaintenanceSection';
import TeamSection from './components/TeamSection';
import PartnersSection from './components/PartnersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <BannerSlider />
      <FeatureCards />
      <DivisionCards />
      <AboutSection />
      <StatsBar />
      <ServicesSection />
      <MaintenanceSection />
      <TeamSection />
      <PartnersSection />
      <ContactSection />
      <Footer />
    </>
  );
}

export default App;
