import { RISK_LABELS, RISK_THRESHOLDS } from './constants';

export const calculateBloodPressureRisk = (systolic: number | null, diastolic: number | null): number => {
  if (systolic === null || diastolic === null) return 0;
  
  const { BLOOD_PRESSURE } = RISK_THRESHOLDS;
  
  // Stage 2: Systolic ≥140 OR Diastolic ≥90
  if (systolic >= BLOOD_PRESSURE.STAGE_2_SYSTOLIC || diastolic >= BLOOD_PRESSURE.STAGE_2_DIASTOLIC) return 4;
  
  // Stage 1: Systolic 130-139 OR Diastolic 80-89
  if ((systolic >= BLOOD_PRESSURE.STAGE_1_SYSTOLIC_MIN && systolic <= BLOOD_PRESSURE.STAGE_1_SYSTOLIC_MAX) || 
      (diastolic >= BLOOD_PRESSURE.STAGE_1_DIASTOLIC_MIN && diastolic <= BLOOD_PRESSURE.STAGE_1_DIASTOLIC_MAX)) return 3;
  
  // Elevated: Systolic 120-129 AND Diastolic <80
  if (systolic >= BLOOD_PRESSURE.ELEVATED_SYSTOLIC_MIN && 
      systolic <= BLOOD_PRESSURE.ELEVATED_SYSTOLIC_MAX && 
      diastolic < BLOOD_PRESSURE.NORMAL_DIASTOLIC) return 2;
  
  // Normal: Systolic <120 AND Diastolic <80
  if (systolic < BLOOD_PRESSURE.NORMAL_SYSTOLIC && diastolic < BLOOD_PRESSURE.NORMAL_DIASTOLIC) return 1;
  
  return 0;
};

export const calculateTemperatureRisk = (temp: number | null): number => {
  if (temp === null) return 0;
  if (temp >= RISK_THRESHOLDS.HIGH_FEVER_TEMPERATURE) return 2; // High Fever
  if (temp >= RISK_THRESHOLDS.FEVER_TEMPERATURE) return 1; // Low Fever
  return 0; // Normal
};

export const calculateAgeRisk = (age: number | null): number => {
  if (age === null) return 0;
  if (age > RISK_THRESHOLDS.AGE.SENIOR) return 2;
  if (age >= RISK_THRESHOLDS.AGE.MIDDLE_AGE) return 1;
  return 1; // Under 40
};

export const getRiskColor = (score: number): string => {
  if (score >= 6) return 'text-red-600 bg-red-50 border-red-200';
  if (score >= 4) return 'text-orange-600 bg-orange-50 border-orange-200';
  if (score >= 2) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  return 'text-green-600 bg-green-50 border-green-200';
};

export const getRiskLabel = (score: number): string => {
  if (score >= 6) return RISK_LABELS.CRITICAL;
  if (score >= 4) return RISK_LABELS.HIGH;
  if (score >= 2) return RISK_LABELS.MEDIUM;
  return RISK_LABELS.LOW;
};
