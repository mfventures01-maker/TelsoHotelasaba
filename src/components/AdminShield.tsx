import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Shield, LogOut, Key, Mail, User, CheckCircle2, RefreshCw } from 'lucide-react';

export const AdminShield: React.FC = () => {
  const navigate = useNavigate();
  const { user, login, loginWithPin, logout, isAuthenticated, roleLevel, setDemoUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pin, setPin] = useState('');
  const [phone, setPhone] = useState('+2348131672023');
  const [authMode, setAuthMode] = useState<'email' | 'pin'>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      if (authMode === 'email') {
        await login(email, password || 'password');
        if (roleLevel === 100) {
          navigate('/superadmin');
        } else {
          navigate('/dashboard');
        }
      } else {
        await loginWithPin(pin, phone);
        navigate('/dashboard');
      }
      setIsOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchPersona = (role: 'superadmin' | 'ceo' | 'manager' | 'staff') => {
    setDemoUser(role);
    setIsOpen(false);
    if (role === 'superadmin') {
      navigate('/superadmin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <>
      {/* Floating Shield Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-[#0F172A] border border-[#C46210]/40 shadow-2xl hover:scale-110 transition-all duration-300 glass-panel group cursor-pointer"
        aria-label="CARSS Constitutional Admin Shield"
        title="CARSS Admin Shield Authentication"
      >
        <div className="relative">
          <Shield className="w-6 h-6 text-[#C46210] group-hover:text-amber-400 transition-colors" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366]"></span>
          </span>
        </div>
      </button>

      {/* Auth Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="glass-panel border border-[rgba(255,255,255,0.12)] text-white max-w-md" onClose={() => setIsOpen(false)}>
          <DialogHeader>
            <DialogTitle className="font-montserrat font-bold text-xl flex items-center gap-2">
              <Shield className="h-5 w-5 text-[#C46210]" />
              {isAuthenticated ? 'CARSS Session Active' : 'Constitutional Access Portal'}
            </DialogTitle>
          </DialogHeader>

          {isAuthenticated ? (
            <div className="space-y-4 py-2">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center mx-auto text-[#25D366]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <p className="text-[#25D366] font-montserrat font-bold text-sm">Authenticated Authority</p>
                <p className="text-white font-montserrat font-bold text-base">{user?.first_name} {user?.last_name}</p>
                <p className="text-xs text-gray-400 font-inter">{user?.email}</p>

                <div className="pt-2 flex justify-center items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#C46210]/20 border border-[#C46210]/40 text-[#E8803A] font-montserrat uppercase tracking-wider text-xs font-bold">
                    Role: {user?.role} (Level {user?.role_level})
                  </span>
                </div>
              </div>

              {/* Persona Switcher for Quick Inspection */}
              <div className="space-y-2">
                <p className="text-xs font-montserrat uppercase tracking-wider text-gray-400 font-semibold">Switch Role Context for Testing:</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className={`text-xs ${user?.role === 'superadmin' ? 'border-[#C46210] bg-[#C46210]/20' : ''}`}
                    onClick={() => handleSwitchPersona('superadmin')}
                  >
                    Superadmin (100)
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`text-xs ${user?.role === 'ceo' ? 'border-[#C46210] bg-[#C46210]/20' : ''}`}
                    onClick={() => handleSwitchPersona('ceo')}
                  >
                    CEO (80)
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`text-xs ${user?.role === 'manager' ? 'border-[#C46210] bg-[#C46210]/20' : ''}`}
                    onClick={() => handleSwitchPersona('manager')}
                  >
                    Manager (50)
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`text-xs ${user?.role === 'staff' ? 'border-[#C46210] bg-[#C46210]/20' : ''}`}
                    onClick={() => handleSwitchPersona('staff')}
                  >
                    Staff (10)
                  </Button>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <Button onClick={() => { setIsOpen(false); navigate('/dashboard'); }} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700">
                  Dashboard
                </Button>
                <Button onClick={logout} variant="destructive" className="flex-1">
                  <LogOut className="mr-2 h-4 w-4" /> Sign Out
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 pt-2">
              <div className="flex gap-2">
                <Button
                  variant={authMode === 'email' ? 'default' : 'outline'}
                  onClick={() => setAuthMode('email')}
                  className="flex-1"
                >
                  <Mail className="mr-2 h-4 w-4" /> Admin / CEO
                </Button>
                <Button
                  variant={authMode === 'pin' ? 'default' : 'outline'}
                  onClick={() => setAuthMode('pin')}
                  className="flex-1"
                >
                  <Key className="mr-2 h-4 w-4" /> Staff PIN
                </Button>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-red-400 text-xs font-inter">
                  {error}
                </div>
              )}

              {authMode === 'email' ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 mb-1 block">Email Address</label>
                    <Input
                      type="email"
                      placeholder="ceo@telsohotel.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 mb-1 block">Password</label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 mb-1 block">Staff Phone Number</label>
                    <Input
                      type="tel"
                      placeholder="+2348131672023"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 mb-1 block">4-Digit PIN</label>
                    <Input
                      type="password"
                      maxLength={6}
                      placeholder="1234"
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <Button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-[#C46210] hover:bg-[#A8550E] text-white py-6"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 animate-spin" /> Verifying Credentials...
                  </span>
                ) : (
                  <>
                    <Shield className="mr-2 h-4 w-4" /> Authenticate CARSS Identity
                  </>
                )}
              </Button>

              <div className="border-t border-[rgba(255,255,255,0.08)] pt-3 text-center">
                <p className="text-xs text-gray-400 font-inter mb-2">Or quick select demo role:</p>
                <div className="flex justify-center gap-2">
                  <button onClick={() => handleSwitchPersona('superadmin')} className="text-xs text-[#C46210] hover:underline font-montserrat font-bold">
                    Superadmin
                  </button>
                  <span className="text-gray-600">•</span>
                  <button onClick={() => handleSwitchPersona('ceo')} className="text-xs text-[#C46210] hover:underline font-montserrat font-bold">
                    CEO
                  </button>
                  <span className="text-gray-600">•</span>
                  <button onClick={() => handleSwitchPersona('manager')} className="text-xs text-[#C46210] hover:underline font-montserrat font-bold">
                    Manager
                  </button>
                  <span className="text-gray-600">•</span>
                  <button onClick={() => handleSwitchPersona('staff')} className="text-xs text-[#C46210] hover:underline font-montserrat font-bold">
                    Staff
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
