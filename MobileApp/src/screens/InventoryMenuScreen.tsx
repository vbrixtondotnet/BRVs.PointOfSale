import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {GridMenu} from '../components/GridMenu';
import {Header} from '../components/Header';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'InventoryMenu'>;

export function InventoryMenuScreen({navigation}: Props) {
  const {spacing, isTablet, width} = useResponsive();
  const maxCardWidth = Math.min(width - spacing * 2, isTablet ? 520 : 400);

  const menuItems = [
    {
      id: 'start-inventory',
      title: 'Start Inventory',
      subtitle: 'Begin daily inventory count',
      icon: 'play-circle-outline',
      color: colors.primary,
      onPress: () => navigation.navigate('StartInventory'),
    },
    {
      id: 'end-inventory',
      title: 'End Inventory',
      subtitle: 'Complete and review inventory',
      icon: 'stop-circle-outline',
      color: colors.accent,
      onPress: () => navigation.navigate('Inventory'),
    },
    {
      id: 'view-inventory-reports',
      title: 'View Inventory Reports',
      subtitle: 'Browse submitted inventory reports',
      icon: 'file-document-multiple-outline',
      color: colors.primary,
      onPress: () => navigation.navigate('InventoryReportsList'),
    },
  ];

  return (
    <View style={styles.container}>
      <Header title="Inventory Menu" />

      <View style={[styles.content, {padding: spacing}]}>
        <View style={[styles.menuWrap, {maxWidth: maxCardWidth}]}>
          <Text style={[styles.sectionTitle, {fontSize: isTablet ? 22 : 18}]}>
            Inventory
          </Text>
          <GridMenu
            items={menuItems}
            layout="vertical"
            centered
            maxCardWidth={maxCardWidth}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuWrap: {
    width: '100%',
  },
  sectionTitle: {
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
    paddingBottom: 6,
    textAlign: 'center',
  },
});
