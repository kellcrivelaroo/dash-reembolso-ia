import React, { useState, useEffect } from 'react';
import type { Reimbursement, Expense } from './types';
import Dashboard from './components/Dashboard';
import { DATA_URL } from './constants';
import { ThemeProvider } from './contexts/ThemeContext';

const AppContent: React.FC = () => {
  const [data, setData] = useState<Reimbursement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(DATA_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const jsonData = await response.json();

        if (jsonData && typeof jsonData === 'object' && !Array.isArray(jsonData)) {
          
          const getStatus = (code: string): string => {
            switch (code) {
              case '3': return 'Pendente';
              case '6': return 'Concluído';
              case '8': return 'Reprovado';
              default: return 'Em Andamento';
            }
          };

          const transformedData = Object.values(jsonData).map((apiItem: any): Reimbursement => {
            
            const expenses: Expense[] = (apiItem.dadosGridGDESPESA || []).map((expenseItem: any): Expense => ({
              tipo_despesa: expenseItem.TIPO_DESPESA || 'Não especificado',
              valor: parseFloat(expenseItem.VALOR_DESPESA_CORPORAT || expenseItem.VALOR_DESPESA || '0'),
              data: apiItem.DT_INICIO,
            }));

            return {
              processo: apiItem.COD_PROCESSO_F || 'N/A',
              status: getStatus(apiItem.COD_ETAPA_F),
              solicitante: apiItem.COLABORADOR || 'N/A',
              data_solicitacao: apiItem.DT_INICIO || new Date().toISOString().split('T')[0],
              centro_custo: apiItem.LT_CENTRO_CUSTO || 'N/A',
              valor_total: parseFloat(apiItem.VALOR_TOTAL_DESPESA || '0'),
              despesas: expenses,
            };
          });
          setData(transformedData);
        } else {
          throw new Error("Formato de dados inesperado recebido da API. Esperava um objeto.");
        }
       
      } catch (e) {
        if (e instanceof Error) {
            setError(`Falha ao buscar dados: ${e.message}`);
        } else {
            setError("Ocorreu um erro desconhecido.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p className="mt-4 text-lg">Carregando dados do dashboard...</p>
    </div>
  );

  const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900 text-white">
      <div className="bg-red-500 border border-red-400 text-white px-4 py-3 rounded-lg relative" role="alert">
        <strong className="font-bold">Erro!</strong>
        <span className="block sm:inline ml-2">{message}</span>
      </div>
    </div>
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorDisplay message={error} />;
  }

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <Dashboard data={data} />
    </div>
  );
};


const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};


export default App;