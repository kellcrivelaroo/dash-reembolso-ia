
export interface Expense {
  tipo_despesa: string;
  valor: number;
  data: string;
}

export interface Reimbursement {
  processo: string;
  status: string;
  solicitante: string;
  data_solicitacao: string;
  centro_custo: string;
  valor_total: number;
  despesas: Expense[];
}
