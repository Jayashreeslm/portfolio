/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { CustomCursor } from './components/CustomCursor';
import { ActiveModalContent, DetailModal } from './components/DetailModal';
import { ExperienceGallery } from './components/ExperienceGallery';
import { LenisScrollWrapper } from './components/LenisScrollWrapper';
import { NameHeroSection } from './components/NameHeroSection';
import { Navbar } from './components/Navbar';
import { ResumeBentoGrid } from './components/ResumeBentoGrid';
import { StorySequence } from './components/StorySequence';
import { WebGLDepthField } from './components/WebGLDepthField';

export default function App() {
  const [modalContent, setModalContent] = useState<ActiveModalContent>(null);

  return (
    <LenisScrollWrapper>
      <div className="bg-calm-blue-canvas relative min-h-screen text-[#F1F5F9]">
        {/* GPU-accelerated WebGL 2.5D bokeh depth backdrop */}
        <WebGLDepthField />

        {/* Pointer-reactive custom cursor (desktop fine pointer only) */}
        <CustomCursor />

        <div className="relative z-10">
          <Navbar onOpenResume={() => setModalContent({ type: 'resume' })} />

          <main>
            {/* 1. First: Name Header Opening Stage */}
            <NameHeroSection onOpenResume={() => setModalContent({ type: 'resume' })} />

            {/* 2. Second: Three-Image Lenis Scroll Transition */}
            <StorySequence />

            {/* 3. Third: Experience, Credentials & Contact Details */}
            <ExperienceGallery
              onSelectMilestone={(item) => setModalContent({ type: 'milestone', item })}
            />

            <ResumeBentoGrid
              onSelectCertification={(item) => setModalContent({ type: 'certification', item })}
              onOpenResume={() => setModalContent({ type: 'resume' })}
            />
          </main>

          <ContactFooter />
        </div>

        <DetailModal
          content={modalContent}
          onClose={() => setModalContent(null)}
        />
      </div>
    </LenisScrollWrapper>
  );
}
