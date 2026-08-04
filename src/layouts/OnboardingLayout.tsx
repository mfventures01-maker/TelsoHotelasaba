import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Rocket, Shield } from 'lucide-react';

export const OnboardingLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col font-inter selection:bg-[#C46210]">
      <header className="bg-slate-900 border-b border-slate-800 p-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Rocket className="h-6 w-6 text-[#C46210]" />
            <span className="font-montserrat font-bold text-lg">Genesis Onboarding</span>
          </Link>
          <div className="flex items-center gap-2 text-xs text-gray-400 font-montserrat uppercase tracking-wider">
            <Shield className="h-4 w-4 text-[#C46210]" /> Superadmin Exclusive (Role Level 100)
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};
