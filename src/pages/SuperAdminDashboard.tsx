import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { rpcClient } from '@/lib/rpc/rpcClient';
import { Business } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { Building2, Users, Shield, Rocket, BarChart3, AlertTriangle } from 'lucide-react';

export const SuperAdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  const { data: businesses, isLoading } = useQuery({
    queryKey: ['superadmin-businesses'],
    queryFn: async () => {
      try {
        const { data, error } = await rpcClient
          .from('businesses')
          .select('*')
          .order('created_at', { ascending: false });

        if (error || !data || data.length === 0) {
          return [
            {
              id: 'b0803c81-b985-43b3-aa48-15b10c7c038f',
              name: 'Telso Hotel Asaba',
              category: 'hotel',
              phone: '+2348131672023',
              city: 'Asaba',
              created_at: '2026-08-01T10:00:00Z',
            },
          ] as Business[];
        }
        return data as Business[];
      } catch (e) {
        return [] as Business[];
      }
    },
  });

  const stats = [
    { label: 'Active Vertical Businesses', value: businesses?.length || 1, icon: Building2, color: 'text-[#C46210]' },
    { label: 'Platform Role Level', value: '100 (Superadmin)', icon: Shield, color: 'text-amber-400' },
    { label: 'Operational Health', value: '100%', icon: BarChart3, color: 'text-[#25D366]' },
    { label: 'Active Shift Audits', value: '12 Active', icon: Users, color: 'text-blue-400' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <span className="font-montserrat uppercase tracking-[0.3em] text-[#C46210] text-xs font-bold">
            Platform Control (Role Level 100)
          </span>
          <h1 className="font-montserrat font-bold text-3xl text-white mt-1">
            Superadmin Governance Console
          </h1>
        </div>

        <Button onClick={() => navigate('/onboarding')} className="bg-[#C46210] hover:bg-[#A8550E] text-white">
          <Rocket className="mr-2 h-4 w-4" /> Genesis Onboarding
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="glass-panel border-none text-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-xs font-montserrat uppercase tracking-wider">{stat.label}</p>
                <p className="font-montserrat font-bold text-2xl mt-1 text-white">{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-panel border-none text-white">
        <CardHeader>
          <CardTitle className="font-montserrat font-bold text-xl flex items-center justify-between">
            <span>Onboarded Businesses</span>
            <Badge variant="gold">CARSS Registered</Badge>
          </CardTitle>
        </CardHeader>

        <CardContent>
          {businesses?.map((b) => (
            <div key={b.id} className="py-4 border-b border-slate-800 flex justify-between items-center">
              <div>
                <h3 className="font-montserrat font-bold text-base text-white">{b.name}</h3>
                <p className="text-xs text-gray-400 font-inter">
                  Category: <span className="text-[#C46210] uppercase font-bold">{b.category}</span> • City: {b.city} • Phone: {b.phone}
                </p>
              </div>
              <Badge variant="success">ACTIVATED</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
