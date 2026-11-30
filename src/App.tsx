/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { portfolioData } from './data';
import { Navbar } from './components/layout/Navbar';
import { ContactFooter } from './components/layout/ContactFooter';
import { HeroSection } from './components/sections/HeroSection';
import { AboutPanel } from './components/sections/AboutPanel';
import { TechnologiesSection } from './components/sections/TechnologiesSection';
import { DesignsSection } from './components/sections/DesignsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import {
  DetailModal,
  type ModalSelection,
} from './components/shared/DetailModal';

export default function App() {
  const [modalSelection, setModalSelection] = useState<ModalSelection>(null);

  return (
    <div className="min-h-screen">
      <Navbar profile={portfolioData.profile} />

      <main className="mx-auto max-w-[1160px] space-y-6 px-4 py-7 sm:px-8 sm:py-10">
        {/* A. Large Full-Width Hero Banner */}
        <HeroSection profile={portfolioData.profile} />

        {/* B. First Row: About Me & Technologies (Two Equal Panels) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          <AboutPanel profile={portfolioData.profile} />
          <TechnologiesSection techGroups={portfolioData.techGroups} />
        </div>

        {/* C. Full-Width Row: My Designs */}
        <DesignsSection
          designs={portfolioData.designs}
          onSelectDesign={(item) =>
            setModalSelection({ kind: 'design', item })
          }
        />

        {/* D. Full-Width Row: My Projects */}
        <ProjectsSection
          projects={portfolioData.projects}
          onSelectProject={(item) =>
            setModalSelection({ kind: 'project', item })
          }
          onWatchDemo={(item) =>
            setModalSelection({ kind: 'project', item, startInVideo: true })
          }
        />

        {/* E. Bottom Row: Contact Panel */}
        <ContactFooter profile={portfolioData.profile} />
      </main>

      <DetailModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
      />
    </div>
  );
}
