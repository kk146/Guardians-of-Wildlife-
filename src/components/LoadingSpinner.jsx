import React from 'react';

export default function LoadingSpinner({ label = 'Loading conservation data...' }) {
  return (
    <div role="status" className="flex flex-col items-center justify-center py-16 text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-forest-200 border-t-forest-700" />
      <p className="mt-3 text-sm font-medium text-forest-800">{label}</p>
    </div>
  );
}
