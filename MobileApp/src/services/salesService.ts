import apiClient from './apiClient';

export interface SubmitSalesReportExpense {
  description: string;
  amount: number;
}

export interface SubmitSalesReportRequest {
  cashStartAmount: number;
  gcashTotalAmount: number;
  cashEndTotal: number;
  cashBalance: number;
  netSales: number;
  cashOut: number;
  totalBowlsSold: number;
  deno5: number;
  deno10: number;
  deno20: number;
  deno50: number;
  deno100: number;
  deno500: number;
  deno1000: number;
  expenses: SubmitSalesReportExpense[];
}

export interface SubmitSalesReportResponse {
  reportId: number;
  reportDate: string;
}

export const submitSalesReport = async (
  report: SubmitSalesReportRequest,
): Promise<SubmitSalesReportResponse> => {
  const response = await apiClient.post<SubmitSalesReportResponse>(
    '/salesreport/submit',
    report,
  );
  return response.data;
};
