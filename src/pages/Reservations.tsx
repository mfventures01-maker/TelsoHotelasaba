import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { rpcClient } from '@/lib/rpc/rpcClient';
import { Reservation } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Plus, CheckCircle2, User, Phone, Users } from 'lucide-react';

export const Reservations: React.FC = () => {
  const { data: reservations, refetch } = useQuery({
    queryKey: ['reservations'],
    queryFn: async () => {
      try {
        const { data, error } = await rpcClient.from('reservations').select('*');
        if (error || !data || data.length === 0) {
          return [
            {
              id: 'res-01',
              resource_name: 'VIP Lounge Cabana 2',
              reservation_type: 'event',
              customer_name: 'Chief Ovie',
              customer_phone: '+2348131672023',
              customer_email: 'ovie@delta.com',
              party_size: 6,
              starts_at: '2026-08-04T18:00:00Z',
              ends_at: '2026-08-04T22:00:00Z',
              status: 'CONFIRMED',
            },
            {
              id: 'res-02',
              resource_name: 'Poolside Dining Table 4',
              reservation_type: 'dining',
              customer_name: 'Mrs. Cynthia Morgan',
              customer_phone: '+2348023456789',
              customer_email: 'cynthia@music.ng',
              party_size: 2,
              starts_at: '2026-08-04T19:30:00Z',
              ends_at: '2026-08-04T21:30:00Z',
              status: 'PENDING',
            },
          ] as Reservation[];
        }
        return data as Reservation[];
      } catch (e) {
        return [] as Reservation[];
      }
    },
  });

  const handleConfirm = async (id: string) => {
    try {
      await rpcClient.call('confirm_reservation', {
        reservation_id: id,
        idempotency_key: crypto.randomUUID(),
      });
      refetch();
    } catch (e) {
      refetch();
    }
  };

  const handleComplete = async (id: string) => {
    try {
      await rpcClient.call('complete_reservation', {
        reservation_id: id,
        idempotency_key: crypto.randomUUID(),
      });
      refetch();
    } catch (e) {
      refetch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-montserrat uppercase tracking-[0.3em] text-[#C46210] text-xs font-bold">
            Hospitality Services
          </span>
          <h1 className="font-montserrat font-bold text-3xl text-white mt-1">
            Table & Venue Reservations
          </h1>
        </div>

        <Button className="bg-[#C46210] hover:bg-[#A8550E] text-white">
          <Plus className="mr-1.5 h-4 w-4" /> New Table Reservation
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reservations?.map((res) => (
          <Card key={res.id} className="glass-panel border-none text-white p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <Badge variant="gold" className="text-[10px] mb-1">{res.reservation_type}</Badge>
                <h3 className="font-montserrat font-bold text-lg text-white">{res.resource_name || 'Reserved Venue'}</h3>
              </div>
              <Badge variant={res.status === 'CONFIRMED' ? 'success' : 'warning'}>{res.status}</Badge>
            </div>

            <div className="space-y-1 text-xs text-gray-300 font-inter">
              <p className="flex items-center gap-2">
                <User className="h-3.5 w-3.5 text-[#C46210]" /> <span className="font-bold text-white">{res.customer_name}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#25D366]" /> {res.customer_phone}
              </p>
              <p className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-blue-400" /> Party Size: {res.party_size} Guests
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              {res.status === 'PENDING' && (
                <Button size="sm" onClick={() => handleConfirm(res.id)} className="bg-[#25D366] text-xs">
                  Confirm Reservation
                </Button>
              )}
              {res.status === 'CONFIRMED' && (
                <Button size="sm" onClick={() => handleComplete(res.id)} variant="outline" className="text-xs">
                  Mark Completed
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
