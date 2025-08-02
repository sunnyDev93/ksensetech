import React from 'react';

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
  className?: string;
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon,
  color,
  description,
  trend,
  className = '',
  onClick
}) => {
  const isClickable = !!onClick;

  return (
    <div 
      className={`
        bg-white rounded-2xl shadow-sm border border-gray-100 p-8 
        transition-all duration-300 hover:shadow-xl hover:border-gray-200
        ${isClickable ? 'cursor-pointer hover:-translate-y-1' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {/* Icon and Title Row */}
      <div className="flex items-center justify-between mb-6">
        <div 
          className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm"
          style={{ backgroundColor: `${color}15` }}
        >
          <div style={{ color: color }} className="w-7 h-7">
            {icon}
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-2">
            {title}
          </h3>
          <div className="text-4xl font-bold text-gray-900 leading-none">
            {value}
          </div>
        </div>
        
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
        
        {trend && (
          <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium ${
            trend.isPositive 
              ? 'bg-green-50 text-green-700' 
              : 'bg-red-50 text-red-700'
          }`}>
            <span>{trend.isPositive ? '↗' : '↘'}</span>
            <span>{Math.abs(trend.value)}%</span>
          </div>
        )}
      </div>
    </div>
  );
};