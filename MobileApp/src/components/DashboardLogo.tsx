import React from 'react';
import {Image, StyleSheet} from 'react-native';

const companyLogo = require('../assets/images/company-logo.png');

interface DashboardLogoProps {
  width: number;
  height: number;
}

export function DashboardLogo({width, height}: DashboardLogoProps) {
  return (
    <Image
      source={companyLogo}
      style={[styles.logo, {width, height}]}
      resizeMode="contain"
      accessibilityLabel="BRV's La Paz Batchoy logo"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: 'center',
  },
});
