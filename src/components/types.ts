export interface Profile {
  id: string;
  firstname: string;
  lastname: string;
  fullname: string;
  email: string;
  phone: string;
  company_id: string;
  company_name: string;
  role_id: string;
  created_at: string; // ISO date string
  is_admin_verified: boolean;
  role:string
}