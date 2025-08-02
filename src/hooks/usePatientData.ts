import { useState, useCallback, useMemo } from 'react';
import { useApiCall } from './useApiCall';
import { parseBloodPressure, parseTemperature, parseAge } from '@/utils/dataParser';
import { calculateBloodPressureRisk, calculateTemperatureRisk, calculateAgeRisk } from '@/utils/riskCalculations';
import { RISK_THRESHOLDS } from '@/utils/constants';
import type { Patient, ProcessedPatient, ApiResponse, PaginationInfo } from '@/types';

interface UsePatientDataReturn {
  patients: ProcessedPatient[];
  pagination: PaginationInfo | null;
  loading: boolean;
  error: string | null;
  loadAllPatients: () => Promise<void>;
  refreshData: () => Promise<void>;
  metrics: {
    totalPatients: number;
    avgRiskScore: number;
    highRiskCount: number;
    dataQualityIssuesCount: number;
  };
  alerts: {
    highRiskPatients: string[];
    feverPatients: string[];
    dataQualityIssues: string[];
  };
}

export const usePatientData = (): UsePatientDataReturn => {
  const [patients, setPatients] = useState<ProcessedPatient[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const { apiCall, loading, error } = useApiCall();

  const processPatient = useCallback((patient: Patient): ProcessedPatient => {
    const { systolic, diastolic } = parseBloodPressure(patient.blood_pressure);
    const temperature = parseTemperature(patient.temperature);
    const age = parseAge(patient.age);

    const bloodPressureRisk = calculateBloodPressureRisk(systolic, diastolic);
    const temperatureRisk = calculateTemperatureRisk(temperature);
    const ageRisk = calculateAgeRisk(age);

    const hasDataQualityIssues = systolic === null || diastolic === null || temperature === null || age === null;

    return {
      ...patient,
      riskScore: {
        bloodPressure: bloodPressureRisk,
        temperature: temperatureRisk,
        age: ageRisk,
        total: bloodPressureRisk + temperatureRisk + ageRisk,
      },
      hasDataQualityIssues,
    };
  }, []);

  const loadAllPatients = useCallback(async () => {
    setPatients([]);
    
    let allPatients: ProcessedPatient[] = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      try {
        const response = await apiCall<ApiResponse>(`/patients?page=${page}&limit=20`);
        const processedPatients = response.data.map(processPatient);
        allPatients = [...allPatients, ...processedPatients];
        
        hasMore = response.pagination.hasNext;
        page++;
        
        // Add small delay to avoid rate limiting
        if (hasMore) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      } catch (err) {
        console.error(`Failed to fetch page ${page}:`, err);
        break;
      }
    }
    
    setPatients(allPatients);
  }, [apiCall, processPatient]);

  const refreshData = useCallback(() => {
    return loadAllPatients();
  }, [loadAllPatients]);

  const alerts = useMemo(() => {
    const highRiskPatients = patients
      .filter(p => p.riskScore.total >= RISK_THRESHOLDS.HIGH_RISK_SCORE)
      .map(p => p.patient_id);
    
    const feverPatients = patients
      .filter(p => {
        const temp = parseTemperature(p.temperature);
        return temp !== null && temp >= RISK_THRESHOLDS.FEVER_TEMPERATURE;
      })
      .map(p => p.patient_id);
    
    const dataQualityIssues = patients
      .filter(p => p.hasDataQualityIssues)
      .map(p => p.patient_id);

    return { highRiskPatients, feverPatients, dataQualityIssues };
  }, [patients]);

  const metrics = useMemo(() => {
    const totalPatients = patients.length;
    const avgRiskScore = totalPatients > 0 
      ? Number((patients.reduce((sum, p) => sum + p.riskScore.total, 0) / totalPatients).toFixed(1))
      : 0;
    
    return {
      totalPatients,
      avgRiskScore,
      highRiskCount: alerts.highRiskPatients.length,
      dataQualityIssuesCount: alerts.dataQualityIssues.length,
    };
  }, [patients, alerts]);

  return {
    patients,
    pagination,
    loading,
    error,
    loadAllPatients,
    refreshData,
    metrics,
    alerts,
  };
};