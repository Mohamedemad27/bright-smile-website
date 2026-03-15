/* ─── Generic API wrappers ─── */

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/* ─── Domain models ─── */

export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  avatar: string | null;
  phone: string | null;
  date_of_birth: string | null;
  gender: "male" | "female" | null;
  is_verified: boolean;
  two_factor_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface Doctor {
  id: string;
  user: {
    id: string;
    full_name: string;
    avatar: string | null;
  };
  specialty: string;
  bio: string | null;
  rating: number;
  review_count: number;
  experience_years: number;
  consultation_fee: number;
  is_available: boolean;
  next_available: string | null;
  languages: string[];
  clinic_address: string | null;
}

export interface Appointment {
  id: string;
  doctor: Doctor;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  type: "checkup" | "cleaning" | "consultation" | "treatment";
  notes: string | null;
  created_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string | null;
  price_range: string | null;
  duration_minutes: number | null;
  category: string;
}

export interface MedicalRecord {
  id: string;
  title: string;
  description: string;
  record_type: string;
  date: string;
  doctor: Pick<Doctor, "id" | "user" | "specialty"> | null;
  attachments: string[];
  created_at: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

export interface TokenPair {
  access: string;
  refresh: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface FieldErrors {
  [field: string]: string[];
}
