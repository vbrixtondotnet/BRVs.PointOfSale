import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Dialog, Portal, Text, Button} from 'react-native-paper';
import {Header} from '../components/Header';
import {InventoryTable, type InventoryTableHandle} from '../components/InventoryTable';
import {POSButton} from '../components/POSButton';
import type {InventoryItem} from '../data/inventory';
import {
  getYesterdayInventoryStarts,
  submitInventoryStart,
} from '../services/inventoryService';
import {API_BASE_URL} from '../services/apiConfig';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'StartInventory'>;

export function StartInventoryScreen({navigation}: Props) {
  const {spacing, isTablet} = useResponsive();
  const tableRef = useRef<InventoryTableHandle>(null);
  const itemsRef = useRef<InventoryItem[]>([]);
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successDialogVisible, setSuccessDialogVisible] = useState(false);
  const [errorDialogVisible, setErrorDialogVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      setLoading(true);
      setLoadError(null);

      try {
        const data = await getYesterdayInventoryStarts();
        if (!cancelled) {
          itemsRef.current = data;
          setItems(data);
        }
      } catch (error) {
        console.error('Error fetching yesterday inventory starts:', error);
        if (!cancelled) {
          setLoadError(
            `Unable to load inventory from ${API_BASE_URL}. ` +
              'Ensure the API is running (dotnet run) and rebuild the app after native config changes.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  const updateQtyEnd = useCallback((id: string, value: number) => {
    const next = itemsRef.current.map(item =>
      item.id === id ? {...item, qtyEnd: value} : item,
    );
    itemsRef.current = next;
    setItems(next);
  }, []);

  const handleSave = useCallback(async () => {
    tableRef.current?.flushPendingEdits();
    setSubmitting(true);
    setErrorDialogVisible(false);

    try {
      await submitInventoryStart(itemsRef.current);
      setSuccessDialogVisible(true);
    } catch (error) {
      console.error('Error saving inventory start:', error);
      setErrorDialogVisible(true);
    } finally {
      setSubmitting(false);
    }
  }, []);

  const handleSuccessDismiss = useCallback(() => {
    setSuccessDialogVisible(false);
    navigation.navigate('InventoryMenu');
  }, [navigation]);

  const handleRetrySave = useCallback(() => {
    setErrorDialogVisible(false);
    handleSave();
  }, [handleSave]);

  const buttonPadding = {
    paddingHorizontal: spacing,
    paddingTop: spacing * 0.35,
    paddingBottom: spacing * 0.25,
  };

  const actionButtons = (
    <View
      style={[
        styles.actionsWrap,
        buttonPadding,
        isTablet && styles.actionsWrapTablet,
      ]}>
      <POSButton
        label="Save"
        icon="content-save"
        color={colors.accent}
        onPress={handleSave}
        loading={submitting}
        loadingLabel="Saving..."
        disabled={submitting}
      />
    </View>
  );

  const table = (
    <InventoryTable
      ref={tableRef}
      items={items}
      onUpdateQtyEnd={updateQtyEnd}
      compact
    />
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Header title="Start Inventory" showDate compact />
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text variant="bodyLarge" style={styles.loadingText}>
            Loading inventory...
          </Text>
        </View>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.container}>
        <Header title="Start Inventory" showDate compact />
        <View style={styles.loadingWrap}>
          <Text variant="bodyLarge" style={styles.errorText}>
            {loadError}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Start Inventory" showDate compact />

      {isTablet ? (
        <View style={styles.tabletBody}>
          {table}
          {actionButtons}
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          {table}
          {actionButtons}
        </ScrollView>
      )}

      <Portal>
        <Dialog
          visible={successDialogVisible}
          dismissable={false}
          style={styles.dialog}>
          <Dialog.Content style={styles.dialogContent}>
            <Text style={styles.successMessage}>
              Start Inventory for today has been saved!
            </Text>
          </Dialog.Content>
          <Dialog.Actions style={styles.dialogActions}>
            <Button
              mode="contained"
              buttonColor={colors.primary}
              textColor="#FFFFFF"
              onPress={handleSuccessDismiss}>
              OK
            </Button>
          </Dialog.Actions>
        </Dialog>

        <Dialog visible={errorDialogVisible} dismissable={false}>
          <Dialog.Title>Save Failed</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Failed to save Start Inventory. Please try again.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={handleRetrySave}>Retry</Button>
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
  tabletBody: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  actionsWrap: {
    width: '100%',
  },
  actionsWrapTablet: {
    maxWidth: 480,
    alignSelf: 'center',
  },
  dialog: {
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  dialogContent: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 8,
  },
  dialogActions: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    justifyContent: 'center',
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
