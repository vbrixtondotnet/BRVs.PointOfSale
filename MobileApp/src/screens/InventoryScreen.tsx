import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Dialog, Portal, Text, Button, IconButton} from 'react-native-paper';
import {Header} from '../components/Header';
import {InventoryTable, type InventoryTableHandle} from '../components/InventoryTable';
import {useInventoryDraft} from '../context/InventoryDraftContext';
import {createItemNeededLine, type ItemNeededLine} from '../data/inventory';
import {getLatestInventory} from '../services/inventoryService';
import {API_BASE_URL} from '../services/apiConfig';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Inventory'>;

export function InventoryScreen({navigation}: Props) {
  const {spacing, isTablet, fontSize, touchTarget, width} = useResponsive();
  const {items, getItems, updateQtyEnd, initializeItems, resetItems} =
    useInventoryDraft();
  const tableRef = useRef<InventoryTableHandle>(null);
  const [cancelDialogVisible, setCancelDialogVisible] = useState(false);
  const [noStartDialogVisible, setNoStartDialogVisible] = useState(false);
  const [itemsNeeded, setItemsNeeded] = useState<ItemNeededLine[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const sectionTitleFont = isTablet ? fontSize.body : fontSize.small;
  const bodyFont = fontSize.small;
  const tablePadding = spacing * 0.5;
  const addButtonWidth = width * 0.9;
  const addButtonHeight = isTablet ? 56 : 50;
  const footerButtonHeight = 60;
  const footerPadding = spacing * 0.5;

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      setLoading(true);
      setLoadError(null);

      try {
        const data = await getLatestInventory();
        if (!cancelled) {
          if (data.length === 0) {
            setNoStartDialogVisible(true);
          } else {
            initializeItems(data);
          }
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
      itemsNeeded,
    });
  }, [navigation, getItems, itemsNeeded]);

  const handleAddItemNeeded = useCallback(() => {
    setItemsNeeded(prev => [...prev, createItemNeededLine()]);
  }, []);

  const handleUpdateItemNeededDescription = useCallback(
    (id: string, description: string) => {
      setItemsNeeded(prev =>
        prev.map(item => (item.id === id ? {...item, description} : item)),
      );
    },
    [],
  );

  const handleRemoveItemNeeded = useCallback((id: string) => {
    setItemsNeeded(prev => prev.filter(item => item.id !== id));
  }, []);

  const handleCancelChangesPress = useCallback(() => {
    setCancelDialogVisible(true);
  }, []);

  const handleCancelDialogDismiss = useCallback(() => {
    setCancelDialogVisible(false);
  }, []);

  const handleConfirmCancelChanges = useCallback(() => {
    resetItems();
    setItemsNeeded([]);
    setCancelDialogVisible(false);
    navigation.replace('InventoryMenu');
  }, [resetItems, navigation]);

  const handleGoToStartInventory = useCallback(() => {
    setNoStartDialogVisible(false);
    navigation.replace('StartInventory');
  }, [navigation]);

  const handleGoToInventoryMenu = useCallback(() => {
    setNoStartDialogVisible(false);
    navigation.replace('InventoryMenu');
  }, [navigation]);

  const stickyFooter = (
    <View
      style={[
        styles.footer,
        {
          paddingHorizontal: spacing,
          paddingTop: footerPadding,
          paddingBottom: footerPadding,
          gap: spacing * 0.5,
        },
      ]}>
      <Pressable
        onPress={handleSaveAndReview}
        style={({pressed}) => [
          styles.footerButton,
          styles.footerButtonPrimary,
          {height: footerButtonHeight, opacity: pressed ? 0.9 : 1},
        ]}
        accessibilityRole="button"
        accessibilityLabel="Save and Review">
        <Text style={styles.footerButtonText}>Save and Review</Text>
      </Pressable>
      <Pressable
        onPress={handleCancelChangesPress}
        style={({pressed}) => [
          styles.footerButton,
          styles.footerButtonSecondary,
          {height: footerButtonHeight, opacity: pressed ? 0.9 : 1},
        ]}
        accessibilityRole="button"
        accessibilityLabel="Cancel Changes">
        <Text style={styles.footerButtonText}>Cancel Changes</Text>
      </Pressable>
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

  const itemsNeededSection = (
    <View
      style={[
        styles.itemsNeededSection,
        {
          paddingHorizontal: tablePadding,
          paddingTop: spacing * 0.35,
        },
      ]}>
      <Text style={[styles.sectionTitle, {fontSize: sectionTitleFont}]}>
        Items Needed for Tomorrow
      </Text>

      {itemsNeeded.length === 0 ? (
        <Text style={[styles.emptyHint, {fontSize: bodyFont}]}>
          No items added yet.
        </Text>
      ) : (
        itemsNeeded.map(item => (
          <View key={item.id} style={styles.lineItemRow}>
            <TextInput
              value={item.description}
              onChangeText={text =>
                handleUpdateItemNeededDescription(item.id, text)
              }
              placeholder="Description"
              placeholderTextColor={colors.textSecondary}
              style={[
                styles.descriptionInput,
                {fontSize: bodyFont, minHeight: touchTarget * 0.65},
              ]}
            />
            <IconButton
              icon="close"
              size={20}
              iconColor={colors.error}
              style={{width: touchTarget * 0.6, height: touchTarget * 0.6}}
              onPress={() => handleRemoveItemNeeded(item.id)}
              accessibilityLabel="Remove item"
            />
          </View>
        ))
      )}

      <Pressable
        onPress={handleAddItemNeeded}
        style={({pressed}) => [
          styles.addItemButton,
          {
            width: addButtonWidth,
            height: addButtonHeight,
            marginTop: spacing * 0.5,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel="Add item needed for tomorrow">
        <Text style={styles.addItemButtonText}>Add</Text>
      </Pressable>
    </View>
  );

  const inventoryBlock = (
    <View style={styles.inventoryBlock}>
      {table}
      {itemsNeededSection}
    </View>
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

  if (noStartDialogVisible) {
    return (
      <View style={styles.container}>
        <Header title="Inventory" showDate compact />
        <Portal>
          <Dialog
            visible={noStartDialogVisible}
            dismissable={false}
            style={[styles.confirmDialog, isTablet && styles.confirmDialogTablet]}>
            <Dialog.Content style={styles.confirmDialogContent}>
              <Text style={[styles.confirmDialogMessage, isTablet && styles.confirmDialogMessageTablet]}>
                There is no start inventory created yet. Would you like to create
                the start inventory?
              </Text>
            </Dialog.Content>
            <Dialog.Actions style={styles.confirmDialogActions}>
              <Button
                mode="contained"
                buttonColor="#888888"
                textColor="#FFFFFF"
                style={styles.confirmDialogButton}
                labelStyle={styles.confirmDialogButtonLabel}
                onPress={handleGoToInventoryMenu}>
                No
              </Button>
              <Button
                mode="contained"
                buttonColor="#8B0000"
                textColor="#FFFFFF"
                style={styles.confirmDialogButton}
                labelStyle={styles.confirmDialogButtonLabel}
                onPress={handleGoToStartInventory}>
                Yes
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Inventory" showDate compact />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          {paddingBottom: footerButtonHeight + footerPadding * 2 + spacing},
        ]}
        keyboardShouldPersistTaps="handled">
        {inventoryBlock}
      </ScrollView>

      {stickyFooter}

      <Portal>
        <Dialog
          visible={cancelDialogVisible}
          dismissable={false}
          style={[styles.confirmDialog, isTablet && styles.confirmDialogTablet]}>
          <Dialog.Content style={styles.confirmDialogContent}>
            <Text
              style={[
                styles.confirmDialogMessage,
                isTablet && styles.confirmDialogMessageTablet,
              ]}>
              Are you sure you want to cancel changes?
            </Text>
          </Dialog.Content>
          <Dialog.Actions style={styles.confirmDialogActions}>
            <Button
              mode="contained"
              buttonColor="#888888"
              textColor="#FFFFFF"
              style={styles.confirmDialogButton}
              labelStyle={styles.confirmDialogButtonLabel}
              onPress={handleCancelDialogDismiss}>
              No
            </Button>
            <Button
              mode="contained"
              buttonColor="#8B0000"
              textColor="#FFFFFF"
              style={styles.confirmDialogButton}
              labelStyle={styles.confirmDialogButtonLabel}
              onPress={handleConfirmCancelChanges}>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  inventoryBlock: {
    width: '100%',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  footerButton: {
    flex: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  footerButtonPrimary: {
    backgroundColor: '#28A745',
  },
  footerButtonSecondary: {
    backgroundColor: '#888888',
  },
  footerButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
  },
  itemsNeededSection: {
    width: '100%',
  },
  sectionTitle: {
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
    paddingBottom: 4,
  },
  addItemButton: {
    alignSelf: 'center',
    backgroundColor: '#8B0000',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addItemButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 18,
    textAlign: 'center',
  },
  emptyHint: {
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  lineItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  descriptionInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: 10,
    color: colors.text,
  },
  confirmDialog: {
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
  },
  confirmDialogTablet: {
    maxWidth: 520,
    alignSelf: 'center',
    width: '100%',
  },
  confirmDialogContent: {
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 12,
  },
  confirmDialogMessage: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333333',
    textAlign: 'center',
    lineHeight: 28,
  },
  confirmDialogMessageTablet: {
    fontSize: 22,
    lineHeight: 30,
  },
  confirmDialogActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 8,
  },
  confirmDialogButton: {
    minWidth: 100,
    borderRadius: 8,
  },
  confirmDialogButtonLabel: {
    fontWeight: '700',
    fontSize: 16,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
});
