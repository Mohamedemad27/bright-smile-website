export interface MedicalHistoryConditions {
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

export interface MedicalHistory extends MedicalHistoryConditions {
  id: string;
  notes: string;
  updated_at?: string;
}

export type MedicalHistoryData = MedicalHistoryConditions & {
  notes?: string;
};
