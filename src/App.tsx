/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { SmoothScrollProvider } from './components/SmoothScroll';
import { PageTransition } from './components/PageTransition';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { InsightsArticlePage } from './pages/ImageLedPages';
import { HomePage } from './pages/HomePage';
import { LearningClassesPage } from './pages/LearningClassesPage';
import { HealthWellbeingPage } from './pages/HealthWellbeingPage';
import { SkillsActivitiesPage } from './pages/SkillsActivitiesPage';
import { SafetyPreparednessPage } from './pages/SafetyPreparednessPage';
import { HeritageValuesPage } from './pages/HeritageValuesPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { HallOfFamePage } from './pages/HallOfFamePage';
import { OurPartnersPage } from './pages/OurPartnersPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { InsightsPage } from './pages/InsightsPage';
import { ImpactPage } from './pages/ImpactPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPoliciesPage } from './pages/LegalPoliciesPage';

const ArticleRoute: React.FC = () => {
  const { slug } = useParams();
  return <InsightsArticlePage slug={slug} />;
};

const DevGridOverlay: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        event.key.toLowerCase() !== 'g' ||
        target?.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')
      ) {
        return;
      }
      setVisible((current) => !current);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!import.meta.env.DEV || !visible) return null;
  return (
    <div className="grid-overlay" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <span className="grid-overlay__column" key={index} />
      ))}
    </div>
  );
};

const AppShell: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Header />
      <div className="flex-1">
        <PageTransition>
          {(displayLocation) => (
            <Routes location={displayLocation}>
              <Route path="/" element={<HomePage />} />
              <Route path="/learning" element={<LearningClassesPage />} />
              <Route path="/health" element={<HealthWellbeingPage />} />
              <Route path="/activities" element={<SkillsActivitiesPage />} />
              <Route path="/safety" element={<SafetyPreparednessPage />} />
              <Route path="/heritage" element={<HeritageValuesPage />} />
              <Route path="/about" element={<OurStoryPage />} />
              <Route path="/leadership" element={<LeadershipPage />} />
              <Route path="/people" element={<LeadershipPage />} />
              <Route path="/hall-of-fame" element={<HallOfFamePage />} />
              <Route path="/students" element={<HallOfFamePage />} />
              <Route path="/top-students" element={<HallOfFamePage />} />
              <Route path="/partners" element={<OurPartnersPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/insights/:slug" element={<ArticleRoute />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admissions" element={<AdmissionsPage />} />
              <Route path="/legal/:type" element={<LegalPoliciesPage />} />
              <Route path="/legal" element={<Navigate to="/legal/privacy" replace />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          )}
        </PageTransition>
      </div>
      <Footer />
      <CookieBanner />
      <DevGridOverlay />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <AppShell />
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
