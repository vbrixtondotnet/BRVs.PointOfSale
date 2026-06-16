import React from 'react';
import {StyleSheet} from 'react-native';
import {Button} from 'react-native-paper';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

interface POSButtonProps {
  label: string;
  onPress: () => void;
  mode?: 'contained' | 'outlined' | 'text' | 'elevated';
  icon?: string;
  color?: string;
  disabled?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  style?: object;
}

export function POSButton({
  label,
  onPress,
  mode = 'contained',
  icon,
  color,
  disabled = false,
  loading = false,
  loadingLabel,
  style,
}: POSButtonProps) {
  const {isTablet, touchTarget, fontSize} = useResponsive();

  return (
    <Button
      mode={mode}
      onPress={onPress}
      icon={loading ? undefined : icon}
      loading={loading}
      disabled={disabled || loading}
      buttonColor={mode === 'contained' ? color ?? colors.primary : undefined}
      textColor={
        mode === 'contained'
          ? '#FFFFFF'
          : color ?? colors.primary
      }
      contentStyle={[
        styles.content,
        {minHeight: touchTarget, paddingHorizontal: isTablet ? 24 : 16},
      ]}
      labelStyle={{fontSize: fontSize.body, fontWeight: '600'}}
      style={[styles.button, style]}>
      {loading && loadingLabel ? loadingLabel : label}
    </Button>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
  },
  content: {
    justifyContent: 'center',
  },
});
