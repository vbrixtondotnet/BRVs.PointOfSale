import React, {useMemo} from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {DataTable} from 'react-native-paper';
import {COMPANY} from '../constants/company';
import {
  CASH_DENOMINATIONS,
  calcDenominationAmount,
  calcTotalExpenses,
  formatCurrency,
  type DenominationRow,
} from '../data/sales';
import type {SalesReportExpenseDto} from '../services/salesService';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

const companyLogo = require('../assets/images/company-logo.png');

const A4_WIDTH_RATIO = 210 / 297;

const EXPENSE_COLUMNS = [
  {key: 'description', label: 'Description', flex: 2, numeric: false},
  {key: 'amount', label: 'Amount', flex: 1, numeric: true},
] as const;

const DENOMINATION_COLUMNS = [
  {key: 'denomination', label: 'Denomination', flex: 1.2, numeric: true},
  {key: 'count', label: 'Count', flex: 1, numeric: true},
  {key: 'amount', label: 'Amount', flex: 1, numeric: true},
] as const;

export interface SalesReportDocumentProps {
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

function buildDenominationRows(props: SalesReportDocumentProps): DenominationRow[] {
  const counts: Record<number, number> = {
    5: props.deno5,
    10: props.deno10,
    20: props.deno20,
    50: props.deno50,
    100: props.deno100,
    500: props.deno500,
    1000: props.deno1000,
  };

  return CASH_DENOMINATIONS.map(denomination => ({
    denomination,
    count: counts[denomination] ?? 0,
  }));
}

function SummaryRow({
  label,
  amount,
  fontSize,
  bold,
}: {
  label: string;
  amount: number;
  fontSize: number;
  bold?: boolean;
}) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, {fontSize}, bold && styles.summaryLabelBold]}>
        {label}
      </Text>
      <Text
        style={[
          styles.summaryAmount,
          {fontSize},
          bold && styles.summaryAmountBold,
        ]}>
        {formatCurrency(amount)}
      </Text>
    </View>
  );
}

