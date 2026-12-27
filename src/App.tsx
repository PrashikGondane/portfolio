import { ReactLenis } from 'lenis/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { AboutSkills } from './components/AboutSkills';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        smoothWheel: true,
        anchors: true,
      }}
    >
      <div className="min-h-screen bg-[#0D0D0D] text-[#F2F0EB]">
        <Navbar />

        <main>
          <Hero />
          <Projects />
          <Timeline />
          <AboutSkills />
        </main>

        <ContactFooter />
      </div>
    </ReactLenis>
  );
}

export default App;
