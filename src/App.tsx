import React from 'react';
import { DotField } from './components/DotField';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ContactSection } from './sections/ContactSection';

export const App: React.FC = () => {
  return (
    <main className="relative min-h-screen bg-[#0C0C0C] text-white overflow-x-clip selection:bg-[#BBCCD7] selection:text-[#0C0C0C]">
      {/* Global Interactive WebGL DotField Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DotField
          gradientFrom="#38BDF8"
          gradientTo="#9333EA"
          glowColor="#FFFFFF"
          dotRadius={1.4}
          dotSpacing={16}
          cursorRadius={220}
          bulgeStrength={0.5}
          glowRadius={160}
          glowIntensity={0.8}
          baseOpacity={0.3}
          waveAmplitude={3}
          speed={0.7}
          sparkle={true}
          interactive={true}
          holdToZoom={false}
          className="opacity-75"
        />
      </div>

      {/* Main Content Layers */}
      <div className="relative z-10">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactSection />
      </div>
    </main>
  );
};

export default App;
