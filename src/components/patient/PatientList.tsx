// src/components/patient/PatientList.tsx - COMPLETELY REDESIGNED
import React, { useState } from 'react';
import { Search, Filter, Users, RefreshCw, Grid, List, ChevronDown } from 'lucide-react';
import { PatientCard } from './PatientCard';
import { Button, LoadingSpinner } from '@/components/ui';
import type { ProcessedPatient } from '@/types';

interface PatientListProps {
  patients: ProcessedPatient[];
  loading?: boolean;
  onPatientClick?: (patient: ProcessedPatient) => void;
  onRefresh?: () => void;
  className?: string;
}

type SortField = 'name' | 'riskScore' | 'age' | 'visitDate';
type SortOrder = 'asc' | 'desc';
type FilterType = 'all' | 'highRisk' | 'fever' | 'dataIssues';
type ViewMode = 'grid' | 'list';

export const PatientList: React.FC<PatientListProps> = ({
  patients,
  loading = false,
  onPatientClick,
  onRefresh,
  className = ''
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('riskScore');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filter, setFilter] = useState<FilterType>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  // Filter patients based on search and filter criteria
  const filteredPatients = React.useMemo(() => {
    let filtered = patients.filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.patient_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Apply filter
    switch (filter) {
      case 'highRisk':
        filtered = filtered.filter(p => p.riskScore.total >= 4);
        break;
      case 'fever':
        filtered = filtered.filter(p => {
          const temp = typeof p.temperature === 'number' ? p.temperature : parseFloat(String(p.temperature));
          return !isNaN(temp) && temp >= 99.6;
        });
        break;
      case 'dataIssues':
        filtered = filtered.filter(p => p.hasDataQualityIssues);
        break;
    }

    // Sort patients
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortField) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'riskScore':
          aValue = a.riskScore.total;
          bValue = b.riskScore.total;
          break;
        case 'age':
          aValue = typeof a.age === 'number' ? a.age : parseInt(String(a.age));
          bValue = typeof b.age === 'number' ? b.age : parseInt(String(b.age));
          break;
        case 'visitDate':
          aValue = new Date(a.visit_date).getTime();
          bValue = new Date(b.visit_date).getTime();
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [patients, searchTerm, filter, sortField, sortOrder]);

  const getFilterCounts = () => {
    return {
      all: patients.length,
      highRisk: patients.filter(p => p.riskScore.total >= 4).length,
      fever: patients.filter(p => {
        const temp = typeof p.temperature === 'number' ? p.temperature : parseFloat(String(p.temperature));
        return !isNaN(temp) && temp >= 99.6;
      }).length,
      dataIssues: patients.filter(p => p.hasDataQualityIssues).length,
    };
  };

  const filterCounts = getFilterCounts();

  if (loading && patients.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-16">
        <LoadingSpinner message="Loading patient data..." />
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden ${className}`}>
      {/* Header Section */}
      <div className="px-8 py-8 border-b border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Patient Risk Assessment</h2>
            <p className="text-lg text-gray-600">Comprehensive patient monitoring and analysis</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* View Mode Toggle */}
            <div className="bg-gray-100 rounded-2xl p-2 flex">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-xl transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-sm text-blue-600' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-xl transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-sm text-blue-600' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            
            {onRefresh && (
              <Button
                onClick={onRefresh}
                isLoading={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold"
                size="md"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Refresh Data
              </Button>
            )}
          </div>
        </div>

        {/* Search Section */}
        <div className="space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-6 h-6 absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search patients by name, ID, or diagnosis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-4 text-lg rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Filter and Sort Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-3">
              {[
                { key: 'all' as FilterType, label: 'All Patients', count: filterCounts.all, color: 'blue' },
                { key: 'highRisk' as FilterType, label: 'High Risk', count: filterCounts.highRisk, color: 'red' },
                { key: 'fever' as FilterType, label: 'Fever', count: filterCounts.fever, color: 'orange' },
                { key: 'dataIssues' as FilterType, label: 'Data Issues', count: filterCounts.dataIssues, color: 'yellow' },
              ].map(({ key, label, count, color }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`px-6 py-3 rounded-2xl transition-all duration-200 flex items-center space-x-3 font-semibold ${
                    filter === key
                      ? `bg-${color}-100 text-${color}-800 border-2 border-${color}-200 shadow-sm`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
                  }`}
                >
                  <span>{label}</span>
                  <span className={`px-2 py-1 rounded-lg text-sm font-bold ${
                    filter === key ? `bg-${color}-200` : 'bg-white'
                  }`}>
                    {count}
                  </span>
                </button>
              ))}
            </div>

            {/* Sort Controls */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700 font-medium">Sort by:</span>
              </div>
              
              <div className="relative">
                <select
                  value={`${sortField}-${sortOrder}`}
                  onChange={(e) => {
                    const [field, order] = e.target.value.split('-') as [SortField, SortOrder];
                    setSortField(field);
                    setSortOrder(order);
                  }}
                  className="appearance-none bg-white border-2 border-gray-200 rounded-2xl px-6 py-3 pr-12 font-semibold text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="riskScore-desc">Risk Score (High to Low)</option>
                  <option value="riskScore-asc">Risk Score (Low to High)</option>
                  <option value="name-asc">Name (A to Z)</option>
                  <option value="name-desc">Name (Z to A)</option>
                  <option value="age-desc">Age (Oldest First)</option>
                  <option value="age-asc">Age (Youngest First)</option>
                  <option value="visitDate-desc">Visit Date (Newest First)</option>
                  <option value="visitDate-asc">Visit Date (Oldest First)</option>
                </select>
                <ChevronDown className="w-5 h-5 absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="px-8 py-6 bg-gray-50 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <span className="text-lg font-semibold text-gray-900">
              Showing {filteredPatients.length} of {patients.length} patients
            </span>
            {filter !== 'all' && (
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-xl text-sm font-semibold">
                Filtered by: {filter === 'highRisk' ? 'High Risk' : filter === 'dataIssues' ? 'Data Issues' : 'Fever'}
              </span>
            )}
          </div>
          
          {(searchTerm || filter !== 'all') && filteredPatients.length === 0 && (
            <Button
              onClick={() => {
                setSearchTerm('');
                setFilter('all');
              }}
              variant="secondary"
              className="rounded-2xl"
            >
              Clear all filters
            </Button>
          )}
        </div>
      </div>

      {/* Patient Grid/List */}
      <div className="p-8">
        {filteredPatients.length > 0 ? (
          <div className={
            viewMode === 'grid' 
              ? "grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-8"
              : "space-y-6"
          }>
            {filteredPatients.map((patient) => (
              <PatientCard
                key={patient.patient_id}
                patient={patient}
                onClick={onPatientClick}
                className="transform transition-all duration-300 hover:scale-[1.02]"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Users className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {searchTerm || filter !== 'all' ? 'No patients match your criteria' : 'No patients found'}
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              {searchTerm || filter !== 'all' 
                ? 'Try adjusting your search terms or filters to find the patients you\'re looking for.'
                : 'Patient data will appear here once loaded from the healthcare system.'
              }
            </p>
            {(searchTerm || filter !== 'all') && (
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setFilter('all');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-semibold"
              >
                Show All Patients
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Loading Overlay */}
      {loading && patients.length > 0 && (
        <div className="absolute inset-0 bg-white bg-opacity-90 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <LoadingSpinner message="Refreshing patient data..." />
          </div>
        </div>
      )}
    </div>
  );
};