import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Text} from 'react-native-paper';
import {Header} from '../components/Header';
import {POSButton} from '../components/POSButton';
import {SalesReportDocument} from '../components/SalesReportDocument';
import {
  getSalesReportDetail,
  type SalesReportExpenseDto,
} from '../services/salesService';
import {API_BASE_URL} from '../services/apiConfig';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SalesReportDetail'>;

export function SalesReportDetailScreen({navigation, route}: Props) {
  const {reportId} = route.params;
  const {spacing, isTablet} = useResponsive();
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reportDate, setReportDate] = useState('');
  const [cashStartAmount, setCashStartAmount] = useState(0);
  const [gcashTotalAmount, setGcashTotalAmount] = useState(0);
  const [cashEndTotal, setCashEndTotal] = useState(0);
  const [cashBalance, setCashBalance] = useState(0);
  const [netSales, setNetSales] = useState(0);
  const [cashOut, setCashOut] = useState(0);
  const [totalBowlsSold, setTotalBowlsSold] = useState(0);
  const [deno5, setDeno5] = useState(0);
  const [deno10, setDeno10] = useState(0);
  const [deno20, setDeno20] = useState(0);
  const [deno50, setDeno50] = useState(0);
  const [deno100, setDeno100] = useState(0);
  const [deno500, setDeno500] = useState(0);
  const [deno1000, setDeno1000] = useState(0);
  const [expenses, setExpenses] = useState<SalesReportExpenseDto[]>([]);

  const loadReport = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const detail = await getSalesReportDetail(reportId);
      setReportDate(detail.reportDate);
      setCashStartAmount(detail.cashStartAmount);
      setGcashTotalAmount(detail.gcashTotalAmount);
      setCashEndTotal(detail.cashEndTotal);
      setCashBalance(detail.cashBalance);
      setNetSales(detail.netSales);
      setCashOut(detail.cashOut);
      setTotalBowlsSold(detail.totalBowlsSold);
      setDeno5(detail.deno5);
      setDeno10(detail.deno10);
      setDeno20(detail.deno20);
      setDeno50(detail.deno50);
      setDeno100(detail.deno100);
      setDeno500(detail.deno500);
      setDeno1000(detail.deno1000);
      setExpenses(detail.expenses);
    } catch (error) {
      console.error('Error loading sales report detail:', error);
      setLoadError(
        `Unable to load report from ${API_BASE_URL}. ` +
          'Ensure the API is running (dotnet run) and rebuild the app after native config changes.',
      );
    } finally {
      setLoading(false);
    }
  }, [reportId]);

  useEffect(() => {
    loadReport();
  }, [loadReport]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleReviseReport = useCallback(() => {
    // No action for now
  }, []);

  const handleSubmitReport = useCallback(() => {
    // No action for now
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <Header title="Sales Report Detail" compact />
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text variant="bodyLarge" style={styles.loadingText}>
            Loading report...
          </Text>
        </View>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.container}>
        <Header title="Sales Report Detail" compact />
        <View style={styles.loadingWrap}>
          <Text variant="bodyLarge" style={styles.errorText}>
            {loadError}
          </Text>
        </View>
        <View
          style={[
            styles.actions,
            {
              paddingHorizontal: spacing,
              paddingVertical: spacing * 0.5,
            },
          ]}>
          <POSButton
            label="Back"
            icon="arrow-left"
            mode="outlined"
            color={colors.primary}
            onPress={handleBack}
          />
          <POSButton
            label="Retry"
            icon="refresh"
            color={colors.accent}
            onPress={loadReport}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Sales Report Detail" compact />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <SalesReportDocument
          reportDate={reportDate}
          cashStartAmount={cashStartAmount}
          gcashTotalAmount={gcashTotalAmount}
          cashEndTotal={cashEndTotal}
          cashBalance={cashBalance}
          netSales={netSales}
          cashOut={cashOut}
          totalBowlsSold={totalBowlsSold}
          deno5={deno5}
          deno10={deno10}
          deno20={deno20}
          deno50={deno50}
          deno100={deno100}
          deno500={deno500}
          deno1000={deno1000}
          expenses={expenses}
        />
      </ScrollView>

      <View
        style={[
          styles.actions,
          {
            paddingHorizontal: spacing,
            paddingVertical: spacing * 0.5,
            gap: spacing * 0.5,
          },
          isTablet && styles.actionsTablet,
        ]}>
        <POSButton
          label="Back"
          icon="arrow-left"
          mode="outlined"
          color={colors.primary}
          onPress={handleBack}
        />
        <POSButton
          label="Revise Report"
          icon="pencil"
          mode="outlined"
          color={colors.primary}
          onPress={handleReviseReport}
        />
        <POSButton
          label="Submit Report"
          icon="check-circle"
          color={colors.accent}
          onPress={handleSubmitReport}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 24,
  },
  loadingText: {
    color: colors.textSecondary,
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 8,
  },
  actions: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  actionsTablet: {
    maxWidth: 760,
    alignSelf: 'center',
    width: '100%',
  },
});