export function SalesReportDocument(props: SalesReportDocumentProps) {
  const {isTablet, fontSize, spacing, width} = useResponsive();
  const docMaxWidth = isTablet ? Math.min(width * 0.82, 760) : width - spacing * 2;
  const logoSize = isTablet ? 100 : 72;
  const bodyFont = fontSize.small;
  const headerFont = fontSize.body;
  const docMinHeight = docMaxWidth / A4_WIDTH_RATIO;

  const denominations = useMemo(() => buildDenominationRows(props), [props]);
  const totalExpenses = useMemo(
    () =>
      calcTotalExpenses(
        props.expenses.map((expense, index) => ({
          id: `expense-${index}`,
          description: expense.description,
          amount: expense.amount,
        })),
      ),
    [props.expenses],
  );

  return (
    <View style={[styles.pageShell, {padding: spacing * 0.5}]}>
      <View
        style={[
          styles.document,
          {
            width: docMaxWidth,
            minHeight: docMinHeight,
            padding: spacing,
          },
        ]}>
        <View style={styles.reportHeader}>
          <Image
            source={companyLogo}
            style={{width: logoSize, height: logoSize}}
            resizeMode="contain"
            accessibilityLabel="Company logo"
          />
          <View style={styles.reportHeaderText}>
            <Text style={[styles.companyName, {fontSize: headerFont}]}>
              {COMPANY.name}
            </Text>
            <Text style={[styles.metaLine, {fontSize: bodyFont}]}>
              Branch: {COMPANY.branch}
            </Text>
            <Text style={[styles.metaLine, {fontSize: bodyFont}]}>
              Staff: {COMPANY.staff}
            </Text>
          </View>
        </View>

        <View style={styles.titleBlock}>
          <Text style={[styles.reportTitle, {fontSize: headerFont}]}>
            Sales Report – Review
          </Text>
          <Text style={[styles.reportDate, {fontSize: bodyFont}]}>
            {props.reportDate}
          </Text>
        </View>

        <ScrollView
          style={styles.tableScroll}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled>
          <Text style={[styles.sectionTitle, {fontSize: headerFont}]}>
            Cash Start
          </Text>
          <View style={styles.fieldBlock}>
            <Text style={[styles.fieldLabel, {fontSize: bodyFont}]}>
              Cash Start Amount
            </Text>
            <Text style={[styles.fieldValue, {fontSize: bodyFont}]}>
              {formatCurrency(props.cashStartAmount)}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {fontSize: headerFont}]}>
              Expenses
            </Text>
            <DataTable style={styles.table}>
              <DataTable.Header style={styles.tableHeader}>
                {EXPENSE_COLUMNS.map(col => (
                  <DataTable.Title
                    key={col.key}
                    numeric={col.numeric}
                    style={[styles.headerCell, {flex: col.flex}]}
                    textStyle={[styles.headerCellText, {fontSize: bodyFont}]}>
                    {col.label}
                  </DataTable.Title>
                ))}
              </DataTable.Header>

              {props.expenses.length === 0 ? (
                <DataTable.Row style={styles.row}>
                  <DataTable.Cell
                    style={styles.emptyCell}
                    textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                    No expenses recorded.
                  </DataTable.Cell>
                </DataTable.Row>
              ) : (
                props.expenses.map((expense, index) => (
                  <DataTable.Row
                    key={`${index}-${expense.description}`}
                    style={[
                      styles.row,
                      index % 2 === 0 ? styles.rowEven : styles.rowOdd,
                    ]}>
                    <DataTable.Cell
                      style={[styles.cell, {flex: EXPENSE_COLUMNS[0].flex}]}
                      textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                      {expense.description || '—'}
                    </DataTable.Cell>
                    <DataTable.Cell
                      numeric
                      style={[styles.cell, {flex: EXPENSE_COLUMNS[1].flex}]}
                      textStyle={[styles.cellTextBold, {fontSize: bodyFont}]}>
                      {formatCurrency(expense.amount)}
                    </DataTable.Cell>
                  </DataTable.Row>
                ))
              )}
            </DataTable>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, {fontSize: bodyFont}]}>
                Total Expenses
              </Text>
              <Text style={[styles.totalValue, {fontSize: headerFont}]}>
                {formatCurrency(totalExpenses)}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {fontSize: headerFont}]}>
              GCash Payments
            </Text>
            <View style={styles.fieldBlock}>
              <Text style={[styles.fieldLabel, {fontSize: bodyFont}]}>
                Total Amount
              </Text>
              <Text style={[styles.fieldValue, {fontSize: bodyFont}]}>
                {formatCurrency(props.gcashTotalAmount)}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {fontSize: headerFont}]}>
              Cash End
            </Text>
            <DataTable style={styles.table}>
              <DataTable.Header style={styles.tableHeader}>
                {DENOMINATION_COLUMNS.map(col => (
                  <DataTable.Title
                    key={col.key}
                    numeric={col.numeric}
                    style={[styles.headerCell, {flex: col.flex}]}
                    textStyle={[styles.headerCellText, {fontSize: bodyFont}]}>
                    {col.label}
                  </DataTable.Title>
                ))}
              </DataTable.Header>

              {denominations.map((row, index) => {
                const amount = calcDenominationAmount(row.denomination, row.count);

                return (
                  <DataTable.Row
                    key={row.denomination}
                    style={[
                      styles.row,
                      index % 2 === 0 ? styles.rowEven : styles.rowOdd,
                    ]}>
                    <DataTable.Cell
                      numeric
                      style={[styles.cell, {flex: DENOMINATION_COLUMNS[0].flex}]}
                      textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                      {formatCurrency(row.denomination)}
                    </DataTable.Cell>
                    <DataTable.Cell
                      numeric
                      style={[styles.cell, {flex: DENOMINATION_COLUMNS[1].flex}]}
                      textStyle={[styles.cellTextBold, {fontSize: bodyFont}]}>
                      {row.count}
                    </DataTable.Cell>
                    <DataTable.Cell
                      numeric
                      style={[styles.cell, {flex: DENOMINATION_COLUMNS[2].flex}]}
                      textStyle={[styles.cellTextBold, {fontSize: bodyFont}]}>
                      {formatCurrency(amount)}
                    </DataTable.Cell>
                  </DataTable.Row>
                );
              })}
            </DataTable>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, {fontSize: bodyFont}]}>
                Cash End Total
              </Text>
              <Text style={[styles.totalValue, {fontSize: headerFont}]}>
                {formatCurrency(props.cashEndTotal)}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {fontSize: headerFont}]}>
              Number of Bowls Sold
            </Text>
            <View style={styles.fieldBlock}>
              <Text style={[styles.fieldLabel, {fontSize: bodyFont}]}>
                Total Sold
              </Text>
              <Text style={[styles.fieldValue, {fontSize: bodyFont}]}>
                {props.totalBowlsSold}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {fontSize: headerFont}]}>
              Sales Summary
            </Text>
            <SummaryRow
              label="Cash End"
              amount={props.cashEndTotal}
              fontSize={bodyFont}
            />
            <SummaryRow
              label="Add: Total GCash Payments"
              amount={props.gcashTotalAmount}
              fontSize={bodyFont}
            />
            <SummaryRow
              label="Less: Cash Start Balance"
              amount={props.cashBalance}
              fontSize={bodyFont}
            />
            <View style={styles.netSalesRow}>
              <SummaryRow
                label="Net Sales"
                amount={props.netSales}
                fontSize={headerFont}
                bold
              />
            </View>
            <SummaryRow
              label="Cash Out"
              amount={props.cashOut}
              fontSize={bodyFont}
            />
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pageShell: {
    alignItems: 'center',
  },
  document: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
    paddingBottom: 8,
    marginBottom: 8,
    gap: 12,
  },
  reportHeaderText: {
    flex: 1,
  },
  companyName: {
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 4,
  },
  metaLine: {
    color: colors.textSecondary,
    marginBottom: 2,
  },
  titleBlock: {
    marginBottom: 8,
  },
  reportTitle: {
    fontWeight: '700',
    color: colors.text,
  },
  reportDate: {
    color: colors.textSecondary,
    marginTop: 2,
  },
  tableScroll: {
    flex: 1,
  },
  section: {
    marginTop: 12,
  },
  sectionTitle: {
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
    paddingBottom: 4,
  },
  fieldBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    gap: 12,
  },
  fieldLabel: {
    color: colors.text,
    fontWeight: '600',
    flex: 1,
  },
  fieldValue: {
    color: colors.accent,
    fontWeight: '700',
  },
  table: {
    backgroundColor: colors.surface,
  },
  tableHeader: {
    backgroundColor: colors.primary,
    minHeight: 36,
    paddingVertical: 2,
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
  },
  headerCell: {
    paddingHorizontal: 6,
    justifyContent: 'center',
  },
  headerCellText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  row: {
    minHeight: 36,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowEven: {
    backgroundColor: colors.surface,
  },
  rowOdd: {
    backgroundColor: colors.background,
  },
  cell: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    justifyContent: 'center',
  },
  cellText: {
    color: colors.text,
  },
  cellTextBold: {
    color: colors.accent,
    fontWeight: '700',
  },
  emptyCell: {
    flex: 1,
    paddingHorizontal: 6,
    paddingVertical: 3,
    justifyContent: 'center',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
    paddingTop: 8,
    marginTop: 4,
  },
  totalLabel: {
    fontWeight: '700',
    color: colors.text,
  },
  totalValue: {
    fontWeight: '800',
    color: colors.primary,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    gap: 12,
  },
  summaryLabel: {
    color: colors.text,
    fontWeight: '600',
    flex: 1,
  },
  summaryLabelBold: {
    color: colors.primary,
    fontWeight: '800',
  },
  summaryAmount: {
    color: colors.textSecondary,
    fontWeight: '700',
  },
  summaryAmountBold: {
    color: colors.accent,
    fontWeight: '800',
  },
  netSalesRow: {
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
    paddingTop: 8,
    marginTop: 4,
    marginBottom: 4,
  },
});
