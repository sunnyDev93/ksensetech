import React, { useState } from 'react';
import { AlertTriangle, Thermometer, Database, ChevronDown, ChevronUp, Copy, Check, Bell } from 'lucide-react';

interface AlertData {
  highRiskPatients: string[];
  feverPatients: string[];
  dataQualityIssues: string[];
}

interface AlertPanelProps extends AlertData {
  className?: string;
  onPatientClick?: (patientId: string) => void;
}

interface AlertSectionProps {
  title: string;
  count: number;
  patientIds: string[];
  icon: React.ReactNode;
  variant: 'error' | 'warning' | 'info';
  description: string;
  isExpanded: boolean;
  onToggle: () => void;
  onPatientClick?: (patientId: string) => void;
}

const AlertSection: React.FC<AlertSectionProps> = ({
  title,
  count,
  patientIds,
  icon,
  variant,
  description,
  isExpanded,
  onToggle,
  onPatientClick
}) => {
  const [copied, setCopied] = useState(false);

  const variantStyles = {
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-900',
      accent: 'bg-red-500',
      icon: 'text-red-600',
      count: 'bg-red-100 text-red-800'
    },
    warning: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-900',
      accent: 'bg-orange-500',
      icon: 'text-orange-600',
      count: 'bg-orange-100 text-orange-800'
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-900',
      accent: 'bg-blue-500',
      icon: 'text-blue-600',
      count: 'bg-blue-100 text-blue-800'
    }
  };

  const styles = variantStyles[variant];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(patientIds.join(', '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`${styles.bg} ${styles.border} border-2 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300`}>
      {/* Accent Bar */}
      <div className={`h-2 ${styles.accent}`} />
      
      {/* Content */}
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-6">
            <div className={`w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center ${styles.icon}`}>
              {icon}
            </div>
            <div>
              <h3 className={`text-2xl font-bold ${styles.text} mb-2`}>{title}</h3>
              <p className={`${styles.text} opacity-75`}>{description}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className={`${styles.count} px-6 py-3 rounded-2xl font-bold text-2xl min-w-[80px] text-center`}>
              {count}
            </div>
            
            {count > 0 && (
              <button
                onClick={onToggle}
                className={`w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center ${styles.icon} hover:shadow-md transition-shadow`}
              >
                {isExpanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
              </button>
            )}
          </div>
        </div>

        {isExpanded && count > 0 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h4 className={`text-lg font-bold ${styles.text}`}>Patient IDs</h4>
              <button
                onClick={copyToClipboard}
                className={`flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors ${styles.text}`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span className="font-medium">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span className="font-medium">Copy All</span>
                  </>
                )}
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
              {patientIds.map((patientId, index) => (
                <button
                  key={patientId}
                  onClick={() => onPatientClick?.(patientId)}
                  className={`
                    text-left px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 
                    transition-colors font-medium text-gray-800
                    ${onPatientClick ? 'cursor-pointer' : 'cursor-default'}
                  `}
                >
                  {index + 1}. {patientId}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const AlertPanel: React.FC<AlertPanelProps> = ({
  highRiskPatients,
  feverPatients,
  dataQualityIssues,
  className = '',
  onPatientClick
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  const totalAlerts = highRiskPatients.length + feverPatients.length + dataQualityIssues.length;

  return (
    <div className={`${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center space-x-6">
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl shadow-lg flex items-center justify-center">
            <Bell className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Alert Dashboard</h2>
            <p className="text-xl text-gray-600">Patient alerts requiring immediate attention</p>
          </div>
        </div>
        
        <div className={`px-8 py-4 rounded-2xl font-bold text-2xl ${
          totalAlerts > 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
        }`}>
          {totalAlerts} Active Alert{totalAlerts !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Alert Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <AlertSection
          title="High-Risk Patients"
          count={highRiskPatients.length}
          patientIds={highRiskPatients}
          icon={<AlertTriangle className="w-8 h-8" />}
          variant="error"
          description="Risk score ≥ 4 - Immediate attention required"
          isExpanded={expandedSections.has('highRisk')}
          onToggle={() => toggleSection('highRisk')}
          onPatientClick={onPatientClick}
        />
        
        <AlertSection
          title="Fever Patients"
          count={feverPatients.length}
          patientIds={feverPatients}
          icon={<Thermometer className="w-8 h-8" />}
          variant="warning"
          description="Temperature ≥ 99.6°F - Monitor closely"
          isExpanded={expandedSections.has('fever')}
          onToggle={() => toggleSection('fever')}
          onPatientClick={onPatientClick}
        />
        
        <AlertSection
          title="Data Quality Issues"
          count={dataQualityIssues.length}
          patientIds={dataQualityIssues}
          icon={<Database className="w-8 h-8" />}
          variant="info"
          description="Missing or invalid data - Requires review"
          isExpanded={expandedSections.has('dataIssues')}
          onToggle={() => toggleSection('dataIssues')}
          onPatientClick={onPatientClick}
        />
      </div>

      {totalAlerts === 0 && (
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="w-12 h-12 text-green-600" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-4">All Systems Operational!</h3>
          <p className="text-xl text-gray-600">No critical alerts detected at this time.</p>
        </div>
      )}
    </div>
  );
};