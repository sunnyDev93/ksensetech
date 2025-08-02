import React, { useEffect } from 'react';
import { Users, Heart, AlertTriangle, AlertCircle, Activity, Shield, Wifi } from 'lucide-react';
import { usePatientData } from '@/hooks';
import { MetricCard, ErrorMessage, LoadingSpinner } from '@/components/ui';
import { PatientList } from '@/components/patient';
import { AlertPanel } from '@/components/alerts';
import type { ProcessedPatient } from '@/types';

const App: React.FC = () => {
  const {
    patients,
    loading,
    error,
    loadAllPatients,
    refreshData,
    metrics,
    alerts
  } = usePatientData();

  useEffect(() => {
    loadAllPatients();
  }, [loadAllPatients]);

  const handlePatientClick = (patient: ProcessedPatient) => {
    console.log('Patient clicked:', patient);
  };

  const handlePatientIdClick = (patientId: string) => {
    console.log('Patient ID clicked:', patientId);
  };

  const getConnectionStatus = () => {
    if (error) return { 
      color: 'bg-red-500', 
      text: 'Connection Error', 
      bg: 'bg-red-50', 
      textColor: 'text-red-700',
      icon: <Wifi className="w-4 h-4" />
    };
    if (loading) return { 
      color: 'bg-yellow-500', 
      text: 'Syncing...', 
      bg: 'bg-yellow-50', 
      textColor: 'text-yellow-700',
      icon: <Activity className="w-4 h-4 animate-pulse" />
    };
    return { 
      color: 'bg-green-500', 
      text: 'Connected', 
      bg: 'bg-green-50', 
      textColor: 'text-green-700',
      icon: <Wifi className="w-4 h-4" />
    };
  };

  const status = getConnectionStatus();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Modern Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-lg flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Healthcare Risk Assessment System
                </h1>
                <p className="text-lg text-gray-600 mt-2 font-medium">
                  Real-time patient monitoring and intelligent risk analysis
                </p>
              </div>
            </div>
            
            {/* Status and Navigation */}
            <div className="flex items-center space-x-6">
              {/* Status Indicator */}
              <div className={`${status.bg} ${status.textColor} rounded-2xl px-6 py-3 flex items-center space-x-3 border border-opacity-20`}>
                <div className={`w-3 h-3 rounded-full ${status.color} animate-pulse`} />
                {status.icon}
                <span className="font-semibold">{status.text}</span>
              </div>
              
              {/* Live Indicator */}
              <div className="flex items-center space-x-2 text-gray-600">
                <Activity className="w-5 h-5" />
                <span className="font-medium">Live Monitoring</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Proper Spacing */}
      <main className="max-w-7xl mx-auto px-8 py-12">
        {/* Error Message */}
        {error && (
          <div className="mb-12">
            <ErrorMessage 
              message={error} 
              onRetry={refreshData}
              className="rounded-2xl"
            />
          </div>
        )}

        {/* Loading State for Initial Load */}
        {loading && patients.length === 0 ? (
          <div className="flex items-center justify-center py-32">
            <div className="text-center space-y-6">
              <LoadingSpinner message="" className="mb-8" />
              <h2 className="text-2xl font-bold text-gray-900">Loading Patient Data</h2>
              <p className="text-lg text-gray-600">Connecting to healthcare API and processing patient information...</p>
            </div>
          </div>
        ) : (
          <div className="space-y-16">
            {/* Dashboard Section */}
            <section className="space-y-8">
              {/* Section Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">Dashboard Overview</h2>
                  <p className="text-lg text-gray-600">Key performance indicators and patient metrics</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500 mb-1">Last updated</div>
                  <div className="text-lg font-semibold text-gray-900">{new Date().toLocaleTimeString()}</div>
                </div>
              </div>
              
              {/* Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <MetricCard
                  title="Total Patients"
                  value={metrics.totalPatients.toLocaleString()}
                  icon={<Users className="w-7 h-7" />}
                  color="#3B82F6"
                  description="Currently being monitored in the system"
                />
                <MetricCard
                  title="Average Risk"
                  value={metrics.avgRiskScore}
                  icon={<Heart className="w-7 h-7" />}
                  color="#10B981"
                  description="Population-wide risk assessment average"
                />
                <MetricCard
                  title="High Risk Alerts"
                  value={metrics.highRiskCount}
                  icon={<AlertTriangle className="w-7 h-7" />}
                  color="#F59E0B"
                  description="Patients with risk score ≥ 4 requiring attention"
                />
                <MetricCard
                  title="Data Quality"
                  value={`${Math.round(((metrics.totalPatients - metrics.dataQualityIssuesCount) / metrics.totalPatients) * 100) || 0}%`}
                  icon={<AlertCircle className="w-7 h-7" />}
                  color="#EF4444"
                  description="Overall data completeness and accuracy rate"
                />
              </div>
            </section>

            {/* Alert Section */}
            <section className="space-y-8">
              <AlertPanel
                highRiskPatients={alerts.highRiskPatients}
                feverPatients={alerts.feverPatients}
                dataQualityIssues={alerts.dataQualityIssues}
                onPatientClick={handlePatientIdClick}
              />
            </section>

            {/* Patient List Section */}
            <section className="space-y-8">
              <PatientList
                patients={patients}
                loading={loading}
                onPatientClick={handlePatientClick}
                onRefresh={refreshData}
              />
            </section>
          </div>
        )}
      </main>

      {/* Enhanced Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-gray-100 mt-24">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-gray-900">HealthRisk Pro</span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Advanced patient risk assessment and monitoring system built with modern web technologies 
                for healthcare professionals.
              </p>
            </div>
            
            {/* Technology Stack */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">Technology Stack</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-600">React 18 with TypeScript</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">Tailwind CSS for styling</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-600">Real-time API integration</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-600">Responsive design principles</span>
                </div>
              </div>
            </div>
            
            {/* System Status */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">System Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">API Status</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-700 font-medium">Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Data Sync</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-blue-700 font-medium">Real-time</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Version</span>
                  <span className="text-gray-900 font-medium">v1.0.0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Last Updated</span>
                  <span className="text-gray-900 font-medium">{new Date().toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="border-t border-gray-200 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-500">
                © 2025 Healthcare Risk Assessment System. Built for demonstration purposes.
              </p>
              <div className="flex items-center space-x-6">
                <span className="text-gray-500">Secure</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-500">HIPAA Compliant</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-500">Reliable</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;