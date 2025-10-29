import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';

interface ChartProps {
  data: { name: string; value: number }[];
}

const statusColors: { [key: string]: string } = {
  'Concluído': '#139A9A', // Secondary
  'Pendente': '#60a5fa',  // Light Blue (more distinct)
  'Reprovado': '#ef4444', // Red (semantic)
  'Em Andamento': '#F8992E', // Primary
};

const StatusDistributionChart: React.FC<ChartProps> = ({ data }) => {
  const { theme } = useTheme();
  const isDarkMode = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const axisColor = isDarkMode ? '#9ca3af' : '#6b7280';
  const tooltipBg = isDarkMode ? '#1f2937' : '#ffffff';
  const tooltipBorder = isDarkMode ? '#4b5563' : '#e5e7eb';
  const tooltipText = isDarkMode ? '#d1d5db' : '#374151';

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
        <Pie
          data={data}
          cx="40%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          nameKey="name"
          label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
            const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
            const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
            const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
            return (
              <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                {`${(percent * 100).toFixed(0)}%`}
              </text>
            );
          }}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={statusColors[entry.name] || '#cccccc'} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, color: tooltipText }}
          labelStyle={{ color: tooltipText }}
        />
        <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ color: axisColor }} />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default StatusDistributionChart;