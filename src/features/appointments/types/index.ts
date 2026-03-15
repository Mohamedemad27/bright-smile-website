export interface AppointmentService {
  id: string;
  name: string;
  price: number;
}

export interface Appointment {
  id: string;
  doctor_id: string;
  doctor_name: string;
  doctor_image: string;
  patient_name: string;
  date: string;
  time_slot: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  total_price: number;
  services: AppointmentService[];
  has_review: boolean;
  notes: string;
  created_at: string;
}

export interface CreateAppointmentData {
  doctor_id: string;
  service_ids: string[];
  date: string;
  time_slot: string;
  notes?: string;
}

export interface SubmitReviewData {
  rating: number;
  comment: string;
}
