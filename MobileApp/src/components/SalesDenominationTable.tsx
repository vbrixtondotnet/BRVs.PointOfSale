import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {DataTable} from 'react-native-paper';
import {SalesIntegerInput} from './SalesIntegerInput';
import {
  calcDenominationAmount,
  formatCurrency,
  type DenominationRow,
} from '../data/sales';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

interface SalesDenominationTableProps {
  rows: DenominationRow[];
  onUpdateCount: (denomination: number, count: number) => void;
}

const COLUMNS = [
  {key: 'denomination', label: 'Denomination', flex: 1.2, numeric: true},
  {key: 'count', label: 'Count', flex: 1, numeric: true},
  {key: 'amount', label: 'Amount', flex: 1, numeric: true},
] as const;

export function SalesDenominationTable({
  rows,
  onUpdateCount,
}: SalesDenominationTableProps) {
  const {isTablet, fontSize, spacing} = useResponsive();
  const bodyFont = fontSize.small;
  const headerFont = isTablet ? fontSize.body : fontSize.small;

  return (
    <ScrollView horizontal={!isTablet} showsHorizontalScrollIndicator={!isTablet}>
      <View
        style={[
          styles.tableWrap,
          {minWidth: isTablet ? undefined : 420, padding: spacing * 0.25},
        ]}>
        <DataTable style={styles.table}>
          <DataTable.Header style={styles.header}>
            {COLUMNS.map(col => (
              <DataTable.Title
                key={col.key}
                numeric={col.numeric}
                style={[styles.headerCell, {flex: col.flex}]}
                textStyle={[styles.headerText, {fontSize: headerFont}]}>
                {col.label}
              </DataTable.Title>
            ))}
          </DataTable.Header>

          {rows.map((row, index) => {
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
                  style={[styles.cell, {flex: COLUMNS[0].flex}]}
                  textStyle={[styles.readOnlyText, {fontSize: bodyFont}]}>
                  {formatCurrency(row.denomination)}
                </DataTable.Cell>
                <DataTable.Cell
                  numeric
                  style={[styles.cell, styles.countCell, {flex: COLUMNS[1].flex}]}>
                  <SalesIntegerInput
                    value={row.count}
                    onChange={count => onUpdateCount(row.denomination, count)}
                    compact
                  />
                </DataTable.Cell>
                <DataTable.Cell
                  numeric
                  style={[styles.cell, {flex: COLUMNS[2].flex}]}
                  textStyle={[styles.calculatedText, {fontSize: bodyFont}]}>
                  {formatCurrency(amount)}
                </DataTable.Cell>
              </DataTable.Row>
            );
          })}
        </DataTable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tableWrap: {
    flex: 1,
  },
  table: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: colors.primary,
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
    minHeight: 36,
    paddingVertical: 2,
  },
  headerCell: {
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  headerText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  row: {
    minHeight: 44,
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
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  countCell: {
    paddingVertical: 2,
  },
  readOnlyText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  calculatedText: {
    color: colors.accent,
    fontWeight: '700',
  },
});
