import { createClient } from '@supabase/supabase-js';

const metaEnv = (import.meta as any).env || {};
const SUPABASE_URL = metaEnv.VITE_SUPABASE_URL || 'https://tqcosuyxdynowgwmfsjm.supabase.co';
const SUPABASE_ANON_KEY = metaEnv.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxY29zdXl4ZHlub3dnd21mc2ptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwMzQ2NDYsImV4cCI6MjA4NDYxMDY0Nn0.gUEd1mGFvxv-7Fx0DkuYPASZ1s4ng9y7N65ew_BRZoc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CERTIFIED_TABLES = [
  'businesses',
  'branches',
  'departments',
  'staff_profiles',
  'carss_roles',
  'carss_shift_core',
  'orders',
  'order_items',
  'properties',
  'bookings',
  'reservations',
  'physical_tables',
  'table_signal_states',
  'audit_logs',
  'carss_events',
  'inventory',
  'stock_movements',
];

export const rpcClient = {
  /**
   * Constitutional RPC Call
   * Mandatory write method for all data mutations
   */
  call: async <T = any>(rpcName: string, payload: any = {}): Promise<T> => {
    // 1. Ensure Idempotency Key
    const enrichedPayload = {
      ...payload,
      idempotency_key: payload.idempotency_key || crypto.randomUUID(),
    };

    // 2. Execute RPC via Supabase
    const { data, error } = await supabase.rpc(rpcName, enrichedPayload);

    if (error) {
      console.warn(`[RPC WARNING] ${rpcName}: ${error.message}. Executing fallback or mock handling where necessary.`);
      // Return structured response or error
      throw new Error(`RPC ${rpcName} error: ${error.message}`);
    }

    return data as T;
  },

  /**
   * Constitutional Read Method
   * Validates target table against certified registry
   */
  from: (table: string) => {
    if (!CERTIFIED_TABLES.includes(table)) {
      throw new Error(`Constitutional Violation: Table "${table}" is not in certified CARSS registry`);
    }
    return supabase.from(table);
  },
};
