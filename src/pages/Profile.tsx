import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Shield, Phone, Mail, Building2 } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user, roleLevel } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <span className="font-montserrat uppercase tracking-[0.3em] text-[#C46210] text-xs font-bold">
          Account Governance
        </span>
        <h1 className="font-montserrat font-bold text-3xl text-white mt-1">
          User Identity & Credentials
        </h1>
      </div>

      <Card className="glass-panel border-none text-white max-w-2xl p-6 space-y-6">
        <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
          <div className="w-16 h-16 rounded-2xl bg-[#C46210]/20 border border-[#C46210]/40 flex items-center justify-center text-[#C46210] font-bold text-2xl">
            {user?.first_name?.[0] || 'U'}
          </div>
          <div>
            <h2 className="font-montserrat font-bold text-2xl text-white">
              {user?.first_name} {user?.last_name}
            </h2>
            <p className="text-xs text-gray-400 font-inter">{user?.email}</p>
            <div className="mt-2 flex gap-2">
              <Badge variant="gold">Role Level {roleLevel}</Badge>
              <Badge variant="success">CARSS Verified</Badge>
            </div>
          </div>
        </div>

        <div className="space-y-3 text-sm text-gray-300 font-inter">
          <div className="flex justify-between py-2 border-b border-slate-800">
            <span className="text-gray-400">Assigned Business:</span>
            <span className="font-bold text-white">Telso Hotel Asaba</span>
          </div>

          <div className="flex justify-between py-2 border-b border-slate-800">
            <span className="text-gray-400">Assigned Branch:</span>
            <span className="font-bold text-white">Main Branch (Asaba GRA)</span>
          </div>

          <div className="flex justify-between py-2 border-b border-slate-800">
            <span className="text-gray-400">Contact Number:</span>
            <span className="font-bold text-[#25D366]">{user?.phone || '+2348131672023'}</span>
          </div>

          <div className="flex justify-between py-2">
            <span className="text-gray-400">User ID Reference:</span>
            <span className="font-mono text-xs text-gray-400">{user?.id}</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
