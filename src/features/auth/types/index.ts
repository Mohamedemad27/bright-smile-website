export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  user_type: 'patient' | 'doctor';
  is_active: boolean;
  is_verified: boolean;
  is_2fa_enabled: boolean;
  auth_provider: 'email' | 'google';
  phone_number?: string;
  date_of_birth?: string;
  profile_image_url?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginResult {
  user?: User;
  tokens?: AuthTokens;
  requires_2fa: boolean;
  temp_token?: string;
}

export interface RegisterData {
  email: string;
  password: string;
  password_confirm: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  phone_number: string;
  medical_history?: MedicalHistoryFlags;
  medical_notes?: string;
}

export interface MedicalHistoryFlags {
  diabetes: boolean;
  heart_disease: boolean;
  blood_pressure: boolean;
  allergies: boolean;
  bleeding_disorders: boolean;
  asthma: boolean;
  pregnancy: boolean;
  smoking: boolean;
  previous_dental_surgery: boolean;
}
