import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  FaLeaf,
  FaBars,
  FaTimes,
  FaHeart,
  FaPhoneAlt,
  FaShieldAlt,
} from 'react-icons/fa';

const NAV_LINKS = [
  { to: '/', label: 'Save Wildlife' },
  { to: '/wildlife', label: 'Wildlife' },
  { to: '/programs', label: 'Programs' },
  { to: '/join-team', label: 'Join Team' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar({ onOpenSaved }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { favoriteSpecies, favoriteBlogs, adoptedSpecies } = useSelector((state) => state.user);
  const savedCount = favoriteSpecies.length + favoriteBlogs.length + adoptedSpecies.length;

  return (
    <header className="sticky top-0 z-40 border-b border-forest-100 bg-white/95 backdrop-blur-md shadow-sm">
      {/* Top Government Helpline Strip */}
      <div className="bg-forest-900 text-forest-100 text-xs py-1.5 px-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FaShieldAlt className="text-forest-400" aria-hidden="true" />
            <span>National Wildlife Conservation & Biodiversity Portal — Govt. of India Initiative</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:1800119453"
              className="inline-flex items-center gap-1.5 font-semibold text-amber-300 hover:text-amber-200"
            >
              <FaPhoneAlt className="text-[11px]" aria-hidden="true" />
              24/7 Wildlife Rescue Helpline: 1800-11-9453
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 text-forest-200 shadow-sm transition group-hover:bg-forest-700">
            <FaLeaf className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-extrabold text-forest-900">
              Guardians of Wildlife
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-forest-600">
              VanyaRaksha Portal
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-forest-100 text-forest-900'
                    : 'text-slate-600 hover:bg-forest-50 hover:text-forest-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Saved / Favorites + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSaved}
            aria-label={`Open saved items (${savedCount})`}
            className="relative inline-flex items-center gap-2 rounded-lg border border-forest-200 bg-forest-50 px-3 py-2 text-sm font-semibold text-forest-800 transition hover:bg-forest-100"
          >
            <FaHeart className="text-amberAlert-500" aria-hidden="true" />
            <span className="hidden sm:inline">Saved</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-forest-800 px-1.5 text-xs font-bold text-white">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-forest-50 md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-forest-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-forest-100 text-forest-900'
                      : 'text-slate-700 hover:bg-forest-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
