import React from 'react';
import {StyleSheet, View} from 'react-native';
import {TextInput} from 'react-native-paper';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'decimal-pad';
}

export function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
}: FormFieldProps) {
  const {fontSize, touchTarget} = useResponsive();

  return (
    <View style={styles.container}>
      <TextInput
        label={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        mode="outlined"
        outlineColor={colors.border}
        activeOutlineColor={colors.primary}
        style={{fontSize: fontSize.body, backgroundColor: colors.surface}}
        contentStyle={{minHeight: touchTarget}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
});
