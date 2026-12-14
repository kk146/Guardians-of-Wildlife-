import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaLeaf,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaFileContract,
} from 'react-icons/fa';

export default function Footer({ onOpenLegal }) {
  return (
    <footer className="bg-forest-900 text-forest-100 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-700 text-forest-100">
                <FaLeaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-white">Guardians of Wildlife</h2>
                <p className="text-xs text-forest-300">VanyaRaksha National Portal</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-forest-200/90">
              Empowering citizens with transparent data on wildlife conservation, endangered &
              extinct species, national protection programs, and community-led eco-stewardship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-forest-300">
              Explore Portal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Save Wildlife Dashboard
                </Link>
              </li>
              <li>
                <Link to="/wildlife" className="hover:text-white transition">
                  Wildlife Directory & Charts
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-white transition">
                  Government Programs
                </Link>
              </li>
              <li>
                <Link to="/join-team" className="hover:text-white transition">
                  Join Volunteer Team
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition">
                  Conservation Blogs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact Us & FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-forest-300">
              Official Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-forest-200">
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-forest-400" aria-hidden="true" />
                <span>Indira Paryavaran Bhawan, Jor Bagh Road, New Delhi - 110003</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="shrink-0 text-forest-400" aria-hidden="true" />
                <span>Toll-Free Rescue: 1800-11-9453</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="shrink-0 text-forest-400" aria-hidden="true" />
                <span>helpdesk@vanyaraksha.gov.in</span>
              </li>
            </ul>
          </div>

          {/* Policies & Legal */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-forest-300">
              Governance & Policies
            </h3>
            <p className="mt-4 text-sm text-forest-200/90">
              Protected under the Wildlife (Protection) Act, 1972 and Biological Diversity Act, 2002.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="inline-flex items-center gap-2 text-left text-sm font-medium text-forest-200 hover:text-white transition"
              >
                <FaShieldAlt className="text-forest-400" aria-hidden="true" />
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="inline-flex items-center gap-2 text-left text-sm font-medium text-forest-200 hover:text-white transition"
              >
                <FaFileContract className="text-forest-400" aria-hidden="true" />
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-forest-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-forest-300">
          <p>© {new Date().getFullYear()} Guardians of Wildlife (VanyaRaksha). All rights reserved.</p>
          <p>Built for Public Awareness, Ecosystem Conservation & Citizen Participation.</p>
        </div>
      </div>
    </footer>
  );
}
