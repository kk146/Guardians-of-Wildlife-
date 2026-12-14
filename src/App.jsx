import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivacyTermsModal from './components/PrivacyTermsModal';
import SavedDrawer from './components/SavedDrawer';
import HomePage from './pages/HomePage';
import WildlifePage from './pages/WildlifePage';
import ProgramPage from './pages/ProgramPage';
import ProgramDetailPage from './pages/ProgramDetailPage';
import JoinTeamPage from './pages/JoinTeamPage';
import BlogPage from './pages/BlogPage';
import ContactUsPage from './pages/ContactUsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const [legalModal, setLegalModal] = useState({ open: false, tab: 'privacy' });
  const [savedOpen, setSavedOpen] = useState(false);

  const openLegal = (tab = 'privacy') => setLegalModal({ open: true, tab });
  const closeLegal = () => setLegalModal((prev) => ({ ...prev, open: false }));

  return (
    <div className="flex min-h-screen flex-col bg-earth-50 text-slate-800">
      <Navbar onOpenSaved={() => setSavedOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wildlife" element={<WildlifePage />} />
          <Route path="/programs" element={<ProgramPage />} />
          <Route path="/programs/:id" element={<ProgramDetailPage />} />
          <Route path="/join-team" element={<JoinTeamPage onOpenLegal={openLegal} />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer onOpenLegal={openLegal} />

      <PrivacyTermsModal
        isOpen={legalModal.open}
        initialTab={legalModal.tab}
        onClose={closeLegal}
      />

      <SavedDrawer isOpen={savedOpen} onClose={() => setSavedOpen(false)} />
    </div>
  );
}
