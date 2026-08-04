import React from 'react';

export const LoadingSpinner: React.FC<{ message?: string }> = ({ message = 'Loading CARSS Certified Data...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 space-y-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-[rgba(255,255,255,0.08)]" />
        <div className="absolute inset-0 rounded-full border-4 border-t-[#C46210] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
        <div className="absolute inset-2 rounded-full border-2 border-t-[#25D366] border-r-transparent border-b-transparent border-l-transparent animate-spin-slow" />
      </div>
      <p className="font-montserrat text-xs uppercase tracking-[0.25em] text-[#C46210] font-semibold animate-pulse">
        {message}
      </p>
    </div>
  );
};
