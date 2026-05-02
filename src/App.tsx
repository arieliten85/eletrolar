import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Benefits } from './components/sections/Benefits';
import { Catalog } from './components/products/Catalog';
import { InstallationSection } from './components/sections/Installation';
import { Contact } from './components/sections/Contact';
import { Footer, FloatingWhatsApp } from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Catalog />
        <InstallationSection />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
