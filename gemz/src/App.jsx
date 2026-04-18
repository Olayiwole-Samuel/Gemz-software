import React from 'react'
import HeroSection from "./components/layout/HeroSection.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import ServicesSection from "./components/sections/ServiceSections.jsx";
import WorkflowSection from "./components/sections/WorkflowSection.jsx";
import PortfolioSection from "./components/sections/PortfolioSection.jsx";
import CTA from "./components/ui/CTA.jsx";
import ContactUs from "./page/ContactUs.jsx";
import Footer from "./components/layout/Footer.jsx";


const App = () => {
    return (
        <div>
            <Navbar />
            <HeroSection/>
            <ServicesSection/>
            <WorkflowSection/>
            <PortfolioSection/>
            <CTA/>
            <ContactUs/>
            <Footer/>
        </div>
    )
}
export default App
