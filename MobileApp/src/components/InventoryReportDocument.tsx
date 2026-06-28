import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {DataTable} from 'react-native-paper';
import {COMPANY} from '../constants/company';
import {
  calcCost,
  calcUnitsSpent,
  formatCurrency,
  roundCurrency,
  type InventoryItem,
  type ReplenishmentItem,
} from '../data/inventory';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

const companyLogo = require('../assets/images/company-logo.png');

const A4_WIDTH_RATIO = 210 / 297;

const REPORT_COLUMNS = [
  {key: 'name', label: 'Item Name', flex: 1.6, numeric: false},
  {key: 'qtyStart', label: 'Qty Start', flex: 0.9, numeric: true},
  {key: 'qtyEnd', label: 'Qty End', flex: 0.9, numeric: true},
  {key: 'unitsSpent', label: 'Units Spent', flex: 1, numeric: true},
  {key: 'unitCost', label: 'Unit Cost', flex: 1, numeric: true},
  {key: 'cost', label: 'Cost', flex: 1, numeric: true},
] as const;

const REPLENISHMENT_COLUMNS = [
  {key: 'name', label: 'Item Name', flex: 1.6, numeric: false},
  {key: 'qtyEnd', label: 'Qty End', flex: 1, numeric: true},
  {key: 'criticalQty', label: 'Critical Qty', flex: 1.2, numeric: true},
  {key: 'unitCost', label: 'Unit Cost', flex: 1, numeric: true},
] as const;

interface InventoryReportDocumentProps {
  items: InventoryItem[];
  reportDate: string;
  replenishmentItems: ReplenishmentItem[];
  itemsNeeded?: string[];
}

