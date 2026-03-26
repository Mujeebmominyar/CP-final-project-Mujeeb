export type UserRole = 'admin' | 'accountant' | 'supervisor' | 'viewer';

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: { Row: { id: string; full_name: string; email: string; role: UserRole; created_at: string }; Insert: { id: string; full_name: string; email: string; role?: UserRole }; Update: Partial<{ full_name: string; email: string; role: UserRole }> };
      company_settings: { Row: { id: number; company_name: string; currency: string; fiscal_year_start: number; created_at: string; updated_at: string }; Insert: { company_name: string; currency?: string; fiscal_year_start?: number }; Update: Partial<{ company_name: string; currency: string; fiscal_year_start: number }> };
      employees: { Row: { id: string; full_name: string; position: string; department: string; base_salary: number; hire_date: string; active: boolean; phone: string | null; notes: string | null; created_at: string }; Insert: Omit<Database['public']['Tables']['employees']['Row'], 'id' | 'created_at'>; Update: Partial<Omit<Database['public']['Tables']['employees']['Row'], 'id' | 'created_at'>> };
      budgets: { Row: { id: string; month: number; year: number; category: string; planned_amount: number; actual_amount: number; notes: string | null; created_at: string }; Insert: Omit<Database['public']['Tables']['budgets']['Row'], 'id' | 'created_at'>; Update: Partial<Omit<Database['public']['Tables']['budgets']['Row'], 'id' | 'created_at'>> };
      expenses: { Row: { id: string; date: string; category: string; amount: number; description: string; employee_id: string | null; receipt_url: string | null; created_by: string; created_at: string }; Insert: Omit<Database['public']['Tables']['expenses']['Row'], 'id' | 'created_at' | 'created_by'> & { created_by?: string }; Update: Partial<Omit<Database['public']['Tables']['expenses']['Row'], 'id' | 'created_at' | 'created_by'>> };
      loans: { Row: { id: string; lender_name: string; principal_amount: number; interest_rate: number; start_date: string; end_date: string; monthly_payment: number; remaining_balance: number; status: string; notes: string | null; created_at: string }; Insert: Omit<Database['public']['Tables']['loans']['Row'], 'id' | 'created_at'>; Update: Partial<Omit<Database['public']['Tables']['loans']['Row'], 'id' | 'created_at'>> };
      loan_payments: { Row: { id: string; loan_id: string; payment_date: string; amount: number; notes: string | null; created_at: string }; Insert: Omit<Database['public']['Tables']['loan_payments']['Row'], 'id' | 'created_at'>; Update: Partial<Omit<Database['public']['Tables']['loan_payments']['Row'], 'id' | 'created_at'>> };
      salary_payments: { Row: { id: string; employee_id: string; pay_month: number; pay_year: number; basic_salary: number; overtime: number; bonus: number; deductions: number; net_salary: number; paid_date: string | null; status: 'paid' | 'unpaid'; notes: string | null; created_at: string }; Insert: Omit<Database['public']['Tables']['salary_payments']['Row'], 'id' | 'created_at' | 'net_salary'> & { net_salary?: number }; Update: Partial<Omit<Database['public']['Tables']['salary_payments']['Row'], 'id' | 'created_at'>> };
      activity_logs: { Row: { id: string; action: string; entity_type: string; entity_id: string | null; details: Json | null; created_by: string; created_at: string }; Insert: Omit<Database['public']['Tables']['activity_logs']['Row'], 'id' | 'created_at' | 'created_by'> & { created_by?: string }; Update: never };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
