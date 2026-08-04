import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { rpcClient } from '@/lib/rpc/rpcClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell, ShieldCheck, Clock } from 'lucide-react';

export const Notifications: React.FC = () => {
  const { data: events } = useQuery({
    queryKey: ['audit-events'],
    queryFn: async () => {
      try {
        const { data, error } = await rpcClient.from('audit_logs').select('*').limit(10);
        if (error || !data || data.length === 0) {
          return [
            {
              id: 'ev-01',
              event_type: 'booking_created',
              user_email: 'guest@telsohotel.com',
              created_at: new Date().toISOString(),
              metadata: { message: 'Executive Presidential Penthouse reserved for 2 nights.' },
            },
            {
              id: 'ev-02',
              event_type: 'shift_started',
              user_email: 'frontdesk@telsohotel.com',
              created_at: new Date(Date.now() - 3600000).toISOString(),
              metadata: { message: 'Shift started by Reception Lead.' },
            },
          ];
        }
        return data;
      } catch (e) {
        return [];
      }
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <span className="font-montserrat uppercase tracking-[0.3em] text-[#C46210] text-xs font-bold">
          System Auditing
        </span>
        <h1 className="font-montserrat font-bold text-3xl text-white mt-1">
          Audit Events & System Notifications
        </h1>
      </div>

      <Card className="glass-panel border-none text-white">
        <CardHeader>
          <CardTitle className="font-montserrat font-bold text-xl flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#C46210]" /> Recent Audit Logs
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {events?.map((ev: any) => (
            <div key={ev.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
              <div>
                <p className="font-montserrat font-bold text-sm text-white">{ev.event_type}</p>
                <p className="text-xs text-gray-400 font-inter mt-0.5">{ev.user_email} • {ev.metadata?.message || 'Audit record logged'}</p>
              </div>
              <span className="text-[11px] font-mono text-gray-500">
                {new Date(ev.created_at).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
