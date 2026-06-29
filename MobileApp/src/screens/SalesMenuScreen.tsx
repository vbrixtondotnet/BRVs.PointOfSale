import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {GridMenu} from '../components/GridMenu';
import {Header} from '../components/Header';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SalesMenu'>;

export function SalesMenuScreen({navigation}: Props) {
  const {spacing, isTablet, width} = useResponsive();
  const maxCardWidth = Math.min(width - spacing * 2, isTablet ? 520 : 400);

  const menuItems = [
    {
      id: 'create-sales-report',
      title: 'Create Sales Report',
      subtitle: 'Record daily sales and cash count',
      icon: 'file-document-edit-outline',
      color: '#8B0000',
      onPress: () => navigation.navigate('Sales'),
    },
    {
      id: 'view-sales-reports',
      title: 'View Sales Reports',
      subtitle: 'Review submitted sales reports',
      icon: 'file-document-multiple-outline',
      color: colors.accent,
      onPress: () => navigation.navigate('SalesReportsList'),
    },
  ];

  return (
    <View style={styles.container}>
      <Header title="Sales Menu" />

      <View style={[styles.content, {padding: spacing}]}>
        <View style={[styles.menuWrap, {maxWidth: maxCardWidth}]}>
          <Text style={[styles.sectionTitle, {fontSize: isTablet ? 22 : 18}]}>
            Sales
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
