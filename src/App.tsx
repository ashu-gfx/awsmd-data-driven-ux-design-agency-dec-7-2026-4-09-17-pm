/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import KineticTypographySection from './components/KineticTypographySection';
import CapabilitiesBento from './components/CapabilitiesBento';
import CaseStudiesSection from './components/CaseStudiesSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [selectedScope, setSelectedScope] = useState('UI/UX Design');

  const scrollToSection = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquiryIntent = (scopeLabel: string) => {
    if (scopeLabel.includes('Machine') || scopeLabel.includes('AI')) {
      setSelectedScope('AI Automation');
    } else if (scopeLabel.includes('Brand')) {
      setSelectedScope('Branding');
    } else if (scopeLabel.includes('3D') || scopeLabel.includes('Development')) {
      setSelectedScope('3D & WebGL');
    } else {
      setSelectedScope('UI/UX Design');
    }
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#ECECEC] text-[#0A0A0A]">
      <Navbar onNavigate={scrollToSection} />

      <main>
        <HeroSection
          onStartProject={() => scrollToSection('contact')}
          onExploreWork={() => scrollToSection('work')}
        />

        <KineticTypographySection onContactClick={() => scrollToSection('contact')} />

        <CapabilitiesBento onSelectCapability={handleInquiryIntent} />

        <CaseStudiesSection onRequestSimilar={handleInquiryIntent} />
      </main>

      <ContactFooter selectedScope={selectedScope} onNavigate={scrollToSection} />
    </div>
  );
}
