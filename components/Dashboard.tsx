import React from 'react';
import type { Reimbursement } from '../types';
import StatCard from './StatCard';
import StatusDistributionChart from './StatusDistributionChart';
import ExpensesByTypeChart from './ExpensesByTypeChart';
import ExpensesOverTimeChart from './ExpensesOverTimeChart';
import ExpensesByCostCenterChart from './ExpensesByCostCenterChart';
import ProcessList from './ProcessList';
import ThemeSwitcher from './ThemeSwitcher';
import FloatingAgent from './FloatingAgent';
import {
  calculateTotalReimbursed,
  calculateTotalProcesses,
  calculateAverageValue,
  getStatusDistribution,
  getExpensesOverTime,
  getExpensesByType,
  getExpensesByCostCenter,
  getTopExpenseType,
} from '../utils/dataProcessor';

interface DashboardProps {
  data: Reimbursement[];
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  // Process data for stats and charts
  const totalReimbursed = calculateTotalReimbursed(data);
  const totalProcesses = calculateTotalProcesses(data);
  const averageValue = calculateAverageValue(data);
  const topExpenseType = getTopExpenseType(data);

  const statusDistributionData = getStatusDistribution(data);
  const expensesOverTimeData = getExpensesOverTime(data);
  const expensesByTypeData = getExpensesByType(data);
  const expensesByCostCenterData = getExpensesByCostCenter(data);
  
  const statusCounts = statusDistributionData.reduce((acc, item) => {
    acc[item.name] = item.value;
    return acc;
  }, {} as Record<string, number>);


  return (
    <>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
                <img 
                    src="https://join4.com.br/wp-content/uploads/2025/07/logotipo-join4-automacao-de-processos-com-inteligencia.png" 
                    alt="Logotipo Join4" 
                    className="h-12"
                />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard de Reembolsos</h1>
                  <p className="mt-1 text-gray-600 dark:text-gray-400">Visão geral das solicitações de despesas.</p>
                </div>
            </div>
            <ThemeSwitcher />
          </div>
        </header>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Valor Total Reembolsado"
            value={`R$ ${totalReimbursed.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={<DollarSignIcon className="w-6 h-6" />}
          />
          <StatCard
            title="Total de Processos"
            value={totalProcesses}
            icon={<ListIcon className="w-6 h-6" />}
          />
          <StatCard
            title="Valor Médio por Processo"
            value={`R$ ${averageValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={<TrendingUpIcon className="w-6 h-6" />}
          />
           <StatCard
            title="Principal Despesa"
            value={topExpenseType}
            icon={<TagIcon className="w-6 h-6" />}
          />
          <StatCard
            title="Processos Concluídos"
            value={statusCounts['Concluído'] || 0}
            icon={<CheckCircleIcon className="w-6 h-6" />}
          />
           <StatCard
            title="Processos em Andamento"
            value={statusCounts['Em Andamento'] || 0}
            icon={<ClockIcon className="w-6 h-6" />}
          />
           <StatCard
            title="Processos Pendentes"
            value={statusCounts['Pendente'] || 0}
            icon={<ExclamationCircleIcon className="w-6 h-6" />}
          />
           <StatCard
            title="Processos Reprovados"
            value={statusCounts['Reprovado'] || 0}
            icon={<XCircleIcon className="w-6 h-6" />}
          />
        </div>

        {/* Charts */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Status Distribution */}
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg h-96">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Distribuição por Status</h3>
            <StatusDistributionChart data={statusDistributionData} />
          </div>

          {/* Expenses Over Time */}
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg h-96">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Despesas ao Longo do Tempo</h3>
            <ExpensesOverTimeChart data={expensesOverTimeData} />
          </div>

          {/* Expenses By Type */}
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg h-96">
             <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Despesas por Tipo</h3>
             <ExpensesByTypeChart data={expensesByTypeData} />
          </div>

          {/* Expenses By Cost Center */}
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg h-96">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Despesas por Centro de Custo</h3>
            <ExpensesByCostCenterChart data={expensesByCostCenterData} />
          </div>
        </div>
        
        {/* Process List */}
        <div className="mt-8">
          <ProcessList data={data} />
        </div>
      </div>

      <FloatingAgent fullData={data} />
    </>
  );
};


// Icon Components for StatCards
const DollarSignIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v1m0 10v1m-4-6h8m-4-7a9 9 0 110 18 9 9 0 010-18z" />
  </svg>
);

const ListIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
  </svg>
);

const TrendingUpIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const TagIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
  </svg>
);

const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ExclamationCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const XCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default Dashboard;