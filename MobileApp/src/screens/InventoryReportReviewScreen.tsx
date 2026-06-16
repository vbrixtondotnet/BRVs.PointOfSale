import React, {useCallback} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Header} from '../components/Header';
import {InventoryReportDocument} from '../components/InventoryReportDocument';
import {POSButton} from '../components/POSButton';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'InventoryReportReview'>;

export function InventoryReportReviewScreen({navigation, route}: Props) {
  const {items, reportDate} = route.params;
  const {spacing, isTablet} = useResponsive();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSubmitReport = useCallback(() => {
    // No backend action yet — placeholder for future submit flow.
  }, []);

  return (
    <View style={styles.container}>
      <Header title="Inventory Report – Review" compact />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <InventoryReportDocument items={items} reportDate={reportDate} />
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
