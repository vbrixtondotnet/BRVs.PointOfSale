import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {DataTable} from 'react-native-paper';
import {QtyEndStepper, type QtyEndStepperHandle} from './QtyEndStepper';
import {
  calcCost,
  calcUnitsSpent,
  formatCurrency,
  type InventoryItem,
} from '../data/inventory';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

export interface InventoryTableHandle {
  flushPendingEdits: () => void;
}

interface InventoryTableProps {
  items: InventoryItem[];
  onUpdateQtyEnd: (id: string, value: number) => void;
  compact?: boolean;
}

const COLUMNS = [
  {key: 'name', label: 'Item Name', flex: 1.4, numeric: false, align: 'left' as const},
  {key: 'qtyStart', label: 'Qty Start', flex: 1, numeric: true, align: 'right' as const},
  {key: 'qtyEnd', label: 'Qty End', flex: 1.5, numeric: false, align: 'center' as const},
  {key: 'unit', label: 'Unit', flex: 0.9, numeric: false, align: 'left' as const},
  {key: 'unitCost', label: 'Unit Cost', flex: 1, numeric: true, align: 'right' as const},
  {key: 'unitsSpent', label: 'Units Spent', flex: 1.1, numeric: true, align: 'right' as const},
  {key: 'cost', label: 'Cost', flex: 1, numeric: true, align: 'right' as const},
] as const;

export const InventoryTable = forwardRef<InventoryTableHandle, InventoryTableProps>(
  function InventoryTable({items, onUpdateQtyEnd, compact = false}, ref) {
    const {isTablet, fontSize, spacing} = useResponsive();
    const stepperRefs = useRef<Map<string, QtyEndStepperHandle>>(new Map());

    const flushPendingEdits = useCallback(() => {
      stepperRefs.current.forEach(stepper => stepper.flush());
    }, []);

    useImperativeHandle(ref, () => ({flushPendingEdits}), [flushPendingEdits]);

    const minTableWidth = isTablet ? undefined : 820;
    const tablePadding = compact ? spacing * 0.5 : spacing;
    const headerFontSize = compact
      ? fontSize.small
      : isTablet
        ? fontSize.body
        : fontSize.small;
    const bodyFontSize = compact ? fontSize.small : headerFontSize;

    return (
      <ScrollView horizontal={!isTablet} showsHorizontalScrollIndicator={!isTablet}>
        <View style={[styles.tableWrap, {minWidth: minTableWidth, padding: tablePadding}]}>
          <DataTable style={styles.table}>
            <DataTable.Header
              style={[styles.header, compact && styles.headerCompact]}>
              {COLUMNS.map(col => (
                <DataTable.Title
                  key={col.key}
                  numeric={col.numeric}
                  style={[
                    styles.headerCell,
                    compact && styles.headerCellCompact,
                    col.align === 'center' && styles.headerCellCenter,
                    {flex: col.flex},
                  ]}
                  textStyle={[
                    styles.headerText,
                    col.align === 'center' && styles.headerTextCenter,
                    {fontSize: headerFontSize},
                  ]}>
                  {col.label}
                </DataTable.Title>
              ))}
            </DataTable.Header>

            {items.map((item, index) => {
              const unitsSpent = calcUnitsSpent(item.qtyStart, item.qtyEnd);
              const cost = calcCost(item.unitCost, unitsSpent);

              return (
                <DataTable.Row
                  key={item.id}
                  style={[
                    styles.row,
                    compact && styles.rowCompact,
                    index % 2 === 0 ? styles.rowEven : styles.rowOdd,
                  ]}>
                  <DataTable.Cell
                    style={[
                      styles.cell,
                      compact && styles.cellCompact,
                      {flex: COLUMNS[0].flex},
                    ]}
                    textStyle={[styles.nameText, {fontSize: bodyFontSize}]}>
                    {item.name}
                  </DataTable.Cell>

                  <DataTable.Cell
                    numeric
                    style={[
                      styles.cell,
                      compact && styles.cellCompact,
                      {flex: COLUMNS[1].flex},
                    ]}
                    textStyle={[styles.readOnlyText, {fontSize: bodyFontSize}]}>
                    {item.qtyStart}
                  </DataTable.Cell>

                  <DataTable.Cell
                    style={[
                      styles.cell,
                      styles.qtyEndCell,
                      compact && styles.cellCompact,
                      {flex: COLUMNS[2].flex},
                    ]}>
                    <QtyEndStepper
                      ref={stepper => {
                        if (stepper) {
                          stepperRefs.current.set(item.id, stepper);
                        } else {
                          stepperRefs.current.delete(item.id);
                        }
                      }}
                      value={item.qtyEnd}
                      onChange={nextValue => onUpdateQtyEnd(item.id, nextValue)}
                      fontSize={bodyFontSize}
                      compact={compact}
                    />
                  </DataTable.Cell>

                  <DataTable.Cell
                    style={[
                      styles.cell,
                      compact && styles.cellCompact,
                      {flex: COLUMNS[3].flex},
                    ]}
                    textStyle={[styles.readOnlyText, {fontSize: bodyFontSize}]}>
                    {item.unit}
                  </DataTable.Cell>

                  <DataTable.Cell
                    numeric
                    style={[
                      styles.cell,
                      compact && styles.cellCompact,
                      {flex: COLUMNS[4].flex},
                    ]}
                    textStyle={[styles.readOnlyText, {fontSize: bodyFontSize}]}>
                    {formatCurrency(item.unitCost)}
                  </DataTable.Cell>

                  <DataTable.Cell
                    numeric
                    style={[
                      styles.cell,
                      compact && styles.cellCompact,
                      {flex: COLUMNS[5].flex},
                    ]}
                    textStyle={[styles.calculatedText, {fontSize: bodyFontSize}]}>
                    {unitsSpent}
                  </DataTable.Cell>

                  <DataTable.Cell
                    numeric
                    style={[
                      styles.cell,
                      compact && styles.cellCompact,
                      {flex: COLUMNS[6].flex},
                    ]}
                    textStyle={[styles.calculatedText, {fontSize: bodyFontSize}]}>
                    {formatCurrency(cost)}
                  </DataTable.Cell>
                </DataTable.Row>
              );
            })}
          </DataTable>
        </View>
      </ScrollView>
    );
  },
);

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
    minHeight: 52,
    paddingVertical: 4,
  },
  headerCompact: {
    minHeight: 34,
    paddingVertical: 2,
  },
  headerCell: {
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  headerCellCompact: {
    paddingHorizontal: 6,
  },
  headerCellCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  headerTextCenter: {
    textAlign: 'center',
    width: '100%',
  },
  row: {
    minHeight: 56,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowCompact: {
    minHeight: 44,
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
    paddingVertical: 6,
  },
  cellCompact: {
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  qtyEndCell: {
    paddingVertical: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameText: {
    fontWeight: '600',
    color: colors.text,
  },
  readOnlyText: {
    color: colors.textSecondary,
  },
  calculatedText: {
    color: colors.accent,
    fontWeight: '700',
  },
});
