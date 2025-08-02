# 🏥 Healthcare Risk Assessment System

A comprehensive React TypeScript application for real-time patient risk monitoring and data quality analysis in healthcare environments. Built with modern web technologies and enterprise-grade architecture.

![Healthcare Risk Assessment System](https://img.shields.io/badge/Healthcare-Risk%20Assessment-blue)
![React](https://img.shields.io/badge/React-18.x-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-blue)

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Architecture](#-architecture)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
- [Risk Scoring Algorithm](#-risk-scoring-algorithm)
- [API Integration](#-api-integration)
- [Project Structure](#-project-structure)
- [Components](#-components)
- [Development](#-development)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🎯 Core Functionality
- **Real-time Risk Assessment** - Automated calculation of patient risk scores based on vital signs
- **Data Quality Monitoring** - Detection and reporting of missing or invalid patient data
- **Alert System** - Immediate identification of high-risk patients and fever cases
- **Interactive Dashboard** - Comprehensive metrics and KPIs for healthcare professionals
- **Patient Management** - Advanced search, filtering, and sorting capabilities

### 🎨 User Experience
- **Responsive Design** - Seamless experience across desktop, tablet, and mobile devices
- **Modern UI/UX** - Clean, professional interface designed for healthcare environments
- **Real-time Updates** - Live data synchronization with automatic refresh capabilities
- **Accessibility** - WCAG compliant design with proper contrast and focus states
- **Performance Optimized** - Fast loading times and smooth interactions

### 🔧 Technical Features
- **Type Safety** - Complete TypeScript coverage for robust development
- **Error Handling** - Comprehensive error boundaries and retry mechanisms
- **API Resilience** - Built-in rate limiting handling and automatic retries
- **Modular Architecture** - Scalable component structure for easy maintenance
- **State Management** - Efficient React hooks-based state management

## 🏗️ Architecture

### Technology Stack
- **Frontend Framework**: React 18 with TypeScript 5.x
- **Styling**: Tailwind CSS 3.x with custom design system
- **Build Tool**: Vite for fast development and optimized builds
- **Icons**: Lucide React for consistent iconography
- **API Client**: Native Fetch API with custom retry logic

### Design Patterns
- **Component Composition** - Reusable, composable UI components
- **Custom Hooks** - Encapsulated stateful logic for data fetching and processing
- **Separation of Concerns** - Clear separation between UI, business logic, and data layers
- **Error Boundaries** - Graceful error handling and user feedback
- **Performance Optimization** - Memoization and efficient re-rendering

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **Git** for version control
- **Modern web browser** (Chrome, Firefox, Safari, Edge)

## 🛠️ Installation

### 1. Install Dependencies
```bash
# Install base dependencies
npm install

# Install additional required packages
npm install lucide-react

# Install development dependencies
npm install -D @types/node tailwindcss postcss autoprefixer
```

### 2. Setup Tailwind CSS
```bash
# Initialize Tailwind CSS
npx tailwindcss init -p
```

### 3. Configure Environment
```bash
# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
nano .env
```

### 4. Start Development Server
```bash
# Start the development server
npm run dev

# Application will be available at http://localhost:5173
```

## 🎯 Usage

### Basic Operations

#### 1. Dashboard Overview
- View key performance indicators and metrics
- Monitor total patients, average risk scores, and alerts
- Track data quality and system status

#### 2. Patient Management
- Search patients by name, ID, or diagnosis
- Filter by risk level, fever status, or data quality issues
- Sort by various criteria (risk score, age, visit date)
- Switch between grid and list view modes

#### 3. Risk Assessment
- Automatic calculation based on blood pressure, temperature, and age
- Color-coded risk indicators (Green: Low, Yellow: Medium, Orange: High, Red: Critical)
- Detailed risk score breakdown for each patient

#### 4. Alert Monitoring
- Real-time alerts for high-risk patients (score ≥ 4)
- Fever patient tracking (temperature ≥ 99.6°F)
- Data quality issue identification and reporting

### Advanced Features

#### Custom Filtering
```typescript
// Example: Filter high-risk patients
const highRiskPatients = patients.filter(patient => 
  patient.riskScore.total >= 4
);

// Example: Filter patients with fever
const feverPatients = patients.filter(patient => {
  const temp = parseTemperature(patient.temperature);
  return temp !== null && temp >= 99.6;
});
```

#### Data Export
```typescript
// Example: Export patient IDs to clipboard
const exportPatientIds = (patientIds: string[]) => {
  navigator.clipboard.writeText(patientIds.join(', '));
};
```

## 📊 Risk Scoring Algorithm

### Blood Pressure Risk Assessment (0-4 points)
| Category | Systolic (mmHg) | Diastolic (mmHg) | Points |
|----------|----------------|------------------|---------|
| **Normal** | <120 | AND <80 | 1 |
| **Elevated** | 120-129 | AND <80 | 2 |
| **Stage 1 Hypertension** | 130-139 | OR 80-89 | 3 |
| **Stage 2 Hypertension** | ≥140 | OR ≥90 | 4 |

### Temperature Risk Assessment (0-2 points)
| Category | Temperature (°F) | Points |
|----------|------------------|---------|
| **Normal** | ≤99.5 | 0 |
| **Low Fever** | 99.6-100.9 | 1 |
| **High Fever** | ≥101.0 | 2 |

### Age Risk Assessment (1-2 points)
| Category | Age Range | Points |
|----------|-----------|---------|
| **Young Adult** | <40 years | 1 |
| **Middle Age** | 40-65 years | 1 |
| **Senior** | >65 years | 2 |

### Total Risk Calculation
```typescript
const totalRisk = bloodPressureRisk + temperatureRisk + ageRisk;

// Risk Categories:
// 1-2: Low Risk (Green)
// 3-4: Medium Risk (Yellow)
// 5-6: High Risk (Orange)
// 7+: Critical Risk (Red)
```

### Data Quality Rules
- **Invalid Blood Pressure**: Missing systolic/diastolic, non-numeric values
- **Invalid Temperature**: Non-numeric values, null/undefined
- **Invalid Age**: Non-numeric values, null/undefined
- **Scoring**: Invalid data receives 0 points for that category

## 🔌 API Integration

### Endpoint Configuration
```typescript
const API_CONFIG = {
  BASE_URL: 'https://assessment.ksensetech.com/api',
  API_KEY: 'your-api-key-here',
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 20,
} as const;
```

### API Features
- **Rate Limiting Handling** - Automatic retry with exponential backoff
- **Error Recovery** - Retry logic for 5xx server errors
- **Pagination Support** - Efficient loading of large datasets
- **Request Authentication** - API key-based authentication

### Sample API Response
```json
{
  "data": [
    {
      "patient_id": "DEMO001",
      "name": "TestPatient, John",
      "age": 45,
      "gender": "M",
      "blood_pressure": "120/80",
      "temperature": 98.6,
      "visit_date": "2024-01-15",
      "diagnosis": "Sample_Hypertension",
      "medications": "DemoMed_A 10mg, TestDrug_B 500mg"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 50,
    "totalPages": 10,
    "hasNext": true,
    "hasPrevious": false
  },
  "metadata": {
    "timestamp": "2025-07-15T23:01:05.059Z",
    "version": "v1.0",
    "requestId": "123"
  }
}
```

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── ui/                 # Basic UI components
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── MetricCard.tsx
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   └── index.ts
│   ├── patient/            # Patient-specific components
│   │   ├── PatientCard.tsx
│   │   ├── PatientList.tsx
│   │   └── index.ts
│   ├── alerts/             # Alert and notification components
│   │   ├── AlertPanel.tsx
│   │   ├── AlertBanner.tsx
│   │   └── index.ts
│   └── index.ts
├── hooks/                  # Custom React hooks
│   ├── useApiCall.ts       # API call management
│   ├── usePatientData.ts   # Patient data processing
│   └── index.ts
├── types/                  # TypeScript type definitions
│   ├── api.ts              # API response types
│   ├── patient.ts          # Patient data types
│   └── index.ts
├── utils/                  # Utility functions and constants
│   ├── constants.ts        # Application constants
│   ├── dataParser.ts       # Data parsing utilities
│   ├── riskCalculations.ts # Risk scoring logic
│   └── index.ts
├── App.tsx                 # Main application component
├── App.css                 # Application styles
├── index.css               # Global styles
└── main.tsx               # Application entry point
```

## 🧩 Components

### Core Components

#### MetricCard
```typescript
interface MetricCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  description: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  onClick?: () => void;
}
```

#### PatientCard
```typescript
interface PatientCardProps {
  patient: ProcessedPatient;
  onClick?: (patient: ProcessedPatient) => void;
  showDetailedRisk?: boolean;
}
```

#### AlertPanel
```typescript
interface AlertPanelProps {
  highRiskPatients: string[];
  feverPatients: string[];
  dataQualityIssues: string[];
  onPatientClick?: (patientId: string) => void;
}
```

### Custom Hooks

#### useApiCall
```typescript
const useApiCall = (): {
  loading: boolean;
  error: string | null;
  apiCall: <T>(endpoint: string, options?: RequestInit) => Promise<T>;
  clearError: () => void;
}
```

#### usePatientData
```typescript
const usePatientData = (): {
  patients: ProcessedPatient[];
  loading: boolean;
  error: string | null;
  loadAllPatients: () => Promise<void>;
  refreshData: () => Promise<void>;
  metrics: PatientMetrics;
  alerts: AlertData;
}
```

## 💻 Development

### Development Guidelines

#### Code Style
- Use TypeScript for all new files
- Follow React functional component patterns
- Implement proper error boundaries
- Use meaningful component and variable names
- Add JSDoc comments for complex functions

#### Performance Best Practices
- Use `useMemo` for expensive calculations
- Implement `useCallback` for event handlers
- Minimize re-renders with proper dependency arrays
- Lazy load components when appropriate

### Environment Variables
```bash
# Production environment variables
VITE_API_BASE_URL=https://your-api-domain.com/api
VITE_API_KEY=your-production-api-key
VITE_APP_VERSION=1.0.0
```

[⬆ Back to Top](#-healthcare-risk-assessment-system)
