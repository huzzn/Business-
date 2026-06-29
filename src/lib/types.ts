export type ClientStatus = "Lead" | "Trial" | "Active" | "Churned";
export type ClientPlan = "Free Audit" | "Track" | "Track + Assist";
export type EmployeeRole = "Teacher" | "Lead Teacher" | "Director" | "Assistant" | "Volunteer";
export type ObligationCategory =
  | "License"
  | "Staff Cert"
  | "Background Check"
  | "Inspection"
  | "Insurance"
  | "Business Reg"
  | "Food"
  | "Vehicle"
  | "Other";
export type ObligationStatus = "Active" | "Due Soon" | "Overdue" | "Renewed";

export interface Client {
  id: string;
  business_name: string;
  owner_name: string;
  phone: string;
  email: string;
  town: string;
  status: ClientStatus;
  plan: ClientPlan;
  monthly_price: number;
  date_onboarded: string;
  notes: string;
  created_at: string;
}

export interface Employee {
  id: string;
  client_id: string;
  full_name: string;
  role: EmployeeRole;
  hire_date: string;
  notes: string;
  created_at: string;
}

export interface Obligation {
  id: string;
  client_id: string;
  employee_id: string | null;
  obligation_name: string;
  category: ObligationCategory;
  issuing_agency: string;
  renewal_procedure: string;
  renewal_link: string;
  last_renewed: string | null;
  expiration_date: string;
  renewal_window_days: number;
  status_override: ObligationStatus | null;
  notes: string;
  created_at: string;
}

export interface ObligationWithRelations extends Obligation {
  clients?: Client;
  employees?: Employee | null;
}
