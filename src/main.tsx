import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.tsx';
import { LanguageProvider } from './context/LanguageContext';
import Home from './pages/Home.tsx';

const About = lazy(() => import('./pages/About.tsx'));
const WhatWeDo = lazy(() => import('./pages/WhatWeDo.tsx'));
const Projects = lazy(() => import('./pages/Projects.tsx'));
const Countries = lazy(() => import('./pages/Countries.tsx'));
const Partnerships = lazy(() => import('./pages/Partnerships.tsx'));
const Sustainability = lazy(() => import('./pages/Sustainability.tsx'));
const KnowledgeCenter = lazy(() => import('./pages/KnowledgeCenter.tsx'));
const News = lazy(() => import('./pages/News.tsx'));
const NewsDetail = lazy(() => import('./pages/NewsDetail.tsx'));
const Procurement = lazy(() => import('./pages/Procurement.tsx'));
const Careers = lazy(() => import('./pages/Careers.tsx'));
const Contact = lazy(() => import('./pages/Contact.tsx'));
const LegalPage = lazy(() => import('./pages/LegalPage.tsx'));
const NotFound = lazy(() => import('./pages/NotFound.tsx'));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-navy-100 border-t-navy-800" role="status" aria-label="Loading" />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="what-we-do" element={<WhatWeDo />} />
              <Route path="projects" element={<Projects />} />
              <Route path="countries" element={<Countries />} />
              <Route path="partnerships" element={<Partnerships />} />
              <Route path="sustainability" element={<Sustainability />} />
              <Route path="knowledge" element={<KnowledgeCenter />} />
              <Route path="news" element={<News />} />
              <Route path="news/:id" element={<NewsDetail />} />
              <Route path="procurement" element={<Procurement />} />
              <Route path="careers" element={<Careers />} />
              <Route path="contact" element={<Contact />} />
              <Route path="terms" element={<LegalPage titleKey="footer.terms" />} />
              <Route path="privacy" element={<LegalPage titleKey="footer.privacy" />} />
              <Route path="accessibility" element={<LegalPage titleKey="footer.accessibility" />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
);
