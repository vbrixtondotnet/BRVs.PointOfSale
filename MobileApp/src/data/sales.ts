export const CASH_DENOMINATIONS = [5, 10, 20, 50, 100, 500, 1000] as const;

export type CashDenomination = (typeof CASH_DENOMINATIONS)[number];

export interface ExpenseLine {
  id: string;
  description: string;
  amount: number;
}

export interface GCashLine {
  id: string;
  amount: number;
}

export interface DenominationRow {
  denomination: CashDenomination;
  count: number;
}

export function createExpenseLine(): ExpenseLine {
  return {
    id: `expense-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    description: '',
    amount: 0,
  };
}

export function createGCashLine(): GCashLine {
  return {
    id: `gcash-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    amount: 0,
  };
}

export function createInitialDenominations(): DenominationRow[] {
  return CASH_DENOMINATIONS.map(denomination => ({
    denomination,
    count: 0,
  }));
}

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calcDenominationAmount(
  denomination: number,
  count: number,
): number {
  return roundCurrency(denomination * count);
}

export function sanitizeDecimalInput(text: string): string | null {
  let cleaned = text.replace(/[^0-9.]/g, '');
  const dotIndex = cleaned.indexOf('.');
  if (dotIndex !== -1) {
    const whole = cleaned.slice(0, dotIndex);
    const fraction = cleaned.slice(dotIndex + 1).replace(/\./g, '').slice(0, 2);
    cleaned = `${whole}.${fraction}`;
  }
  return cleaned;
}

export function parseDecimal(text: string): number {
  const parsed = parseFloat(text);
  if (Number.isNaN(parsed)) {
    return 0;
  }
  return roundCurrency(Math.max(0, parsed));
}

export function sanitizeIntegerInput(text: string): string | null {
  if (text === '') {
    return '';
  }
  if (!/^\d+$/.test(text)) {
    return null;
  }
  return text;
}

export function parseInteger(text: string): number {
  const parsed = parseInt(text, 10);
  return Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
}

export function formatDecimalDisplay(value: number): string {
  return value.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatCurrency(value: number): string {
  return `₱${formatDecimalDisplay(value)}`;
}

export function calcTotalExpenses(expenses: ExpenseLine[]): number {
  return roundCurrency(expenses.reduce((sum, item) => sum + item.amount, 0));
}

export function calcCashBalance(
  cashStartAmount: number,
  totalExpenses: number,
): number {
  return roundCurrency(cashStartAmount - totalExpenses);
}

export function calcTotalGCashPayments(payments: GCashLine[]): number {
  return roundCurrency(payments.reduce((sum, item) => sum + item.amount, 0));
}

export function calcNetSales(
  cashEndTotal: number,
  totalGCashPayments: number,
  cashStartBalance: number,
): number {
  return roundCurrency(
    cashEndTotal + totalGCashPayments - cashStartBalance,
  );
}
