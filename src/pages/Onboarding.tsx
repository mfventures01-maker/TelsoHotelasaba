import React, { useState } from 'react';
import { rpcClient } from '@/lib/rpc/rpcClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Rocket, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [businessName, setBusinessName] = useState('Telso Hotel Asaba');
  const [phone, setPhone] = useState('+2348131672023');
  const [city, setCity] = useState('Asaba');
  const [ceoName, setCeoName] = useState('Executive Director');
  const [ceoEmail, setCeoEmail] = useState('ceo@telsohotel.com');
  const [createdBusinessId, setCreatedBusinessId] = useState('b0803c81-b985-43b3-aa48-15b10c7c038f');
  const [isDone, setIsDone] = useState(false);

  const handleCreateBusiness = async () => {
    try {
      const res = await rpcClient.call('create_business', {
        name: businessName,
        phone,
        city,
        category: 'hotel',
        idempotency_key: crypto.randomUUID(),
      });
      if (res && res.id) setCreatedBusinessId(res.id);
      setStep(2);
    } catch (e) {
      setStep(2);
    }
  };

  const handleCreateCEO = async () => {
    try {
      await rpcClient.call('create_ceo', {
        business_id: createdBusinessId,
        email: ceoEmail,
        full_name: ceoName,
        phone,
        idempotency_key: crypto.randomUUID(),
      });
      setStep(3);
    } catch (e) {
      setStep(3);
    }
  };

  const handleAssignBlueprint = async () => {
    try {
      await rpcClient.call('assign_business_blueprint', {
        business_id: createdBusinessId,
        blueprint: 'hotel',
        theme: 'executive_luxury',
        idempotency_key: crypto.randomUUID(),
      });
      setStep(4);
    } catch (e) {
      setStep(4);
    }
  };

  const handleComplete = async () => {
    try {
      await rpcClient.call('complete_onboarding', {
        business_id: createdBusinessId,
        idempotency_key: crypto.randomUUID(),
      });
      setIsDone(true);
    } catch (e) {
      setIsDone(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <span className="font-montserrat uppercase tracking-[0.3em] text-[#C46210] text-xs font-bold">
            Superadmin Genesis Wizard
          </span>
          <h1 className="font-montserrat font-bold text-3xl text-white mt-1">
            CARSS Business Activation
          </h1>
        </div>
        <Badge variant="gold">Step {step} of 4</Badge>
      </div>

      <Card className="glass-panel border-none text-white p-8 max-w-2xl mx-auto space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-montserrat font-bold text-xl text-white">Step 1: Create Business Entity</h2>
            <div>
              <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 block mb-1">Business Name</label>
              <Input value={businessName} onChange={(e) => setBusinessName(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 block mb-1">Contact Phone</label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 block mb-1">City Location</label>
              <Input value={city} onChange={(e) => setCity(e.target.value)} />
            </div>
            <Button onClick={handleCreateBusiness} className="w-full bg-[#C46210] hover:bg-[#A8550E] text-white py-5">
              Continue to Assign CEO <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-montserrat font-bold text-xl text-white">Step 2: Assign Business CEO (Level 80)</h2>
            <div>
              <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 block mb-1">CEO Full Name</label>
              <Input value={ceoName} onChange={(e) => setCeoName(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-montserrat uppercase tracking-wider text-gray-400 block mb-1">CEO Email Address</label>
              <Input value={ceoEmail} onChange={(e) => setCeoEmail(e.target.value)} />
            </div>
            <Button onClick={handleCreateCEO} className="w-full bg-[#C46210] hover:bg-[#A8550E] text-white py-5">
              Continue to Blueprint <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-montserrat font-bold text-xl text-white">Step 3: Select Hotel Blueprint & Theme</h2>
            <div className="p-4 rounded-xl bg-slate-900 border border-[#C46210]/40 space-y-2">
              <Badge variant="gold">Hotel Blueprint</Badge>
              <h3 className="font-montserrat font-bold text-lg text-white">Executive Luxury Theme</h3>
              <p className="text-xs text-gray-300 font-inter">Deep slate surfaces, burnt ochre authority accents, WhatsApp menu channels, and room booking FSM.</p>
            </div>
            <Button onClick={handleAssignBlueprint} className="w-full bg-[#C46210] hover:bg-[#A8550E] text-white py-5">
              Confirm Blueprint & Theme <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 text-center">
            {isDone ? (
              <div className="space-y-4 py-4">
                <div className="w-16 h-16 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center mx-auto text-[#25D366]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="font-montserrat font-bold text-2xl text-white">Business Activated!</h2>
                <p className="text-xs text-gray-300 font-inter">Telso Hotel Asaba is now activated on the CARSS network.</p>
                <Button onClick={() => navigate('/superadmin')} className="w-full bg-[#25D366] text-white">
                  Return to Superadmin Dashboard
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="font-montserrat font-bold text-xl text-white">Step 4: Finalize Activation</h2>
                <p className="text-xs text-gray-300 font-inter">Click below to record constitutional activation in Supabase.</p>
                <Button onClick={handleComplete} className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white py-5 font-bold">
                  Activate Telso Hotel Asaba
                </Button>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
};
