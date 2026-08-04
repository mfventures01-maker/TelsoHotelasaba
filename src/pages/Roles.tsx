import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Lock, CheckCircle2 } from 'lucide-react';

export const Roles: React.FC = () => {
  const roles = [
    {
      title: 'Superadmin',
      level: 100,
      badge: 'Platform Owner',
      desc: 'Platform control, business creation, onboarding wizard, global system configuration.',
      perms: ['create_business', 'create_ceo', 'assign_blueprint', 'complete_onboarding', 'view_superadmin_dashboard'],
    },
    {
      title: 'CEO / Executive Director',
      level: 80,
      badge: 'Business CEO',
      desc: 'Full operational authority over business, staff onboarding, financial reports, property asset configuration.',
      perms: ['create_manager', 'create_staff', 'assign_role', 'view_executive_reports', 'manage_properties'],
    },
    {
      title: 'General Manager',
      level: 50,
      badge: 'Operations Lead',
      desc: 'Shift reconciliation, booking check-ins, table reservations, voiding orders, day-to-day management.',
      perms: ['start_shift', 'close_shift_atomic', 'approve_shift', 'check_in_guest', 'check_out_guest', 'manage_reservations'],
    },
    {
      title: 'Staff / Reception / Service',
      level: 10,
      badge: 'Front Desk / Server',
      desc: 'Order taking, guest inquiries, room booking entries, WhatsApp menu fulfillment.',
      perms: ['create_booking', 'take_order', 'view_menu', 'view_dashboard'],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <span className="font-montserrat uppercase tracking-[0.3em] text-[#C46210] text-xs font-bold">
          CARSS Governance
        </span>
        <h1 className="font-montserrat font-bold text-3xl text-white mt-1">
          Role Hierarchy & Law 8 Matrix
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((r) => (
          <Card key={r.level} className="glass-panel border-none text-white p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-montserrat font-bold text-xl text-white">{r.title}</h3>
                <p className="text-xs text-gray-400 font-inter mt-0.5">{r.desc}</p>
              </div>
              <Badge variant="default" className="text-sm">Level {r.level}</Badge>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-1.5">
              <p className="text-xs font-montserrat uppercase tracking-wider text-[#C46210] font-bold">
                Granted Capabilities:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {r.perms.map((p) => (
                  <span key={p} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-gray-300">
                    ✓ {p}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
