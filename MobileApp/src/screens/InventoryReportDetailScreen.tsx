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
import {InventoryReportDocument} from '../components/InventoryReportDocument';
import {POSButton} from '../components/POSButton';
import type {InventoryItem, ReplenishmentItem} from '../data/inventory';
import {getInventoryReportDetail} from '../services/inventoryService';
import {API_BASE_URL} from '../services/apiConfig';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'InventoryReportDetail'>;

export function InventoryReportDetailScreen({navigation, route}: Props) {
  const {reportId} = route.params;
  const {spacing, isTablet} = useResponsive();
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [reportDate, setReportDate] = useState('');
  const [replenishmentItems, setReplenishmentItems] = useState<
    ReplenishmentItem[]
  >([]);
  const [itemsNeeded, setItemsNeeded] = useState<string[]>([]);

  const loadReport = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const detail = await getInventoryReportDetail(reportId);
      setItems(detail.items);
      setReportDate(detail.reportDate);
      setReplenishmentItems(detail.replenishmentItems);
      setItemsNeeded(detail.itemsNeeded);
    } catch (error) {
      console.error('Error loading inventory report detail:', error);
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
        <Header title="Inventory Report Detail" compact />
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
        <Header title="Inventory Report Detail" compact />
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
      <Header title="Inventory Report Detail" compact />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <InventoryReportDocument
          items={items}
          reportDate={reportDate}
          replenishmentItems={replenishmentItems}
          itemsNeeded={itemsNeeded}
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
