import React from 'react';
import {StyleSheet, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {DashboardLogo} from '../components/DashboardLogo';
import {GridMenu} from '../components/GridMenu';
import {Header} from '../components/Header';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export function DashboardScreen({navigation}: Props) {
  const {width, height, isTablet, spacing} = useResponsive();

  const logoPanelWidth = width * 0.5;
  const menuPanelWidth = width - logoPanelWidth;
  const logoSize = Math.min(
    logoPanelWidth * 0.72,
    height * 0.62,
    isTablet ? 480 : 340,
  );
  const maxCardWidth = Math.min(menuPanelWidth - spacing * 2, isTablet ? 440 : 360);

  const menuItems = [
    {
      id: 'inventory',
      title: 'Inventory Report',
      subtitle: 'Create Inventory Report for the day',
      icon: 'package-variant',
      color: colors.primary,
      onPress: () => navigation.navigate('Inventory'),
    },
    {
      id: 'sales',
      title: 'Sales Report',
      subtitle: 'Create Sales Report for the day',
      icon: 'cash-register',
      color: colors.accent,
      onPress: () => navigation.navigate('Sales'),
    },
  ];

  return (
    <View style={styles.container}>
      <Header title="Dashboard" />
      <View style={styles.body}>
        <View style={[styles.menuPanel, {padding: spacing}]}>
          <GridMenu
            items={menuItems}
            layout="vertical"
            centered
            maxCardWidth={maxCardWidth}
          />
        </View>

        <View style={styles.logoPanel}>
          <DashboardLogo width={logoSize} height={logoSize} />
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
  body: {
    flex: 1,
    flexDirection: 'row',
  },
  menuPanel: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoPanel: {
    flex: 1,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
