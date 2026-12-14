import React, { useState, useEffect } from 'react';
import { FaTimes, FaShieldAlt, FaFileContract } from 'react-icons/fa';

export default function PrivacyTermsModal({ isOpen, initialTab = 'privacy', onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <div className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-forest-900 px-6 py-4 text-white">
          <h2 id="legal-modal-title" className="font-display text-lg font-bold">
            Portal Governance — Privacy & Terms
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-forest-200 hover:bg-forest-800 hover:text-white"
          >
            <FaTimes />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-forest-50 px-6">
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
              activeTab === 'privacy'
                ? 'border-forest-700 text-forest-900'
                : 'border-transparent text-slate-500 hover:text-forest-800'
            }`}
          >
            <FaShieldAlt aria-hidden="true" />
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
              activeTab === 'terms'
                ? 'border-forest-700 text-forest-900'
                : 'border-transparent text-slate-500 hover:text-forest-800'
            }`}
          >
            <FaFileContract aria-hidden="true" />
            Terms & Conditions
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-600 space-y-4">
          {activeTab === 'privacy' ? (
            <>
              <h3 className="font-display text-base font-bold text-forest-900">
                1. Citizen Data & Identity Protection
              </h3>
              <p>
                Guardians of Wildlife (VanyaRaksha) collects volunteer registration details,
                including India Identity Card (Aadhaar) numbers for Indian citizens, solely for
                forest-division identity verification and field-safety clearance. Aadhaar details
                are masked in local views and never sold or shared with third-party advertisers.
              </p>
              <h3 className="font-display text-base font-bold text-forest-900">
                2. Anonymous Wildlife Cruelty Reporting
              </h3>
              <p>
                Citizens reporting wildlife cruelty, poaching, or illegal captivity under the
                Anonymous Rescue Program may submit incidents without revealing personal identity.
                Geo-location and incident notes are routed directly to authorized rescue officers.
              </p>
              <h3 className="font-display text-base font-bold text-forest-900">
                3. Local Storage Persistence
              </h3>
              <p>
                This portal uses browser Local Storage to preserve your saved species, bookmarked
                blogs, symbolic animal adoptions, and volunteer records across sessions. You can
                clear these preferences at any time from your browser settings.
              </p>
            </>
          ) : (
            <>
              <h3 className="font-display text-base font-bold text-forest-900">
                1. Official Use & Public Information
              </h3>
              <p>
                Species population figures, program budgets, and conservation statuses published on
                this portal are compiled for public education and policy transparency under the
                Wildlife (Protection) Act, 1972.
              </p>
              <h3 className="font-display text-base font-bold text-forest-900">
                2. Volunteer Code of Conduct
              </h3>
              <p>
                Registered volunteers agree to follow all safety directives issued by State Forest
                Departments, refrain from disturbing wild habitats, and never approach injured wild
                animals without certified veterinary supervision.
              </p>
              <h3 className="font-display text-base font-bold text-forest-900">
                3. Responsible Reporting
              </h3>
              <p>
                Submitting false wildlife emergency alerts diverts critical rescue resources. Users
                agree to provide accurate descriptions to the best of their knowledge when filing
                queries or incident reports.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <button type="button" onClick={onClose} className="btn-primary">
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
