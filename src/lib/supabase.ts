import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://egoxnzbxecinxocnucrn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnb3huemJ4ZWNpbnhvY251Y3JuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ3OTI0MzAsImV4cCI6MjEwMDM2ODQzMH0.Gof8IG4m3L-YsnfC8TnHjnmOrSbw83Zkvozc3lxUuog';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export type Employee = {
  id: string; name: string; pin: string; email: string;
  role: 'werknemer' | 'manager'; status: 'actief' | 'inactief';
  work_zone_id: string | null; created_at: string;
};
export type WorkZone = {
  id: string; name: string; address: string;
  radius: number; is_default: boolean; created_at: string;
};
export type Admin = {
  id: string; name: string; email: string;
  password: string; role: 'superadmin' | 'admin'; created_at: string;
};
export type TimeEntry = {
  id: string; employee_id: string; employee_name: string;
  type: 'inklokken' | 'pauze_in' | 'pauze_uit' | 'uitklokken';
  timestamp: string; note: string | null; date: string;
  location: string; reason: string | null; created_at: string;
};
export type CompanySettings = {
  id: string; name: string | null; address: string | null;
  postal_code: string | null; city: string | null;
  phone: string | null; email: string | null;
  website: string | null; kvk: string | null; created_at: string;
};
