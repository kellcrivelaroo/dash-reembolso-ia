import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';

interface ChartProps {
  data: { name: string; value: number }[];
}

const ExpensesByCostCenterChart: React.FC<ChartProps> = ({ data }) => {
  const { theme } = useTheme();
  const isDarkMode = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  
  const axisColor = isDarkMode ? '#9ca3af' : '#6b7280';
  const tooltipBg = isDarkMode ? '#1f2937' : '#ffffff';
  const tooltipBorder = isDarkMode ? '#4b5563' : '#e5e7eb';
  const tooltipText = isDarkMode ? '#d1d5db' : '#374151';

  const tickFormatter = (value: string) => {
    if (value.length > 18) {
      return `${value.substring(0, 18)}...`;
    }
    return value;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 50, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'} />
        <XAxis type="number" stroke={axisColor} />
        <YAxis 
          dataKey="name" 
          type="category" 
          stroke={axisColor} 
          width={150} 
          tick={{ fontSize: 12, fill: axisColor }} 
          tickFormatter={tickFormatter}
        />
        <Tooltip
          contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, color: tooltipText }}
          labelStyle={{ color: tooltipText }}
          formatter={(value: number) => `R$ ${value.toFixed(2)}`}
        />
        <Legend wrapperStyle={{ color: axisColor }} />
        <Bar dataKey="value" name="Valor Gasto" fill="#139A9A" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ExpensesByCostCenterChart;