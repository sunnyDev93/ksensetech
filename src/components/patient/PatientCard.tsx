import React from 'react';
import { AlertTriangle, User, Calendar, Thermometer, Heart, Clock } from 'lucide-react';
import { getRiskLabel } from '@/utils/riskCalculations';
import type { ProcessedPatient } from '@/types';

interface PatientCardProps {
  patient: ProcessedPatient;
  onClick?: (patient: ProcessedPatient) => void;
  className?: string;
  showDetailedRisk?: boolean;
}

export const PatientCard: React.FC<PatientCardProps> = ({ 
  patient, 
  onClick,
  className = '',
  showDetailedRisk = true
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(patient);
    }
  };

  const isClickable = !!onClick;
  const riskLabel = getRiskLabel(patient.riskScore.total);
  
  const getRiskColorScheme = (score: number) => {
    if (score >= 6) return {
      bg: 'bg-red-50',
      border: 'border-red-200',
      badge: 'bg-red-100 text-red-800 border-red-200',
      accent: 'bg-red-500'
    };
    if (score >= 4) return {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      badge: 'bg-orange-100 text-orange-800 border-orange-200',
      accent: 'bg-orange-500'
    };
    if (score >= 2) return {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      badge: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      accent: 'bg-yellow-500'
    };
    return {
      bg: 'bg-green-50',
      border: 'border-green-200',
      badge: 'bg-green-100 text-green-800 border-green-200',
      accent: 'bg-green-500'
    };
  };

  const colorScheme = getRiskColorScheme(patient.riskScore.total);

  return (
    <div 
      className={`
        ${colorScheme.bg} ${colorScheme.border} 
        border-2 rounded-3xl p-8 space-y-6
        transition-all duration-300 hover:shadow-xl
        ${isClickable ? 'cursor-pointer hover:-translate-y-1' : ''}
        ${className}
      `}
      onClick={handleClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
            <User className="w-8 h-8 text-gray-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{patient.name}</h3>
            <p className="text-gray-600 font-medium">ID: {patient.patient_id}</p>
          </div>
        </div>
        
        <div className={`${colorScheme.badge} border px-4 py-2 rounded-xl font-bold text-sm`}>
          {riskLabel} ({patient.riskScore.total})
        </div>
      </div>
      
      {/* Accent Line */}
      <div className={`h-1 ${colorScheme.accent} rounded-full`} />
      
      {/* Patient Stats Grid */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-3">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Age</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{patient.age}</div>
          <div className="text-sm text-gray-600 mt-1">years old</div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-3">
            <User className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Gender</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{patient.gender}</div>
          <div className="text-sm text-gray-600 mt-1">gender</div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-3">
            <Heart className="w-5 h-5 text-red-600" />
            <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Blood Pressure</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{patient.blood_pressure}</div>
          <div className="text-sm text-gray-600 mt-1">mmHg</div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-3">
            <Thermometer className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Temperature</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{patient.temperature}</div>
          <div className="text-sm text-gray-600 mt-1">°F</div>
        </div>
      </div>
      
      {/* Risk Breakdown */}
      {showDetailedRisk && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h4 className="text-lg font-bold text-gray-900 mb-6">Risk Score Breakdown</h4>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-red-100 rounded-2xl flex items-center justify-center mb-3">
                <span className="text-xl font-bold text-red-700">{patient.riskScore.bloodPressure}</span>
              </div>
              <div className="text-sm font-semibold text-gray-700">Blood Pressure</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-orange-100 rounded-2xl flex items-center justify-center mb-3">
                <span className="text-xl font-bold text-orange-700">{patient.riskScore.temperature}</span>
              </div>
              <div className="text-sm font-semibold text-gray-700">Temperature</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-2xl flex items-center justify-center mb-3">
                <span className="text-xl font-bold text-blue-700">{patient.riskScore.age}</span>
              </div>
              <div className="text-sm font-semibold text-gray-700">Age Factor</div>
            </div>
          </div>
        </div>
      )}
      
      {/* Data Quality Warning */}
      {patient.hasDataQualityIssues && (
        <div className="bg-amber-100 border-2 border-amber-200 rounded-2xl p-6">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
            <span className="font-semibold text-amber-800">Data Quality Issues Detected</span>
          </div>
          <p className="text-amber-700 mt-2">Some patient data may be incomplete or invalid.</p>
        </div>
      )}
      
      {/* Visit Information */}
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center space-x-3 mb-4">
          <Clock className="w-5 h-5 text-gray-600" />
          <h4 className="text-lg font-bold text-gray-900">Visit Information</h4>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="font-semibold text-gray-600">Visit Date</span>
            <span className="text-gray-900">{patient.visit_date}</span>
          </div>
          <div className="flex justify-between items-start py-2 border-b border-gray-100">
            <span className="font-semibold text-gray-600">Diagnosis</span>
            <span className="text-gray-900 text-right">{patient.diagnosis}</span>
          </div>
          <div className="pt-2">
            <div className="font-semibold text-gray-600 mb-2">Medications</div>
            <div className="text-gray-900 bg-gray-50 rounded-xl p-4">{patient.medications}</div>
          </div>
        </div>
      </div>
    </div>
  );
};