import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaArrowLeft } from 'react-icons/fa';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-100 text-forest-800">
        <FaLeaf className="h-8 w-8" />
      </span>
      <h1 className="mt-5 font-display text-4xl font-extrabold text-forest-900">
        404 — Trail Not Found
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The conservation page you are looking for doesn&apos;t exist or may have moved.
      </p>
      <Link to="/" className="btn-primary mt-6">
        <FaArrowLeft /> Return to Save Wildlife Dashboard
      </Link>
    </div>
  );
}
