import React from "react";
import "./index.css";
import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Hero from "./sections/Hero";
import TechMarquee from "./sections/TechMarquee";
import About from "./sections/About";
import Services from "./sections/Services";
import Work from "./sections/Work";
import Pricing from "./sections/Pricing";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Services />
        <Work />
        <Pricing />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
