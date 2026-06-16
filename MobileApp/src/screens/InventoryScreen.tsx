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
import {useInventoryDraft} from '../context/InventoryDraftContext';
import {getLatestInventory} from '../services/inventoryService';
import {API_BASE_URL} from '../services/apiConfig';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Inventory'>;

export function InventoryScreen({navigation}: Props) {
  const {spacing, isTablet} = useResponsive();
  const {items, getItems, updateQtyEnd, initializeItems, resetItems} =
    useInventoryDraft();
  const tableRef = useRef<InventoryTableHandle>(null);
  const [cancelDialogVisible, setCancelDialogVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      setLoading(true);
      setLoadError(null);

      try {
        const data = await getLatestInventory();
        if (!cancelled) {
          initializeItems(data);
        }
      } catch (error) {
        console.error('Error fetching inventory:', error);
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
  }, [initializeItems]);

  const handleSaveAndReview = useCallback(() => {
    tableRef.current?.flushPendingEdits();
    navigation.navigate('InventoryReportReview', {
      items: getItems(),
      reportDate: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    });
  }, [navigation, getItems]);

  const handleCancelChangesPress = useCallback(() => {
    setCancelDialogVisible(true);
  }, []);

  const handleCancelDialogDismiss = useCallback(() => {
    setCancelDialogVisible(false);
  }, []);

  const handleConfirmCancelChanges = useCallback(() => {
    resetItems();
    setCancelDialogVisible(false);
  }, [resetItems]);

  const buttonPadding = {
    paddingHorizontal: spacing,
    paddingTop: spacing * 0.35,
    paddingBottom: spacing * 0.25,
    gap: spacing * 0.35,
  };

  const actionButtons = (
    <View
      style={[
        styles.actionsWrap,
        buttonPadding,
        isTablet && styles.actionsWrapTablet,
      ]}>
      <POSButton
        label="Save and Review"
        icon="file-document-outline"
        color={colors.accent}
        onPress={handleSaveAndReview}
      />
      <POSButton
        label="Cancel Changes"
        icon="undo"
        mode="outlined"
        color={colors.primary}
        onPress={handleCancelChangesPress}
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
        <Header title="Inventory" showDate compact />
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
        <Header title="Inventory" showDate compact />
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
      <Header title="Inventory" showDate compact />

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
        <Dialog visible={cancelDialogVisible} onDismiss={handleCancelDialogDismiss}>
          <Dialog.Title>Cancel Changes</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Are you sure you want to cancel all changes? This will reset and
              cancel all changes.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={handleCancelDialogDismiss}>No</Button>
            <Button textColor={colors.error} onPress={handleConfirmCancelChanges}>
              Yes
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
});
