import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './index.css';

function App() {
  return (
    <div className="bg-background min-h-screen text-gray-200 selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="py-8 text-center border-t border-white/5 bg-surface/30">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Sumit Patil. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
