export interface Doctor {
  id: string;
  name: string;
  rating: number;
  profile_image_url: string;
}

export interface DoctorCategoryInfo {
  id: string;
  name: string;
}

export interface DoctorService {
  id: string;
  name: string;
  price: number;
}

export interface DoctorReview {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface DoctorDetail {
  id: string;
  name: string;
  email: string;
  profile_image_url: string;
  rating: number;
  total_reviews: number;
  bio: string;
  location: string;
  working_hours: string;
  phone_number: string;
  facebook_url: string;
  instagram_url: string;
  twitter_url: string;
  linkedin_url: string;
  categories: DoctorCategoryInfo[];
  services: DoctorService[];
  reviews: DoctorReview[];
}
