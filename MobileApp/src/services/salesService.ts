import apiClient from './apiClient';
import {formatReportDate} from './inventoryService';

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

export interface SalesReportMasterDto {
  reportId: number;
  reportDate: string;
  submittedBy: string;
}

export interface SalesReportExpenseDto {
  description: string;
  amount: number;
}

export interface SalesReportDetailDto {
  reportId: number;
  reportDate: string;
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
  expenses: SalesReportExpenseDto[];
}

export interface GroupedSalesReports {
  today: SalesReportMasterDto[];
  yesterday: SalesReportMasterDto[];
  lastWeek: SalesReportMasterDto[];
  thisMonth: SalesReportMasterDto[];
  lastMonth: SalesReportMasterDto[];
}

function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toIsoDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function groupSalesReportsByPeriod(
  reports: SalesReportMasterDto[],
): GroupedSalesReports {
  const today = startOfDay(new Date());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const weekStart = new Date(today);
  weekStart.setDate(weekStart.getDate() - 7);

  const lastMonthRef = new Date(today);
  lastMonthRef.setMonth(lastMonthRef.getMonth() - 1);
  const lastMonthMonth = lastMonthRef.getMonth();
  const lastMonthYear = lastMonthRef.getFullYear();

  const todayKey = toIsoDateKey(today);
  const yesterdayKey = toIsoDateKey(yesterday);

  const groups: GroupedSalesReports = {
    today: [],
    yesterday: [],
    lastWeek: [],
    thisMonth: [],
    lastMonth: [],
  };

  for (const report of reports) {
    const reportDate = parseIsoDate(report.reportDate);

    if (report.reportDate === todayKey) {
      groups.today.push(report);
    } else if (report.reportDate === yesterdayKey) {
      groups.yesterday.push(report);
    } else if (reportDate >= weekStart && reportDate < yesterday) {
      groups.lastWeek.push(report);
    } else if (
      reportDate.getMonth() === today.getMonth() &&
      reportDate.getFullYear() === today.getFullYear() &&
      reportDate < weekStart
    ) {
      groups.thisMonth.push(report);
    } else if (
      reportDate.getMonth() === lastMonthMonth &&
      reportDate.getFullYear() === lastMonthYear
    ) {
      groups.lastMonth.push(report);
    }
  }

  return groups;
}

export {formatReportDate};

export const submitSalesReport = async (
  report: SubmitSalesReportRequest,
): Promise<SubmitSalesReportResponse> => {
  const response = await apiClient.post<SubmitSalesReportResponse>(
    '/salesreport/submit',
    report,
  );
  return response.data;
};

export const getSalesReportMasters = async (): Promise<
  SalesReportMasterDto[]
> => {
  const response = await apiClient.get<SalesReportMasterDto[]>(
    '/salesreport/masters',
  );
  return response.data;
};

export const getSalesReportDetail = async (
  reportId: number,
): Promise<{
  reportDate: string;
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
  expenses: SalesReportExpenseDto[];
}> => {
  const response = await apiClient.get<SalesReportDetailDto>(
    `/salesreport/${reportId}`,
  );
  const detail = response.data;

  return {
    reportDate: formatReportDate(detail.reportDate),
    cashStartAmount: detail.cashStartAmount,
    gcashTotalAmount: detail.gcashTotalAmount,
    cashEndTotal: detail.cashEndTotal,
    cashBalance: detail.cashBalance,
    netSales: detail.netSales,
    cashOut: detail.cashOut,
    totalBowlsSold: detail.totalBowlsSold,
    deno5: detail.deno5,
    deno10: detail.deno10,
    deno20: detail.deno20,
    deno50: detail.deno50,
    deno100: detail.deno100,
    deno500: detail.deno500,
    deno1000: detail.deno1000,
    expenses: detail.expenses,
  };
};
