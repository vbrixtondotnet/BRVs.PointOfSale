import React, {useCallback, useMemo, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {Dialog, IconButton, Portal, Button} from 'react-native-paper';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Header} from '../components/Header';
import {POSButton} from '../components/POSButton';
import {SalesDecimalInput} from '../components/SalesDecimalInput';
import {SalesDenominationTable} from '../components/SalesDenominationTable';
import {SalesIntegerInput} from '../components/SalesIntegerInput';
import {
  calcCashBalance,
  calcDenominationAmount,
  calcNetSales,
  calcTotalExpenses,
  createExpenseLine,
  createInitialDenominations,
  formatCurrency,
  mapDenominationCounts,
  roundCurrency,
  type DenominationRow,
  type ExpenseLine,
} from '../data/sales';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';
import {submitSalesReport} from '../services/salesService';

type Props = NativeStackScreenProps<RootStackParamList, 'Sales'>;

export function SalesScreen({navigation}: Props) {
  const {spacing, fontSize, isTablet, touchTarget} = useResponsive();
  const [cashStartAmount, setCashStartAmount] = useState(0);
  const [expenses, setExpenses] = useState<ExpenseLine[]>([]);
  const [gcashTotalAmount, setGcashTotalAmount] = useState(0);
  const [denominations, setDenominations] = useState<DenominationRow[]>(
    createInitialDenominations,
  );
  const [totalBowlsSold, setTotalBowlsSold] = useState(0);
  const [cashOut, setCashOut] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [successDialogVisible, setSuccessDialogVisible] = useState(false);

  const cashEndTotal = useMemo(
    () =>
      roundCurrency(
        denominations.reduce(
          (sum, row) => sum + calcDenominationAmount(row.denomination, row.count),
          0,
        ),
      ),
    [denominations],
  );

  const totalExpenses = useMemo(
    () => calcTotalExpenses(expenses),
    [expenses],
  );

  const cashBalance = useMemo(
    () => calcCashBalance(cashStartAmount, totalExpenses),
    [cashStartAmount, totalExpenses],
  );

  const netSales = useMemo(
    () => calcNetSales(cashEndTotal, gcashTotalAmount, cashBalance),
    [cashEndTotal, gcashTotalAmount, cashBalance],
  );

  const handleSubmitSalesReport = useCallback(async () => {
    setSubmitting(true);

    try {
      await submitSalesReport({
        cashStartAmount,
        gcashTotalAmount,
        cashEndTotal,
        cashBalance,
        netSales,
        cashOut,
        totalBowlsSold,
        ...mapDenominationCounts(denominations),
        expenses: expenses.map(expense => ({
          description: expense.description,
          amount: expense.amount,
        })),
      });
      setSuccessDialogVisible(true);
    } catch (error) {
      console.error('Error submitting sales report:', error);
    } finally {
      setSubmitting(false);
    }
  }, [
    cashStartAmount,
    gcashTotalAmount,
    cashEndTotal,
    cashBalance,
    netSales,
    cashOut,
    totalBowlsSold,
    denominations,
    expenses,
  ]);

  const handleCloseStoreYes = useCallback(() => {
    setSuccessDialogVisible(false);
    // Placeholder for future close-store logic.
  }, []);

  const handleCloseStoreNo = useCallback(() => {
    setSuccessDialogVisible(false);
    navigation.navigate('Dashboard');
  }, [navigation]);

  const handleAddExpense = useCallback(() => {
    setExpenses(prev => [...prev, createExpenseLine()]);
  }, []);

  const handleUpdateExpenseDescription = useCallback(
    (id: string, description: string) => {
      setExpenses(prev =>
        prev.map(item => (item.id === id ? {...item, description} : item)),
      );
    },
    [],
  );

  const handleUpdateExpenseAmount = useCallback((id: string, amount: number) => {
    setExpenses(prev =>
      prev.map(item => (item.id === id ? {...item, amount} : item)),
    );
  }, []);

  const handleRemoveExpense = useCallback((id: string) => {
    setExpenses(prev => prev.filter(item => item.id !== id));
  }, []);

  const handleUpdateDenominationCount = useCallback(
    (denomination: number, count: number) => {
      setDenominations(prev =>
        prev.map(row =>
          row.denomination === denomination ? {...row, count} : row,
        ),
      );
    },
    [],
  );

  const sectionPadding = {
    paddingHorizontal: spacing,
    paddingVertical: spacing * 0.5,
  };
  const bodyFont = fontSize.small;
  const sectionTitleFont = isTablet ? fontSize.body : fontSize.small;
  const amountWidth = isTablet ? 140 : 120;

  const renderSummaryAmount = (value: number, prominent = false) => (
    <View
      style={[
        styles.readOnlyAmount,
        prominent && styles.netSalesAmount,
        {minHeight: touchTarget * 0.65, width: amountWidth},
      ]}>
      <Text
        style={[
          styles.readOnlyAmountText,
          prominent && styles.netSalesAmountText,
          {fontSize: prominent ? sectionTitleFont : bodyFont},
        ]}>
        {formatCurrency(value)}
      </Text>
    </View>
  );

  const cashStartSection = (
    <View
      style={[
        styles.section,
        styles.splitSection,
        sectionPadding,
        isTablet && styles.splitSectionLeft,
      ]}>
      <Text style={[styles.sectionTitle, {fontSize: sectionTitleFont}]}>
        Cash Start
      </Text>
      <View style={styles.fieldRow}>
        <Text style={[styles.fieldLabel, {fontSize: bodyFont}]}>Amount</Text>
        <View style={styles.fieldInput}>
          <SalesDecimalInput
            value={cashStartAmount}
            onChange={setCashStartAmount}
            compact
            width={isTablet ? 140 : 120}
          />
        </View>
      </View>

      <View style={[styles.summaryBlock, {marginTop: spacing * 0.5}]}>
        <View style={styles.fieldRow}>
          <Text style={[styles.summaryLabel, {fontSize: bodyFont}]}>
            Cash Balance
          </Text>
          <View
            style={[
              styles.readOnlyAmount,
              {minHeight: touchTarget * 0.65, width: isTablet ? 140 : 120},
            ]}>
            <Text
              style={[
                styles.readOnlyAmountText,
                styles.cashBalanceText,
                {fontSize: bodyFont},
              ]}>
              {formatCurrency(cashBalance)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  const expensesSection = (
    <View
      style={[
        styles.section,
        styles.splitSection,
        sectionPadding,
        isTablet && styles.splitSectionRight,
      ]}>
      <Text style={[styles.sectionTitle, {fontSize: sectionTitleFont}]}>
        Expenses
      </Text>

      {expenses.length === 0 ? (
        <Text style={[styles.emptyHint, {fontSize: bodyFont}]}>
          No expenses added yet.
        </Text>
      ) : (
        expenses.map(item => (
          <View key={item.id} style={styles.lineItemRow}>
            <TextInput
              value={item.description}
              onChangeText={text =>
                handleUpdateExpenseDescription(item.id, text)
              }
              placeholder="Description"
              placeholderTextColor={colors.textSecondary}
              style={[
                styles.descriptionInput,
                {fontSize: bodyFont, minHeight: touchTarget * 0.65},
              ]}
            />
            <SalesDecimalInput
              value={item.amount}
              onChange={amount => handleUpdateExpenseAmount(item.id, amount)}
              compact
              width={isTablet ? 120 : 100}
            />
            <IconButton
              icon="close"
              size={20}
              iconColor={colors.error}
              style={{width: touchTarget * 0.6, height: touchTarget * 0.6}}
              onPress={() => handleRemoveExpense(item.id)}
              accessibilityLabel="Remove expense"
            />
          </View>
        ))
      )}

      <POSButton
        label="Add Expense"
        icon="plus"
        mode="outlined"
        color={colors.primary}
        onPress={handleAddExpense}
        style={{marginTop: spacing * 0.35}}
      />

      <View style={[styles.summaryBlock, {marginTop: spacing * 0.5}]}>
        <View style={styles.fieldRow}>
          <Text style={[styles.summaryLabel, {fontSize: bodyFont}]}>
            Total Expenses
          </Text>
          <View
            style={[
              styles.readOnlyAmount,
              {minHeight: touchTarget * 0.65, width: isTablet ? 140 : 120},
            ]}>
            <Text style={[styles.readOnlyAmountText, {fontSize: bodyFont}]}>
              {formatCurrency(totalExpenses)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header title="Sales" showDate compact />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          isTablet && styles.scrollContentTablet,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.topSectionsRow,
            isTablet && styles.topSectionsRowTablet,
          ]}>
          {cashStartSection}
          {expensesSection}
        </View>

        <View style={[styles.section, sectionPadding]}>
          <Text style={[styles.sectionTitle, {fontSize: sectionTitleFont}]}>
            GCash Payments
          </Text>
          <View style={styles.fieldRow}>
            <Text style={[styles.fieldLabel, {fontSize: bodyFont}]}>
              Total Amount
            </Text>
            <View style={styles.fieldInput}>
              <SalesDecimalInput
                value={gcashTotalAmount}
                onChange={setGcashTotalAmount}
                compact
                width={isTablet ? 140 : 120}
              />
            </View>
          </View>
        </View>

        <View style={[styles.section, sectionPadding]}>
          <Text style={[styles.sectionTitle, {fontSize: sectionTitleFont}]}>
            Cash End
          </Text>
          <SalesDenominationTable
            rows={denominations}
            onUpdateCount={handleUpdateDenominationCount}
          />
          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, {fontSize: bodyFont}]}>
              Cash End Total
            </Text>
            <Text style={[styles.totalValue, {fontSize: sectionTitleFont}]}>
              {formatCurrency(cashEndTotal)}
            </Text>
          </View>
        </View>

        <View style={[styles.section, sectionPadding]}>
          <Text style={[styles.sectionTitle, {fontSize: sectionTitleFont}]}>
            Number of Bowls Sold
          </Text>
          <View style={styles.fieldRow}>
            <Text style={[styles.fieldLabel, {fontSize: bodyFont}]}>
              Total Sold
            </Text>
            <View style={styles.fieldInput}>
              <SalesIntegerInput
                value={totalBowlsSold}
                onChange={setTotalBowlsSold}
                compact
                width={isTablet ? 140 : 120}
              />
            </View>
          </View>
        </View>

        <View style={[styles.section, sectionPadding]}>
          <Text style={[styles.sectionTitle, {fontSize: sectionTitleFont}]}>
            Sales Summary
          </Text>
          <View style={styles.summaryRows}>
            <View style={styles.fieldRow}>
              <Text style={[styles.summaryRowLabel, {fontSize: bodyFont}]}>
                Cash End
              </Text>
              {renderSummaryAmount(cashEndTotal)}
            </View>
            <View style={styles.fieldRow}>
              <Text style={[styles.summaryRowLabel, {fontSize: bodyFont}]}>
                Add: Total GCash Payments
              </Text>
              {renderSummaryAmount(gcashTotalAmount)}
            </View>
            <View style={styles.fieldRow}>
              <Text style={[styles.summaryRowLabel, {fontSize: bodyFont}]}>
                Less: Cash Start Balance
              </Text>
              {renderSummaryAmount(cashBalance)}
            </View>
          </View>
          <View style={[styles.netSalesRow, {marginTop: spacing * 0.5}]}>
            <Text style={[styles.netSalesLabel, {fontSize: sectionTitleFont}]}>
              Net Sales
            </Text>
            {renderSummaryAmount(netSales, true)}
          </View>
          <View style={[styles.fieldRow, {marginTop: spacing * 0.35}]}>
            <Text style={[styles.summaryRowLabel, {fontSize: sectionTitleFont}]}>
              Cash Out
            </Text>
            <SalesDecimalInput
              value={cashOut}
              onChange={setCashOut}
              compact
              width={amountWidth}
            />
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.actions,
          {
            paddingHorizontal: spacing,
            paddingVertical: spacing * 0.5,
          },
          isTablet && styles.actionsTablet,
        ]}>
        <POSButton
          label="Submit Sales Report"
          icon="check-circle"
          color={colors.accent}
          onPress={handleSubmitSalesReport}
          loading={submitting}
          loadingLabel="Submitting Report..."
          disabled={submitting}
        />
      </View>

      <Portal>
        <Dialog
          visible={successDialogVisible}
          dismissable={false}
          style={styles.successDialog}>
          <Dialog.Content style={styles.successDialogContent}>
            <Text style={styles.successMessage}>
              Sales Report has been submitted successfully! Would you like to
              close the store and log-out?
            </Text>
          </Dialog.Content>
          <Dialog.Actions style={styles.dialogActions}>
            <Button
              mode="contained"
              buttonColor={colors.primary}
              textColor="#FFFFFF"
              onPress={handleCloseStoreYes}>
              Yes
            </Button>
            <Button
              mode="outlined"
              textColor={colors.primary}
              onPress={handleCloseStoreNo}>
              No
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  scrollContentTablet: {
    maxWidth: 1100,
    alignSelf: 'center',
    width: '100%',
  },
  topSectionsRow: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  topSectionsRowTablet: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  section: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  splitSection: {
    flex: 1,
  },
  splitSectionLeft: {
    borderBottomWidth: 0,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  splitSectionRight: {
    borderBottomWidth: 0,
  },
  sectionTitle: {
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
    paddingBottom: 4,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 4,
  },
  fieldLabel: {
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  fieldInput: {
    alignItems: 'flex-end',
  },
  lineItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  descriptionInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.surface,
    color: colors.text,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  emptyHint: {
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  summaryBlock: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
    gap: 8,
  },
  summaryLabel: {
    fontWeight: '700',
    color: colors.text,
    flex: 1,
  },
  summaryRows: {
    gap: 6,
  },
  summaryRowLabel: {
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  netSalesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
    paddingTop: 10,
  },
  netSalesLabel: {
    fontWeight: '800',
    color: colors.primary,
    flex: 1,
  },
  netSalesAmount: {
    backgroundColor: colors.surface,
    borderColor: colors.secondary,
    borderWidth: 2,
  },
  netSalesAmountText: {
    color: colors.accent,
    fontWeight: '800',
  },
  readOnlyAmount: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.background,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  readOnlyAmountText: {
    color: colors.textSecondary,
    fontWeight: '700',
    textAlign: 'right',
  },
  cashBalanceText: {
    color: colors.accent,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
  },
  totalLabel: {
    fontWeight: '700',
    color: colors.text,
  },
  totalValue: {
    fontWeight: '800',
    color: colors.primary,
  },
  actions: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  actionsTablet: {
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
  },
  successDialog: {
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  successDialogContent: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 8,
  },
  successMessage: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333333',
    letterSpacing: 0.2,
  },
  dialogActions: {
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
