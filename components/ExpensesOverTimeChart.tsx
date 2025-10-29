import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';

interface ChartProps {
  data: { name: string; valor: number }[];
}

const ExpensesOverTimeChart: React.FC<ChartProps> = ({ data }) => {
  const { theme } = useTheme();
  const isDarkMode = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  
  const axisColor = isDarkMode ? '#9ca3af' : '#6b7280';
  const tooltipBg = isDarkMode ? '#1f2937' : '#ffffff';
  const tooltipBorder = isDarkMode ? '#4b5563' : '#e5e7eb';
  const tooltipText = isDarkMode ? '#d1d5db' : '#374151';

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'} />
        <XAxis dataKey="name" stroke={axisColor} tick={{ fill: axisColor }} />
        <YAxis stroke={axisColor} tick={{ fill: axisColor }} />
        <Tooltip
          contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, color: tooltipText }}
          labelStyle={{ color: tooltipText }}
          formatter={(value: number) => `R$ ${value.toFixed(2)}`}
        />
        <Legend wrapperStyle={{ color: axisColor }} />
        <Line type="monotone" dataKey="valor" stroke="#139A9A" activeDot={{ r: 8 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default ExpensesOverTimeChart;