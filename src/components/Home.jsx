import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar1 from "./Navbar1";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import CollectionsSection from "./CollectionsSection";
import AboutSection from "./AboutSection";
import TestimonialsSection from "./TestimonialsSection";
import NewsletterSection from "./NewsletterSection";
import Footer from "./Footer";

function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount] = useState(0);
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing with: ${email}`);
    setEmail("");
  };

  return (
    <div className="App overflow-x-hidden bg-neutral-50">
      <Navbar1
        isScrolled={isScrolled}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        cartCount={cartCount}
      />
      <HeroSection />
      <FeaturesSection />
      <CollectionsSection navigate={navigate} />
      <AboutSection />
      <TestimonialsSection />
      <NewsletterSection
        email={email}
        setEmail={setEmail}
        handleNewsletterSubmit={handleNewsletterSubmit}
      />
      <Footer />
    </div>
  );
}

export default Home;