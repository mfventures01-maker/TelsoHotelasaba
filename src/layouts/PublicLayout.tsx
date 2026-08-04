import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Hotel, PhoneCall, Utensils, Calendar, Shield, Menu, X, Sparkles, Waves } from 'lucide-react';
import { WhatsAppMenuOrderModal } from '@/components/WhatsAppMenuOrderModal';

export const PublicLayout: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col font-inter selection:bg-[#C46210] selection:text-white">
      {/* Top Contact Bar */}
      <div className="bg-[#0F172A] border-b border-[rgba(255,255,255,0.05)] py-2 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-gray-400 font-inter">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-300">
              <PhoneCall className="h-3.5 w-3.5 text-[#25D366]" /> WhatsApp Concierge & Menus:
              <a href="https://wa.me/2348131672023" target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-montserrat font-bold hover:underline">
                +2348131672023
              </a>
            </span>
            <span className="hidden md:inline text-gray-600">|</span>
            <span className="hidden md:inline text-gray-400">Asaba, Delta State, Nigeria</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-montserrat uppercase tracking-wider text-[#C46210] font-semibold flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Audited For Excellence
            </span>
          </div>
        </div>
      </div>

      {/* Primary Navigation Navbar */}
      <header className="sticky top-0 z-40 bg-[rgba(15,23,42,0.85)] backdrop-blur-md border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#C46210] to-[#9A4D0A] flex items-center justify-center text-white shadow-lg shadow-[#C46210]/20 group-hover:scale-105 transition-transform">
              <Hotel className="h-6 w-6" />
            </div>
            <div>
              <span className="font-montserrat font-black text-xl tracking-wider text-white block">
                TELSO HOTEL
              </span>
              <span className="font-montserrat text-[10px] uppercase tracking-[0.3em] text-[#C46210] block font-bold">
                ASABA • DELTA STATE
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 font-montserrat text-xs uppercase tracking-widest font-semibold text-gray-300">
            <Link to="/" className="hover:text-[#C46210] transition-colors">
              Home
            </Link>
            <Link to="/menus" className="hover:text-[#25D366] transition-colors flex items-center gap-1.5 text-[#25D366] font-bold">
              <Utensils className="h-4 w-4" /> WhatsApp Menus
            </Link>
            <a href="#properties" className="hover:text-[#C46210] transition-colors">
              Verified Suites
            </a>
            <a href="#about" className="hover:text-[#C46210] transition-colors">
              Constitutional Heritage
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              onClick={() => setWhatsappModalOpen(true)}
              variant="whatsapp"
              size="sm"
              className="text-xs"
            >
              <Utensils className="mr-1.5 h-4 w-4" /> WhatsApp Order
            </Button>

            <Button
              onClick={() => navigate('/dashboard')}
              variant="outline"
              size="sm"
              className="text-xs border-[rgba(255,255,255,0.15)] hover:border-[#C46210]"
            >
              <Shield className="mr-1.5 h-3.5 w-3.5 text-[#C46210]" /> Staff Portal
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 py-6 space-y-4 animate-fade-in">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-montserrat text-sm uppercase tracking-wider text-white hover:text-[#C46210]"
            >
              Home
            </Link>
            <Link
              to="/menus"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-montserrat text-sm uppercase tracking-wider text-[#25D366] font-bold"
            >
              WhatsApp Menus (+2348131672023)
            </Link>

            <div className="pt-2 flex flex-col gap-2">
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setWhatsappModalOpen(true);
                }}
                variant="whatsapp"
                className="w-full"
              >
                <Utensils className="mr-2 h-4 w-4" /> Direct WhatsApp Order
              </Button>

              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/dashboard');
                }}
                variant="outline"
                className="w-full"
              >
                <Shield className="mr-2 h-4 w-4 text-[#C46210]" /> Staff Access
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Body */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Modal for direct menu orders */}
      <WhatsAppMenuOrderModal open={whatsappModalOpen} onOpenChange={setWhatsappModalOpen} />
    </div>
  );
};
