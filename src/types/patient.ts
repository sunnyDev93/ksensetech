export interface Patient {
  patient_id: string;
  name: string;
  age: number | string;
  gender: string;
  blood_pressure: string;
  temperature: number | string;
  visit_date: string;
  diagnosis: string;
  medications: string;
}

export interface RiskScore {
  bloodPressure: number;
  temperature: number;
  age: number;
  total: number;
}

export interface ProcessedPatient extends Patient {
  riskScore: RiskScore;
  hasDataQualityIssues: boolean;
}