/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {CertificateModal} from './components/CertificateModal';
import {HeroSection} from './components/HeroSection';
import {PortfolioSections} from './components/PortfolioSections';
import {ProjectModal} from './components/ProjectModal';
import {QuickIntroModal} from './components/QuickIntroModal';
import {type CertificateItem, type ProjectItem} from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(
    null,
  );
  const [introOpen, setIntroOpen] = useState(false);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f8faf9] text-[#141918]">
      <HeroSection onOpenIntro={() => setIntroOpen(true)} />
      <PortfolioSections
        onSelectProject={(project) => setSelectedProject(project)}
        onSelectCertificate={(certificate) => setSelectedCertificate(certificate)}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
      <QuickIntroModal open={introOpen} onClose={() => setIntroOpen(false)} />
    </main>
  );
}
