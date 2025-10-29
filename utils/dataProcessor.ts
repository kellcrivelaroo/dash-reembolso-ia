import type { Reimbursement } from '../types';

// Total value of all reimbursements
export const calculateTotalReimbursed = (data: Reimbursement[]): number => {
  return data.reduce((sum, item) => sum + item.valor_total, 0);
};

// Total number of reimbursement processes
export const calculateTotalProcesses = (data: Reimbursement[]): number => {
  return data.length;
};

// Average value per process
export const calculateAverageValue = (data: Reimbursement[]): number => {
  if (data.length === 0) return 0;
  const total = calculateTotalReimbursed(data);
  return total / data.length;
};

// Distribution of statuses
export const getStatusDistribution = (data: Reimbursement[]): { name: string; value: number }[] => {
  const statusCounts = data.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  return Object.entries(statusCounts).map(([name, value]) => ({ name, value }));
};

// Expenses over time (by month)
export const getExpensesOverTime = (data: Reimbursement[]): { name: string; valor: number }[] => {
  const monthlyExpenses: { [key: string]: number } = {};

  data.forEach(item => {
    // Assuming data_solicitacao is in 'YYYY-MM-DD' format
    const date = new Date(item.data_solicitacao + 'T00:00:00');
    const monthYear = date.toLocaleString('pt-BR', { month: 'short', year: '2-digit' });
    
    if (!monthlyExpenses[monthYear]) {
      monthlyExpenses[monthYear] = 0;
    }
    monthlyExpenses[monthYear] += item.valor_total;
  });
  
  const dateMap = Object.keys(monthlyExpenses).reduce((acc, monthYear) => {
    const [monthStr, yearStr] = monthYear.split('/');
    const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const monthIndex = months.findIndex(m => monthStr.toLowerCase().startsWith(m));
    const year = parseInt(yearStr, 10) + 2000;
    acc[monthYear] = new Date(year, monthIndex);
    return acc;
  }, {} as Record<string, Date>);


  const sortedMonths = Object.keys(monthlyExpenses).sort((a, b) => {
      return dateMap[a].getTime() - dateMap[b].getTime();
  });

  return sortedMonths.map(month => ({
    name: month,
    valor: monthlyExpenses[month],
  }));
};


// Expenses by type
export const getExpensesByType = (data: Reimbursement[]): { name: string; value: number }[] => {
  const typeTotals = data
    .flatMap(item => item.despesas)
    .reduce((acc, expense) => {
      const typeName = expense.tipo_despesa || 'Não especificado';
      acc[typeName] = (acc[typeName] || 0) + expense.valor;
      return acc;
    }, {} as { [key: string]: number });
  
  return Object.entries(typeTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

// Expenses by cost center
export const getExpensesByCostCenter = (data: Reimbursement[]): { name: string; value: number }[] => {
    const centerTotals = data.reduce((acc, item) => {
        const centerName = item.centro_custo || 'Não especificado';
        acc[centerName] = (acc[centerName] || 0) + item.valor_total;
        return acc;
    }, {} as { [key: string]: number });

    return Object.entries(centerTotals)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);
};

export const getTopExpenseType = (data: Reimbursement[]): string => {
  const typeTotals = data
    .flatMap(item => item.despesas)
    .reduce((acc, expense) => {
      const typeName = expense.tipo_despesa || 'Não especificado';
      acc[typeName] = (acc[typeName] || 0) + expense.valor;
      return acc;
    }, {} as { [key: string]: number });
  
  const sortedTypes = Object.entries(typeTotals)
    .sort((a, b) => b[1] - a[1]);

  return sortedTypes.length > 0 ? sortedTypes[0][0] : 'N/A';
};