export function InventoryReportDocument({
  items,
  reportDate,
  replenishmentItems,
  itemsNeeded = [],
}: InventoryReportDocumentProps) {
  const {isTablet, fontSize, spacing, width} = useResponsive();
  const docMaxWidth = isTablet ? Math.min(width * 0.82, 760) : width - spacing * 2;
  const logoSize = isTablet ? 100 : 72;
  const bodyFont = fontSize.small;
  const headerFont = fontSize.body;

  const totalCost = roundCurrency(
    items.reduce(
      (sum, item) =>
        sum + calcCost(item.unitCost, calcUnitsSpent(item.qtyStart, item.qtyEnd)),
      0,
    ),
  );
  const docMinHeight = docMaxWidth / A4_WIDTH_RATIO;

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
            Inventory Report – Review
          </Text>
          <Text style={[styles.reportDate, {fontSize: bodyFont}]}>
            {reportDate}
          </Text>
        </View>

        <ScrollView
          style={styles.tableScroll}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled>
          <DataTable style={styles.table}>
            <DataTable.Header style={styles.tableHeader}>
              {REPORT_COLUMNS.map(col => (
                <DataTable.Title
                  key={col.key}
                  numeric={col.numeric}
                  style={[styles.headerCell, {flex: col.flex}]}
                  textStyle={[styles.headerCellText, {fontSize: bodyFont}]}>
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
                    index % 2 === 0 ? styles.rowEven : styles.rowOdd,
                  ]}>
                  <DataTable.Cell
                    style={[styles.cell, {flex: REPORT_COLUMNS[0].flex}]}
                    textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                    {item.name}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={[styles.cell, {flex: REPORT_COLUMNS[1].flex}]}
                    textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                    {item.qtyStart}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={[styles.cell, {flex: REPORT_COLUMNS[2].flex}]}
                    textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                    {item.qtyEnd}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={[styles.cell, {flex: REPORT_COLUMNS[3].flex}]}
                    textStyle={[styles.cellTextBold, {fontSize: bodyFont}]}>
                    {unitsSpent}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={[styles.cell, {flex: REPORT_COLUMNS[4].flex}]}
                    textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                    {formatCurrency(item.unitCost)}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={[styles.cell, {flex: REPORT_COLUMNS[5].flex}]}
                    textStyle={[styles.cellTextBold, {fontSize: bodyFont}]}>
                    {formatCurrency(cost)}
                  </DataTable.Cell>
                </DataTable.Row>
              );
            })}
          </DataTable>

          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, {fontSize: bodyFont}]}>
              Total Cost
            </Text>
            <Text style={[styles.totalValue, {fontSize: headerFont}]}>
              {formatCurrency(totalCost)}
            </Text>
          </View>

          <View style={styles.replenishmentsSection}>
            <Text style={[styles.sectionTitle, {fontSize: headerFont}]}>
              Replenishments
            </Text>
            <DataTable style={styles.table}>
              <DataTable.Header style={styles.tableHeader}>
                {REPLENISHMENT_COLUMNS.map(col => (
                  <DataTable.Title
                    key={col.key}
                    numeric={col.numeric}
                    style={[styles.headerCell, {flex: col.flex}]}
                    textStyle={[styles.headerCellText, {fontSize: bodyFont}]}>
                    {col.label}
                  </DataTable.Title>
                ))}
              </DataTable.Header>

              {replenishmentItems.length === 0 ? (
                <DataTable.Row style={styles.row}>
                  <DataTable.Cell
                    style={styles.emptyCell}
                    textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                    No items require replenishment.
                  </DataTable.Cell>
                </DataTable.Row>
              ) : (
                replenishmentItems.map((item, index) => (
                  <DataTable.Row
                    key={item.id}
                    style={[
                      styles.row,
                      index % 2 === 0 ? styles.rowEven : styles.rowOdd,
                    ]}>
                    <DataTable.Cell
                      style={[styles.cell, {flex: REPLENISHMENT_COLUMNS[0].flex}]}
                      textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                      {item.name}
                    </DataTable.Cell>
                    <DataTable.Cell
                      numeric
                      style={[styles.cell, {flex: REPLENISHMENT_COLUMNS[1].flex}]}
                      textStyle={[styles.cellTextBold, {fontSize: bodyFont}]}>
                      {item.qtyEnd}
                    </DataTable.Cell>
                    <DataTable.Cell
                      numeric
                      style={[styles.cell, {flex: REPLENISHMENT_COLUMNS[2].flex}]}
                      textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                      {item.criticalQty}
                    </DataTable.Cell>
                    <DataTable.Cell
                      numeric
                      style={[styles.cell, {flex: REPLENISHMENT_COLUMNS[3].flex}]}
                      textStyle={[styles.cellText, {fontSize: bodyFont}]}>
                      {formatCurrency(item.unitCost)}
                    </DataTable.Cell>
                  </DataTable.Row>
                ))
              )}
            </DataTable>
          </View>

          <View style={styles.itemsNeededSection}>
            <Text style={[styles.sectionTitle, {fontSize: headerFont}]}>
              Items Needed for Tomorrow
            </Text>
            {itemsNeeded.length === 0 ? (
              <Text style={[styles.itemsNeededEmpty, {fontSize: bodyFont}]}>
                No items needed for tomorrow.
              </Text>
            ) : (
              itemsNeeded.map((description, index) => (
                <View
                  key={`${index}-${description}`}
                  style={[
                    styles.itemsNeededRow,
                    index % 2 === 0 ? styles.rowEven : styles.rowOdd,
                  ]}>
                  <Text style={[styles.itemsNeededText, {fontSize: bodyFont}]}>
                    {description}
                  </Text>
                </View>
              ))
            )}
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
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
    paddingTop: 8,
    marginTop: 4,
    marginBottom: 8,
  },
  replenishmentsSection: {
    marginTop: 4,
  },
  itemsNeededSection: {
    marginTop: 12,
  },
  itemsNeededEmpty: {
    color: colors.textSecondary,
    fontStyle: 'italic',
    paddingVertical: 6,
  },
  itemsNeededRow: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  itemsNeededText: {
    color: colors.text,
  },
  sectionTitle: {
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  emptyCell: {
    flex: 1,
    paddingHorizontal: 6,
    paddingVertical: 3,
    justifyContent: 'center',
  },
  totalLabel: {
    fontWeight: '700',
    color: colors.text,
  },
  totalValue: {
    fontWeight: '800',
    color: colors.primary,
  },
});
