// Certified Types based on CARSS Schema Registry v1

export interface Business {
  id: string;
  name: string;
  category: string;
  phone: string;
  city: string;
  slug?: string;
  inventory_mode?: string;
  org_id?: string;
  created_at?: string;
}

export interface Branch {
  id: string;
  business_id: string;
  name: string;
  address: string;
  city: string;
  is_active: boolean;
  created_at?: string;
}

export interface Department {
  id: string;
  branch_id: string;
  name: string;
  description: string;
  is_active: boolean;
  created_at?: string;
}

export interface StaffProfile {
  id: string;
  user_id?: string;
  business_id: string;
  branch_id: string;
  department_id?: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  role_id?: string;
  role_name?: string;
  role_level?: number;
  is_active: boolean;
  created_at?: string;
}

export interface CarssRole {
  id: string;
  role_name: 'superadmin' | 'ceo' | 'manager' | 'staff';
  role_level: number;
  created_at?: string;
}

export interface Property {
  id: string;
  org_id?: string;
  branch_id: string;
  name: string;
  city: string;
  zone?: string;
  address: string;
  capacity: number;
  nightly_rate: number; // in kobo
  bedrooms: number;
  minimum_stay?: number;
  commission_percent?: number;
  status: 'AVAILABLE' | 'RESERVED' | 'OCCUPIED' | 'MAINTENANCE';
  created_at?: string;
  image_url?: string;
  description?: string;
}

export interface Booking {
  id: string;
  org_id?: string;
  property_id: string;
  property_name?: string;
  guest_name: string;
  guest_phone: string;
  guest_email: string;
  check_in: string;
  check_out: string;
  status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'COMPLETED' | 'CANCELLED';
  total_amount: number; // in kobo
  source: string;
  created_by?: string;
  created_at?: string;
}

export interface Reservation {
  id: string;
  resource_id: string;
  resource_name?: string;
  reservation_type: 'dining' | 'event' | 'conference' | 'room';
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  party_size: number;
  starts_at: string;
  ends_at: string;
  status: 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  created_at?: string;
}

export interface ShiftCore {
  id: string;
  business_id: string;
  branch_id: string;
  staff_id: string;
  staff_name?: string;
  start_time: string;
  ends_at?: string;
  status: 'OPEN' | 'DECLARED' | 'SUBMITTED' | 'APPROVED' | 'CLOSED' | 'FORCE_CLOSED';
  total_revenue: number;
  expected_revenue: number;
  variance: number;
  declared_cash: number;
  declared_pos: number;
  declared_transfer: number;
  declared_total: number;
  closed_at?: string;
  force_closed?: boolean;
  close_reason?: string;
}

export interface Order {
  id: string;
  customer_id?: string;
  state: 'DRAFT' | 'PLACED' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED' | 'VOIDED';
  total_amount: number;
  placed_at: string;
  confirmed_at?: string;
  completed_at?: string;
  business_id: string;
  branch_id: string;
  staff_id?: string;
  customer_name?: string;
  table_id?: string;
  verified_by?: string;
  verified_at?: string;
  fulfillment_status?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'poolside' | 'lounge' | 'rooms' | 'kitchen';
  unit_price: number; // in kobo
  image_url: string;
  is_alcohol: boolean;
  is_active: boolean;
  current_stock: number;
  availability: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export interface AuditLog {
  id: string;
  event_type: string;
  actor_id: string;
  user_email: string;
  resource_type: string;
  resource_id: string;
  metadata: Record<string, any>;
  created_at: string;
  business_id: string;
  correlation_id: string;
}

export interface AnalyticsSummary {
  revenue_today: number;
  revenue_this_month: number;
  revenue_this_shift: number;
  occupancy_rate: number;
  total_bookings: number;
  active_bookings: number;
  check_ins_today: number;
  check_outs_today: number;
  top_products: Array<{ name: string; quantity: number; revenue: number }>;
  staff_performance: Array<{ name: string; orders: number; revenue: number }>;
  revenue_by_payment_method: {
    cash: number;
    pos: number;
    transfer: number;
  };
}

export interface UserIdentity {
  id: string;
  email: string;
  role: 'superadmin' | 'ceo' | 'manager' | 'staff';
  role_level: number;
  business_id: string;
  branch_id: string;
  first_name: string;
  last_name: string;
  phone?: string;
}
