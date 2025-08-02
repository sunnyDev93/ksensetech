import React from 'react';
import { X, AlertTriangle, Info, CheckCircle } from 'lucide-react';

interface AlertBannerProps {
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message?: string;
  actions?: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
  permanent?: boolean;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  type,
  title,
  message,
  actions,
  onDismiss,
  className = '',
  permanent = false
}) => {
  const config = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: <CheckCircle className="w-5 h-5" />,
      iconColor: 'text-green-600'
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      icon: <AlertTriangle className="w-5 h-5" />,
      iconColor: 'text-yellow-600'
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: <AlertTriangle className="w-5 h-5" />,
      iconColor: 'text-red-600'
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: <Info className="w-5 h-5" />,
      iconColor: 'text-blue-600'
    }
  };

  const { bg, border, text, icon, iconColor } = config[type];

  return (
    <div className={`${bg} ${border} border rounded-lg p-4 ${className}`}>
      <div className="flex items-start">
        <div className={`${iconColor} flex-shrink-0 mr-3`}>
          {icon}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className={`text-sm font-medium ${text}`}>
            {title}
          </h3>
          {message && (
            <p className={`mt-1 text-sm ${text} opacity-75`}>
              {message}
            </p>
          )}
          {actions && (
            <div className="mt-3">
              {actions}
            </div>
          )}
        </div>

        {!permanent && onDismiss && (
          <button
            onClick={onDismiss}
            className={`${text} hover:opacity-75 transition-opacity ml-3 flex-shrink-0`}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
