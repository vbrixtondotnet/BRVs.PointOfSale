import React, {useCallback, useState} from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import {parseDecimal, sanitizeDecimalInput} from '../data/sales';

interface SalesDecimalInputProps {
  value: number;
  onChange: (value: number) => void;
  compact?: boolean;
  width?: number;
}

export function SalesDecimalInput({
  value,
  onChange,
  compact = false,
  width,
}: SalesDecimalInputProps) {
  const {isTablet, fontSize, touchTarget} = useResponsive();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const bodyFont = compact ? fontSize.small : fontSize.body;
  const inputHeight = compact
    ? isTablet
      ? 40
      : 36
    : Math.max(44, touchTarget * 0.7);
  const inputWidth = width ?? (compact ? (isTablet ? 120 : 100) : undefined);

  const commitValue = useCallback(
    (nextValue: number, endEditing = true) => {
      onChange(nextValue);
      if (endEditing) {
        setIsEditing(false);
        setDraft('');
      }
    },
    [onChange],
  );

  const handleFocus = useCallback(() => {
    setDraft('');
    setIsEditing(true);
  }, []);

  const handleChangeText = useCallback(
    (text: string) => {
      const sanitized = sanitizeDecimalInput(text);
      if (sanitized === null) {
        return;
      }
      setDraft(sanitized);
      if (sanitized !== '' && sanitized !== '.') {
        commitValue(parseDecimal(sanitized), false);
      }
    },
    [commitValue],
  );

  const handleBlur = useCallback(() => {
    if (draft.trim() === '' || draft === '.') {
      setIsEditing(false);
      return;
    }
    commitValue(parseDecimal(draft));
  }, [commitValue, draft]);

  return (
    <View style={[styles.wrap, inputWidth ? {width: inputWidth} : styles.wrapFlex]}>
      <TextInput
        value={isEditing ? draft : value.toFixed(2)}
        onChangeText={handleChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        keyboardType="decimal-pad"
        style={[
          styles.input,
          {
            fontSize: bodyFont,
            minHeight: inputHeight,
          },
          inputWidth ? {width: inputWidth} : styles.inputFlex,
        ]}
        textAlign="right"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'stretch',
  },
  wrapFlex: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.surface,
    color: colors.text,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 0,
  },
  inputFlex: {
    width: '100%',
  },
});
