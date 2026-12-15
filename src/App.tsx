import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Solutions } from './components/Solutions';
import { Ecosystem } from './components/Ecosystem';
import { HowWeBuild } from './components/HowWeBuild';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0F1715] text-[#16221F] flex flex-col font-sans selection:bg-[#FF6B35] selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Solutions />
        <Ecosystem />
        <HowWeBuild />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
