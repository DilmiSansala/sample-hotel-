import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import RoomsSection from '../components/RoomsSection';
import ServicesSection from '../components/ServicesSection';
import GallerySection from '../components/GallerySection';
import LocationSection from '../components/LocationSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

const Home = () => {
    return (
        <div className="min-h-screen bg-stone-50 text-gray-800">
            <Navbar />
            <main>
                <Hero />
                <AboutSection />
                <RoomsSection />
                <ServicesSection />
                <GallerySection />
                <LocationSection />
                <ContactSection />
            </main>
            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default Home;
