import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Dialog, Portal, Text, Button} from 'react-native-paper';
import {Header} from '../components/Header';
import {InventoryReportDocument} from '../components/InventoryReportDocument';
import {POSButton} from '../components/POSButton';
import type {ReplenishmentItem} from '../data/inventory';
import {
  getReplenishmentItemsForReport,
  submitInventoryReport,
} from '../services/inventoryService';
import {API_BASE_URL} from '../services/apiConfig';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'InventoryReportReview'>;

export function InventoryReportReviewScreen({navigation, route}: Props) {
  const {items, reportDate, itemsNeeded = []} = route.params;
  const {spacing, isTablet} = useResponsive();
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [replenishmentItems, setReplenishmentItems] = useState<
    ReplenishmentItem[]
  >([]);
  const [submitting, setSubmitting] = useState(false);
  const [successDialogVisible, setSuccessDialogVisible] = useState(false);
  const [errorDialogVisible, setErrorDialogVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchReplenishments = async () => {
      setLoading(true);
      setLoadError(null);

      try {
        const replenishments = await getReplenishmentItemsForReport(items);
        if (!cancelled) {
          setReplenishmentItems(replenishments);
        }
      } catch (error) {
        console.error('Error fetching branch inventory settings:', error);
        if (!cancelled) {
          setLoadError(
            `Unable to load branch inventory settings from ${API_BASE_URL}. ` +
              'Ensure the API is running (dotnet run) and rebuild the app after native config changes.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchReplenishments();

    return () => {
      cancelled = true;
    };
  }, [items]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSubmitReport = useCallback(async () => {
    setSubmitting(true);
    setErrorDialogVisible(false);

    try {
      await submitInventoryReport(items, itemsNeeded);
      setSuccessDialogVisible(true);
    } catch (error) {
      console.error('Error submitting inventory report:', error);
      setErrorDialogVisible(true);
    } finally {
      setSubmitting(false);
    }
  }, [items, itemsNeeded]);

  const handleBackToDashboard = useCallback(() => {
    setSuccessDialogVisible(false);
    navigation.navigate('Dashboard');
  }, [navigation]);

  const handleCreateSalesReport = useCallback(() => {
    setSuccessDialogVisible(false);
    navigation.navigate('Sales');
  }, [navigation]);

  const handleRetrySubmit = useCallback(() => {
    setErrorDialogVisible(false);
    handleSubmitReport();
  }, [handleSubmitReport]);

  if (loading) {
    return (
      <View style={styles.container}>
        <Header title="Inventory Report – Review" compact />
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text variant="bodyLarge" style={styles.loadingText}>
            Preparing report...
          </Text>
        </View>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.container}>
        <Header title="Inventory Report – Review" compact />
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
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Inventory Report – Review" compact />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <InventoryReportDocument
          items={items}
          reportDate={reportDate}
          replenishmentItems={replenishmentItems}
          itemsNeeded={itemsNeeded
            .map(line => line.description.trim())
            .filter(description => description.length > 0)}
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
          disabled={submitting}
        />
        <POSButton
          label="Submit Report"
          loadingLabel="Submitting Report..."
          icon="check-circle"
          color={colors.accent}
          onPress={handleSubmitReport}
          loading={submitting}
        />
      </View>

      <Portal>
        <Dialog
          visible={successDialogVisible}
          dismissable={false}
          style={styles.successDialog}>
          <Dialog.Content style={styles.successDialogContent}>
            <Text style={styles.successMessage}>Report has been submitted!</Text>
          </Dialog.Content>
          <Dialog.Actions style={styles.dialogActions}>
            <Button
              mode="outlined"
              textColor={colors.primary}
              onPress={handleBackToDashboard}>
              Back to Dashboard
            </Button>
            <Button
              mode="contained"
              buttonColor={colors.accent}
              textColor="#FFFFFF"
              onPress={handleCreateSalesReport}>
              Create Sales Report
            </Button>
          </Dialog.Actions>
        </Dialog>

        <Dialog visible={errorDialogVisible} dismissable={false}>
          <Dialog.Title>Submission Failed</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Failed to submit report. Please try again.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={handleRetrySubmit}>Retry</Button>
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
  dialogActions: {
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 16,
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
});
